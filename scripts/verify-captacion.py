"""Pruebas del formulario y del contacto móvil. Todos los envíos se interceptan.

python scripts/verify-captacion.py --base-url http://127.0.0.1:3017 --screenshots <carpeta>
Requiere Playwright con Chromium instalado. No envía correos ni abre WhatsApp.
"""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--base-url", default="http://127.0.0.1:3017")
parser.add_argument("--screenshots", required=True)
args = parser.parse_args()
destino = Path(args.screenshots)
destino.mkdir(parents=True, exist_ok=True)
base = args.base_url.rstrip("/")

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
    # Bloqueo de red por defecto: únicamente se sirve la web local.
    context.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/") else route.abort())
    context.add_init_script("""window.__consentListeners = [];
      window.__tcfapi = (command, version, cb, id) => {
        if (command === 'addEventListener') {
          window.__consentListeners.push(cb);
          cb({ listenerId: window.__consentListeners.length, eventStatus: 'tcloaded' }, true);
        } else if (command === 'removeEventListener') cb({}, true);
      };""")
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    envios = []

    def capturar(route):
        envios.append(route.request.post_data_json)
        route.fulfill(status=200, content_type="application/json", body='{"ok":true}')

    page.route("**/api/lead", capturar)
    page.goto(base + "/simulacion-gratuita", wait_until="networkidle")
    form = page.locator(".hc-lead-form")
    visibles = form.locator("input:visible,select:visible").evaluate_all("els => els.map(el => el.name)")
    assert visibles == ["nombre", "telefono", "provincia", "ciudad", "consentimiento"], visibles
    expect(page.locator(".contacto-movil")).to_have_count(0)
    page.screenshot(path=str(destino / "formulario-movil.png"), full_page=True)
    form.locator('[name="nombre"]').fill("PRUEBA LOCAL SIN ENVIO")
    form.locator('[name="telefono"]').fill("000000000")
    form.locator('[name="provincia"]').select_option(label="Madrid")
    form.locator('[name="ciudad"]').fill("Prueba")
    economia = form.locator(".hc-lead-economicos")
    economia.locator("summary").click()
    form.locator('[name="ingresos"]').fill("2399")
    form.locator('[name="ahorros"]').fill("50000")
    form.locator('[name="precioVivienda"]').fill("200000")
    form.locator('[name="contrato"]').select_option("autonomo")
    economia.locator("summary").click()
    otros = form.locator("details").nth(1)
    otros.locator("summary").click()
    form.locator('[name="email"]').fill("no-es-un-email")
    otros.locator("summary").click()
    form.locator('[name="consentimiento"]').check()
    form.locator('[type="submit"]').click()
    expect(otros).to_have_attribute("open", "")
    assert len(envios) == 0, "Un email inválido no debe enviarse"
    form.locator('[name="email"]').fill("prueba@example.com")
    otros.locator("summary").click()
    form.locator('[type="submit"]').click()
    expect(page.locator(".hc-lead-ok")).to_be_visible()
    assert len(envios) == 1
    assert envios[0]["ingresosNetosMensuales"] == 2399
    assert envios[0]["ahorros"] == 50000
    assert envios[0]["precioVivienda"] == 200000
    assert envios[0]["situacionLaboral"] == "autonomo"
    assert envios[0]["consentimiento"] is True

    page.goto(base + "/", wait_until="networkidle")
    expect(page.locator(".hc-lead-economicos")).to_have_attribute("open", "")
    assert page.locator('[name="ahorros"]').input_value() != ""
    assert page.locator('[name="ingresos"]').input_value() != ""

    guia = "/guias/que-casa-me-puedo-permitir"
    page.goto(base + guia, wait_until="networkidle")
    barra = page.locator(".contacto-movil")
    expect(barra).to_be_hidden()
    page.evaluate("window.scrollTo(0, 650)")
    expect(barra).to_be_visible()
    page.evaluate("window.__consentListeners.forEach(cb => cb({listenerId:1,eventStatus:'cmpuishown'}, true))")
    expect(barra).to_be_hidden()
    page.evaluate("window.__consentListeners.forEach(cb => cb({listenerId:1,eventStatus:'useractioncomplete'}, true))")
    expect(barra).to_be_visible()
    whatsapp = barra.locator("a").nth(1)
    whatsapp.evaluate("el => el.addEventListener('click', e => e.preventDefault(), {capture:true})")
    whatsapp.click()
    mensaje = whatsapp.evaluate("el => new URL(el.href).searchParams.get('text')")
    assert "Qué casa me puedo permitir" in mensaje, mensaje
    page.screenshot(path=str(destino / "guia-presupuesto-movil.png"), full_page=True)

    page.goto(base + "/guias", wait_until="networkidle")
    page.evaluate("window.scrollTo(0, 650)")
    expect(barra).to_be_visible()
    page.locator('input[type="search"]').focus()
    expect(barra).to_be_hidden()
    page.locator('input[type="search"]').blur()
    page.evaluate("window.scrollTo(0, 650)")
    expect(barra).to_be_visible()

    for width in [320, 390, 768, 1280]:
        page.set_viewport_size({"width": width, "height": 844})
        for ruta in ["/simulacion-gratuita", guia, "/guias/cuanto-ahorrar-entrada-hipoteca"]:
            page.goto(base + ruta, wait_until="networkidle")
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), (width, ruta, "desbordamiento")
        if width == 1280:
            page.evaluate("window.scrollTo(0, 650)")
            expect(page.locator(".contacto-movil")).to_be_hidden()
            page.screenshot(path=str(destino / "guia-ahorro-desktop.png"), full_page=True)
    assert not errors, errors
    print(json.dumps({"ok": True, "envios_interceptados": len(envios), "anchos": [320, 390, 768, 1280], "errores_js": errors, "capturas": str(destino)}, ensure_ascii=False))
    browser.close()
