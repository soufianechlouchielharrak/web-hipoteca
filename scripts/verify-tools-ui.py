"""QA aislada: calcula, descarga CSV y verifica contenido, enlaces y diseño. No envía formularios."""
import argparse, csv, io, json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument('--base-url', default='http://127.0.0.1:3017')
parser.add_argument('--screenshots', required=True)
args = parser.parse_args()
base = args.base_url.rstrip('/')
dest = Path(args.screenshots)
dest.mkdir(parents=True, exist_ok=True)
tools = ['cuadro-amortizacion-hipoteca', 'amortizacion-anticipada', 'impuestos-compra-vivienda', 'comparador-tipos-hipoteca', 'calculadora-tae-hipoteca', 'cambiar-hipoteca-compensa']
guides = ['arras-contrato-reserva-compra', 'proceso-firma-hipoteca-notaria']
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(viewport={'width': 390, 'height': 844}, accept_downloads=True)
    context.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base + '/') else r.abort())
    context.route('**/api/lead', lambda r: r.abort())
    context.add_init_script("window.__tcfapi=(c,v,cb)=>cb({eventStatus:'tcloaded',listenerId:1},true);")
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    resultados = []
    for ruta in ['/herramientas/' + s for s in tools] + ['/guias/' + s for s in guides]:
        response = page.goto(base + ruta, wait_until='networkidle')
        assert response.status == 200, ruta
        expect(page.locator('h1')).to_have_count(1)
        assert page.locator('link[rel="canonical"]').get_attribute('href') == 'https://tuhipotecafacil.es' + ruta
        assert all('noindex' not in c.lower() for c in page.locator('meta[name="robots"]').evaluate_all('(els)=>els.map(e=>e.content)'))
        assert '?' not in page.locator('h1').inner_text() or ruta.endswith('compensa')
        schemas = page.locator('script[type="application/ld+json"]').all_text_contents()
        fecha = '2026-11-15' if ruta.endswith('/impuestos-compra-vivienda') else '2026-11-14'
        assert any(fecha in s for s in schemas), ruta
        if '/herramientas/' in ruta:
            expect(page.locator('.tools-text table')).to_have_count(1)
            assert page.locator('.tools-text table caption').inner_text()
            dia = '15' if ruta.endswith('/impuestos-compra-vivienda') else '14'
            expect(page.get_by_text('Contenido y ejemplos revisados el ' + dia, exact=False)).to_be_visible()
        else:
            assert page.locator('.editorial-body').inner_text().count(' ') > 900
        for width in [320, 390, 768, 1280]:
            page.set_viewport_size({'width': width, 'height': 844})
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (ruta, width, page.evaluate('document.documentElement.scrollWidth'))
        page.set_viewport_size({'width': 390, 'height': 844})
        page.screenshot(path=str(dest / (ruta.split('/')[-1] + '.png')), full_page=True)
        resultados.append(ruta)
    page.goto(base + '/herramientas/cuadro-amortizacion-hipoteca', wait_until='networkidle')
    page.get_by_label('Importe del préstamo', exact=True).fill('200000')
    page.get_by_label('TIN', exact=True).fill('3')
    page.get_by_label('Plazo', exact=True).fill('30')
    expect(page.locator('.tool-kpi').filter(has_text='Cuota mensual')).to_contain_text('843,21')
    with page.expect_download() as d:
        page.get_by_role('button', name='Descargar cuadro completo (CSV)').click()
    d.value.save_as(dest / 'cuadro.csv')
    rows = list(csv.DictReader(io.StringIO((dest / 'cuadro.csv').read_text(encoding='utf-8-sig')), delimiter=';'))
    assert len(rows) == 360
    assert float(rows[-1]['pendiente'].replace(',', '.')) == 0
    assert abs(sum(float(r['capital'].replace(',', '.')) for r in rows) - 200000) < 0.2
    page.goto(base + '/herramientas/comparador-tipos-hipoteca', wait_until='networkidle')
    page.get_by_label('Plazo', exact=True).fill('5')
    expect(page.get_by_role('cell', name='Año 6', exact=True)).to_have_count(0)
    page.get_by_label('Plazo', exact=True).fill('25')
    expect(page.get_by_role('cell', name='Año 6', exact=True)).to_have_count(2)
    page.goto(base, wait_until='networkidle')
    link = page.get_by_role('link', name='Calcular solo la cuota:', exact=False)
    expect(link).to_be_visible()
    link.screenshot(path=str(dest / 'acceso-cuota.png'))
    for w in [320, 390, 1280]:
        page.set_viewport_size({'width': w, 'height': 844})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), ('home', w)
    awaitable = context.request.get(base + '/sitemap.xml')
    assert awaitable.text().count('<loc>') == 64
    assert not errors, errors
    print(json.dumps({'ok': True, 'paginas': resultados, 'csv': len(rows), 'anchos': [320,390,768,1280], 'erroresJS': errors}, ensure_ascii=False))
    browser.close()
