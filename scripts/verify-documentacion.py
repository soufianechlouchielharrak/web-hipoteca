"""QA aislada de guías, lista documental e impresión. No envía formularios.

python scripts/verify-documentacion.py --base-url http://127.0.0.1:3017 --screenshots <carpeta>
"""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--base-url", default="http://127.0.0.1:3017")
parser.add_argument("--screenshots", required=True)
args = parser.parse_args()
base = args.base_url.rstrip("/")
destino = Path(args.screenshots)
destino.mkdir(parents=True, exist_ok=True)
slugs = ["gastos-comprar-vivienda", "documentacion-pedir-hipoteca"]

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(viewport={"width": 390, "height": 844})
    context.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/") else route.abort())
    context.add_init_script("""window.__tcfapi = (command, version, cb) => cb({eventStatus:'tcloaded',listenerId:1}, true);""")
    page = context.new_page()
    errors, envios = [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: envios.append(r.url) if r.method not in ("GET", "HEAD") else None)
    page.goto(base + "/guias/" + slugs[1], wait_until="networkidle")
    lista = page.get_by_label("Lista de documentación personalizable", exact=True)
    expect(lista.get_by_role("status")).to_have_text("0 de 11 elementos preparados")
    lista.get_by_label("Documento de identidad vigente", exact=False).check()
    expect(lista.get_by_role("status")).to_have_text("1 de 11 elementos preparados")
    lista.get_by_label("Solicitaré la hipoteca con otro titular").check()
    lista.get_by_label("Perfil del titular 2", exact=True).select_option("autonomo")
    expect(lista.get_by_role("status")).to_have_text("1 de 19 elementos preparados")
    grupos = lista.locator("fieldset")
    expect(grupos).to_have_count(3)
    expect(grupos.nth(1).get_by_text("Declaraciones fiscales", exact=False)).to_be_visible()
    expect(grupos.nth(1).get_by_text("Nóminas del periodo", exact=False)).to_have_count(0)
    grupos.nth(1).get_by_label("Documento de identidad vigente", exact=False).check()
    expect(lista.get_by_role("status")).to_have_text("2 de 19 elementos preparados")
    page.screenshot(path=str(destino / "documentacion-movil.png"), full_page=True)
    lista.screenshot(path=str(destino / "lista-movil.png"))
    # La impresión contiene solo la lista y refleja marcas de cada titular.
    page.evaluate("() => { window.__printCalls=0; window.print=()=>{ window.__printCalls++; }; }")
    lista.get_by_role("button", name="Imprimir mi lista", exact=True).click()
    assert page.evaluate("window.__printCalls") == 1
    page.set_viewport_size({"width": 794, "height": 1123})
    page.emulate_media(media="print")
    impreso = page.locator(".guia-docs-impresion")
    expect(impreso).to_be_visible()
    expect(page.locator(".editorial-main")).to_be_hidden()
    expect(impreso.locator("h2")).to_have_count(3)
    expect(impreso.locator("li")).to_have_count(19)
    assert impreso.inner_text().count("[✓]") == 2
    page.screenshot(path=str(destino / "documentacion-impresion.png"), full_page=True)
    page.emulate_media(media="screen")
    lista.get_by_role("button", name="Desmarcar todo", exact=True).click()
    expect(lista.get_by_role("status")).to_have_text("0 de 19 elementos preparados")
    lista.get_by_label("Perfil del titular 1", exact=True).select_option("otro")
    expect(lista.get_by_role("status")).to_have_text("0 de 18 elementos preparados")
    expect(grupos.nth(0).get_by_text("Certificado de pensión", exact=False)).to_be_visible()
    page.reload(wait_until="networkidle")
    expect(lista.get_by_role("status")).to_have_text("0 de 11 elementos preparados")
    assert page.locator('input[type="file"]').count() == 0
    assert not envios, envios

    seo = []
    for slug in slugs:
        path = "/guias/" + slug
        for width in [320, 390, 768, 1280]:
            page.set_viewport_size({"width": width, "height": 900})
            response = page.goto(base + path, wait_until="networkidle")
            assert response.status == 200
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (slug, width)
        canonical = "https://tuhipotecafacil.es" + path
        expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", canonical)
        expect(page.locator('meta[name="description"]')).to_have_count(1)
        expect(page.get_by_role("heading", level=1)).to_have_count(1)
        schemas = page.locator('script[type="application/ld+json"]').all_text_contents()
        graph = [v for raw in schemas for v in json.loads(raw).get("@graph", [])]
        article = next(v for v in graph if v.get("@type") == "Article")
        assert article["dateModified"] == "2026-11-14"
        assert article["wordCount"] > 1000
        assert article["datePublished"] != article["dateModified"]
        seo.append({"slug": slug, "status": response.status, "canonical": canonical, "palabras": article["wordCount"]})
        page.screenshot(path=str(destino / (slug + "-escritorio.png")), full_page=True)
        if slug == slugs[0]:
            tablas = page.locator(".tool-table-wrap")
            expect(tablas).to_have_count(2)
            tablas.nth(1).screenshot(path=str(destino / "gastos-ejemplo.png"))
            assert "55.900" in tablas.nth(1).inner_text()
            expect(page.locator('a[href="/herramientas/impuestos-compra-vivienda"]').first).to_be_visible()
    sitemap = context.request.get(base + "/sitemap.xml")
    assert sitemap.status == 200
    for slug in slugs:
        assert "https://tuhipotecafacil.es/guias/" + slug in sitemap.text()
    assert not errors, errors
    print(json.dumps({"ok": True, "seo": seo, "checklist": "perfiles, titulares, marcas independientes, reinicio e impresión correctos", "envios": envios, "erroresJS": errors}, ensure_ascii=False, indent=2))
    browser.close()
