// Regresiones fiscales: umbrales, bases, cuotas conocidas y coherencia del presupuesto.
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), Module = require("node:module"), ts = require("typescript");
const resolve = Module._resolveFilename;
Module._resolveFilename = function (name, parent, ...rest) { return resolve.call(this, name.startsWith("@/") ? path.join(__dirname, "..", name.slice(2)) : name, parent, ...rest); };
require.extensions[".ts"] = (m, file) => m._compile(ts.transpileModule(fs.readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, file);
const { tributosVivienda, FISCALIDAD, REVISION_FISCAL } = require("../lib/hipoteca/fiscalidad.ts");
const { CCAA, PROVINCIAS } = require("../lib/hipoteca/datos.ts");
const { DATOS_INICIALES, precioMaximo, desglose } = require("../lib/hipoteca/calculo.ts");
const { impuestosCompra } = require("../lib/herramientas.ts");
const { GUIAS_TODAS } = require("../lib/guias-todas.ts");
const cerca = (a, b, margen = 0.001) => assert.ok(Math.abs(a - b) < margen, `${a} != ${b}`);
const itp = (ccaa, precio, extra = {}) => tributosVivienda({ ccaa, precio, vivienda: "usada", ...extra });
const nueva = (ccaa, precio) => tributosVivienda({ ccaa, precio, vivienda: "nueva" });

// Tarifas marginales: las porciones anteriores mantienen su tipo.
cerca(itp("aragon", 500000).impuesto, 40750);
cerca(itp("aragon", 800000).impuesto, 69500);
cerca(itp("baleares", 2500000).impuesto, 275000);
cerca(itp("castilla-y-leon", 300000).impuesto, 25000);
cerca(itp("cataluna", 800000).impuesto, 82000);
cerca(itp("cataluna", 2000000).impuesto, 230000);
cerca(itp("extremadura", 700000).impuesto, 63800);
// Saltos de tipo sobre toda la base: estos casos NO son escalas marginales.
cerca(itp("asturias", 300000).impuesto, 24000);
cerca(itp("asturias", 300000.01).impuesto, 27000.0009);
cerca(itp("asturias", 500000).impuesto, 45000);
cerca(itp("asturias", 500000.01).impuesto, 50000.001);
cerca(itp("valenciana", 1000000).impuesto, 90000);
cerca(itp("valenciana", 1000000.01).impuesto, 110000.0011);
cerca(itp("cantabria", 200000).impuesto, 18000); // No atribuir vivienda habitual.
cerca(itp("madrid", 200000, { valorFiscal: 220000 }).impuesto, 13200);
cerca(itp("madrid", 200000, { valorFiscal: 180000 }).impuesto, 12000);
cerca(itp("cataluna", 800000, { tipoConfirmado: 5 }).impuesto, 40000);
cerca(itp("madrid", 200000, { tipoConfirmado: 0 }).impuesto, 0);
cerca(itp("madrid", 200000, { tipoConfirmado: NaN }).impuesto, 12000);
cerca(itp("madrid", 200000, { tipoConfirmado: -1 }).impuesto, 12000);
cerca(nueva("canarias", 200000).impuesto, 14000);
cerca(nueva("canarias", 200000).ajd, 2000);
cerca(nueva("baleares", 999999).ajd, 14999.985);
cerca(nueva("baleares", 1000000).ajd, 20000);
cerca(nueva("castilla-la-mancha", 200000).ajd, 3000);
cerca(nueva("pais-vasco", 200000).ajd, 0);
cerca(nueva("ceuta", 200000).ajd, 500);
cerca(nueva("melilla", 200000).ajd, 500);
for (const [precio, tipo] of [[120000, .4], [120000.01, .5], [180000, .5], [180000.01, .75]]) cerca(nueva("madrid", precio).ajd, precio * tipo / 100);
cerca(tributosVivienda({ ccaa: "canarias", precio: 200000, vivienda: "nueva", tipoIndirectoConfirmado: 3, tipoAjdConfirmado: 0 }).impuesto, 6000);

for (const ccaa of Object.keys(CCAA)) {
  assert.ok(FISCALIDAD[ccaa].fuentes.length > 0, ccaa);
  assert.ok(FISCALIDAD[ccaa].nota.length > 0, ccaa);
  const provincia = PROVINCIAS.find(p => p.ccaa === ccaa).nombre;
  for (const vivienda of ["usada", "nueva"]) {
    for (const precio of [0, 200000, 500001, 1000001, 2500000]) {
      const d = { ...DATOS_INICIALES, provincia, vivienda };
      const fiscal = impuestosCompra({ ccaa, precio, vivienda });
      const compra = desglose(d, precio);
      cerca(compra.impuesto, fiscal.impuesto + fiscal.ajd);
      assert.ok(Number.isFinite(fiscal.total));
    }
    const d = { ...DATOS_INICIALES, provincia, vivienda, ingresos: 20000, ahorros: 350000 };
    const max = precioMaximo(d);
    const compra = desglose(d, max.precio);
    assert.ok(compra.faltaAhorro < 0.01 && compra.faltaIngresos < 0.01, `${ccaa} ${vivienda}`);
    const mas = desglose(d, max.precio + 100);
    assert.ok(mas.faltaAhorro > 0 || mas.faltaIngresos > 0, `Tope incoherente ${ccaa} ${vivienda}`);
  }
}
// Presupuesto junto a un salto fiscal: no debe saltar a un precio inviable al cruzarlo.
for (const provincia of ["Asturias", "Valencia", "Madrid", "Illes Balears"]) {
  const encontrada = PROVINCIAS.find(p => p.nombre === provincia || (provincia === "Illes Balears" && p.ccaa === "baleares"));
  assert.ok(encontrada, provincia);
  const d = { ...DATOS_INICIALES, provincia: encontrada.nombre, ingresos: 50000, ahorros: 300000 };
  const max = precioMaximo(d);
  const compra = desglose(d, max.precio);
  assert.ok(compra.prestamo <= .8 * max.precio + .01);
}
const fiscalGuia = GUIAS_TODAS.find(g => g.slug === "impuestos-compra-vivienda-itp-iva-ajd");
assert.equal(fiscalGuia.actualizada, REVISION_FISCAL);
assert.equal(GUIAS_TODAS.length, 127);
assert.equal(GUIAS_TODAS.filter(g => g.larga).length, 127);
const evidencia = path.join(require("node:os").tmpdir(), "thf-fiscal-20261115");
fs.mkdirSync(evidencia, { recursive: true });
fs.writeFileSync(path.join(evidencia, "fuentes.json"), JSON.stringify([...new Map(Object.values(FISCALIDAD).flatMap(f => f.fuentes).map(f => [f.url, f])).values()], null, 2));
console.log("OK: 19 territorios, tramos y saltos, base fiscal, tipos confirmados, obra nueva y coherencia entre herramientas y presupuesto.");
