"""Browser Use test with a simulated browser speech service; no real audio.
Tests UI lifecycle and transcription, not the availability of the user's mic.
Run: Get-Content -Raw -Encoding utf8 scripts/verify-voice.py | browser-harness
"""
import time

new_tab("http://localhost:3000/")
wait_for_load()
cdp("Page.bringToFront")
script = cdp("Page.addScriptToEvaluateOnNewDocument", source="""
window.__speechMode = 'success';
class FakeSpeech {
  start() {
    window.__speech = this;
    if (window.__speechMode === 'throw') throw new Error('start failed');
    setTimeout(() => this.onstart?.(), 20);
  }
  stop() { this.onend?.(); }
  abort() { this.onerror?.({error:'aborted'}); this.onend?.(); }
}
window.SpeechRecognition = FakeSpeech;
window.webkitSpeechRecognition = FakeSpeech;
""")["identifier"]

def click_button(name):
    for node in cdp("Accessibility.getFullAXTree")["nodes"]:
        if node.get("role", {}).get("value") == "button" and node.get("name", {}).get("value") == name:
            quad = cdp("DOM.getBoxModel", backendNodeId=node["backendDOMNodeId"])["model"]["content"]
            x, y = sum(quad[0::2])/4, sum(quad[1::2])/4
            if 0 < x < 1440 and 0 < y < 900:
                click_at_xy(x, y)
                time.sleep(0.1)
                return
    raise AssertionError("Button not visible: " + name)

try:
    cdp("Page.reload")
    wait_for_load()
    cdp("Emulation.setDeviceMetricsOverride", width=1440, height=900, deviceScaleFactor=1, mobile=False)
    time.sleep(0.4)
    js("window.scrollTo(0,document.querySelector('.lx-track').getBoundingClientRect().top+scrollY+innerHeight*1.6)")
    time.sleep(0.3)
    click_button("Dictar por voz")
    assert "Te escucho" in js("document.getElementById('hc-voz-status').textContent")
    js("window.__speech.onresult({results:[[{transcript:'Tengo 40000 euros ahorrados'}]]})")
    time.sleep(0.1)
    assert js("document.getElementById('hc-texto').value") == "Tengo 40000 euros ahorrados"
    click_button("Parar el dictado")
    click_button("Dictar por voz")
    js("window.__speech.onresult({results:[[{transcript:'y gano 2500 al mes'}]]})")
    time.sleep(0.1)
    assert js("document.getElementById('hc-texto').value") == "Tengo 40000 euros ahorrados y gano 2500 al mes"
    click_button("Parar el dictado")
    for error, expected in [("not-allowed", "bloqueado"), ("network", "no responde"), ("audio-capture", "No se detecta"), ("no-speech", "No se ha detectado")]:
        click_button("Dictar por voz")
        js(f"window.__speech.onerror({{error:'{error}'}}); window.__speech.onend()")
        time.sleep(0.1)
        assert expected in js("document.getElementById('hc-voz-status').textContent")
        assert not js("document.getElementById('hc-texto').readOnly")
    js("window.__speechMode='throw'")
    click_button("Dictar por voz")
    assert "No se ha podido" in js("document.getElementById('hc-voz-status').textContent")
    js("window.SpeechRecognition=undefined;window.webkitSpeechRecognition=undefined")
    click_button("Dictar por voz")
    assert "no incluye dictado" in js("document.getElementById('hc-voz-status').textContent")
    print("PASS: transcription, append, stop, retry, permission/network/device/silence errors, start exception, unsupported browser.")
finally:
    cdp("Page.removeScriptToEvaluateOnNewDocument", identifier=script)
    cdp("Emulation.clearDeviceMetricsOverride")
    cdp("Page.reload")
