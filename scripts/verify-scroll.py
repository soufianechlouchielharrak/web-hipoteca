"""Run through browser-harness with the local project tab selected.

Checks the calculator's internal position during zoom, release into document
scroll, reverse scrolling, resizing and reduced motion. No API requests.
"""
import json
import time

cdp("Page.bringToFront")
results = []
try:
    for width, height in [(1440, 900), (390, 844), (320, 740)]:
        cdp("Emulation.setDeviceMetricsOverride", width=width, height=height,
            deviceScaleFactor=1, mobile=width < 768)
        time.sleep(0.2)
        duration = 1.4 if width < 768 else 1.6
        samples = []
        for progress in [0, 0.1, 0.35, 0.65, 0.99, 1, 1.15, 0.5, 0]:
            js(f"window.scrollTo(0, document.querySelector('.lx-track').getBoundingClientRect().top + scrollY + innerHeight * {duration} * {progress})")
            time.sleep(0.15)
            sample = json.loads(js("""JSON.stringify((() => {
                const screen = document.querySelector('.lx-screen');
                const rect = screen.getBoundingClientRect();
                const scale = rect.width / screen.offsetWidth;
                return {
                    relativeTitle: (document.querySelector('.hc-title').getBoundingClientRect().top - rect.top) / scale,
                    top: rect.top,
                    open: screen.classList.contains('is-abierta'),
                    overflow: document.documentElement.scrollWidth > innerWidth,
                    instances: document.querySelectorAll('#calculadora').length
                };
            })())"""))
            sample["progress"] = progress
            assert sample["instances"] == 1, sample
            assert not sample["overflow"], sample
            assert sample["open"] == (progress >= 1), sample
            if progress == 1:
                assert abs(sample["top"]) < 2, sample
            if progress > 1:
                assert sample["top"] < -50, sample
            samples.append(sample)
        offsets = [s["relativeTitle"] for s in samples]
        assert max(offsets) - min(offsets) < 0.5, samples
        results.append({"viewport": [width, height], "maxInternalDrift": max(offsets) - min(offsets), "samples": samples})
    cdp("Emulation.setEmulatedMedia", features=[{"name": "prefers-reduced-motion", "value": "reduce"}])
    time.sleep(0.2)
    assert js("getComputedStyle(document.querySelector('.lx-screen')).transform") == "none"
    assert js("document.querySelector('.lx-track').offsetHeight === document.querySelector('.lx-screen').offsetHeight")
    print(json.dumps({"passed": True, "reducedMotion": True, "results": results}, indent=2))
finally:
    cdp("Emulation.setEmulatedMedia", features=[])
    cdp("Emulation.clearDeviceMetricsOverride")
    js("window.scrollTo(0,0)")
