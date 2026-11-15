"""QA fiscal en navegador; solo calcula y lee, sin enviar formularios."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument('--base-url', default='http://127.0.0.1:3113')
parser.add_argument('--screenshots', required=True)
args = parser.parse_args()
base = args.base_url.rstrip('/')
out = Path(args.screenshots)
out.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(viewport={'width': 390, 'height': 844}, reduced_motion='reduce')
    context.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base + '/') else r.abort())
    context.route('**/api/lead', lambda r: r.abort())
    context.add_init_script("window.__tcfapi=(c,v,cb)=>cb({eventStatus:'tcloaded',listenerId:1},true);")
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(base + '/herramientas/impuestos-compra-vivienda', wait_until='networkidle')
    tool = page.get_by_role('region', name='Calculadora de impuestos y gastos de la compra', exact=True)
    precio = tool.get_by_label('Precio de la vivienda, sin impuestos', exact=True)
    territorio = tool.get_by_label('Comunidad autónoma', exact=True)
    vivienda = tool.get_by_label('Tipo de vivienda', exact=True)
    principal = tool.locator('.tool-kpi.is-main b')
    expect(principal).to_have_text('12.000,00 €')
    fiscal = tool.get_by_label('Valor fiscal para ITP (opcional)', exact=True)
    fiscal.fill('220000')
    expect(principal).to_have_text('13.200,00 €')
    fiscal.fill('180000')
    expect(principal).to_have_text('12.000,00 €')
    territorio.select_option('cataluna')
    expect(fiscal).to_have_value('')
    precio.fill('800000')
    expect(principal).to_have_text('82.000,00 €')
    expect(tool.get_by_role('region', name='Desglose del ITP por tramos').locator('tbody tr')).to_have_count(2)
    tool.locator('.tool-tax-custom summary').click()
    confirmado = tool.get_by_label('Tipo de ITP confirmado para tu caso (opcional)', exact=True)
    confirmado.fill('5')
    expect(principal).to_have_text('40.000,00 €')
    confirmado.fill('26')
    expect(tool.get_by_role('alert')).to_be_visible()
    expect(principal).to_have_count(0)
    territorio.select_option('cantabria')
    expect(confirmado).to_have_value('')
    precio.fill('200000')
    expect(principal).to_have_text('18.000,00 €')
    territorio.select_option('asturias')
    precio.fill('300001')
    expect(principal).to_have_text('27.000,09 €')
    territorio.select_option('canarias')
    vivienda.select_option('nueva')
    precio.fill('200000')
    expect(principal).to_have_text('16.000,00 €')
    expect(tool.locator('.tool-kpi.is-main small')).to_have_text('IGIC 14.000,00 € + AJD 2.000,00 €')
    tool.get_by_label('Tipo de IVA, IGIC o IPSI confirmado (opcional)', exact=True).fill('3')
    tool.get_by_label('Tipo efectivo de AJD confirmado (opcional)', exact=True).fill('0')
    expect(principal).to_have_text('6.000,00 €')
    territorio.select_option('madrid')
    expect(tool.get_by_label('Tipo efectivo de AJD confirmado (opcional)', exact=True)).to_have_value('')
    expect(principal).to_have_text('21.500,00 €')
    precio.fill('120000')
    expect(principal).to_have_text('12.480,00 €')
    territorio.select_option('baleares')
    precio.fill('1000000')
    expect(principal).to_have_text('120.000,00 €')
    territorio.select_option('pais-vasco')
    precio.fill('200000')
    expect(principal).to_have_text('20.000,00 €')
    territorio.select_option('ceuta')
    expect(principal).to_have_text('8.500,00 €')
    expect(tool.locator('.tool-kpi.is-main small')).to_contain_text('IPSI')
    for option in territorio.locator('option').evaluate_all('(els)=>els.map(e=>e.value)'):
        territorio.select_option(option)
        assert tool.locator('a[href^="https://"]').count() >= 19
        assert 'NaN' not in tool.inner_text()
    territorio.select_option('cataluna')
    vivienda.select_option('usada')
    precio.fill('800000')
    page.screenshot(path=str(out / 'impuestos-movil.png'), full_page=True)

    checks = []
    rutas = ['/herramientas/impuestos-compra-vivienda', '/guias/impuestos-compra-vivienda-itp-iva-ajd', '/', '/metodologia']
    for ruta in rutas:
        for width in [320, 390, 768, 1280]:
            page.set_viewport_size({'width': width, 'height': 900})
            response = page.goto(base + ruta, wait_until='networkidle')
            assert response.status == 200, ruta
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (ruta, width)
            expect(page.get_by_role('heading', level=1)).to_have_count(1)
            checks.append({'ruta': ruta, 'width': width, 'http': response.status})
        expect(page.locator('link[rel="canonical"]')).to_have_attribute('href', 'https://tuhipotecafacil.es' + (ruta if ruta != '/' else ''))
        if '/guias/' in ruta:
            img = page.locator('.guia-portada img')
            expect(img).to_have_count(1)
            assert img.evaluate('(el)=>el.complete && el.naturalWidth > 0')
            graph = [v for raw in page.locator('script[type="application/ld+json"]').all_text_contents() for v in json.loads(raw).get('@graph', [])]
            article = next(v for v in graph if v.get('@type') == 'Article')
            assert article['dateModified'] == '2026-11-15'
            enlaces = set(page.locator('.editorial-body a[href^="/"]').evaluate_all('(as)=>as.map(a=>a.getAttribute("href").split("#")[0]).filter(Boolean)'))
            for enlace in enlaces:
                assert context.request.get(base + enlace).status == 200, enlace
            page.locator('.tool-table-wrap').nth(1).screenshot(path=str(out / 'tarifas-escritorio.png'))
    assert not errors, errors
    (out / 'qa.json').write_text(json.dumps({'ok': True, 'checks': checks, 'errors': errors}, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'ok': True, 'vistas': len(checks), 'territorios': 19, 'erroresJS': errors}, ensure_ascii=False))
    browser.close()
