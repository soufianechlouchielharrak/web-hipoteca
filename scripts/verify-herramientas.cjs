// Verifica amortización, casos límite y continuidad de las guías ampliadas.
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), Module = require("node:module"), ts = require("typescript");
const resolve = Module._resolveFilename;
Module._resolveFilename = function (name, parent, ...rest) { return resolve.call(this, name.startsWith("@/") ? path.join(__dirname, "..", name.slice(2)) : name, parent, ...rest); };
require.extensions[".ts"] = (m, file) => m._compile(ts.transpileModule(fs.readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, file);
const { cuotaMensual, cuadro, sumaIntereses, amortizacionAnticipada, compararTipos, calcularOferta, cambioHipoteca, HERRAMIENTAS, HERRAMIENTA_DE_GUIA } = require("../lib/herramientas.ts");
const { GUIAS } = require("../lib/guias.ts");
const { GUIAS_TODAS } = require("../lib/guias-todas.ts");
const { GUIAS_ARRAS_NOTARIA } = require("../lib/guias-largas/arras-notaria.ts");
const cerca = (a, b, margen = 0.01) => assert.ok(Math.abs(a - b) < margen, `${a} != ${b}`);
cerca(cuotaMensual(200000, 3, 360), 843.21);
cerca(cuotaMensual(12000, 0, 12), 1000);
for (const anos of [1, 5, 20, 25, 30]) {
  const filas = cuadro(200000, 3, anos * 12);
  assert.equal(filas.length, anos * 12);
  cerca(filas.reduce((s, f) => s + f.capital, 0), 200000);
  cerca(filas.at(-1).pendiente, 0);
  assert.ok(filas.every(f => f.capital > 0 && f.intereses >= 0));
}
assert.ok(sumaIntereses(cuadro(200000, 3, 360)) > sumaIntereses(cuadro(200000, 3, 240)));
const entrada = { capital: 180000, anos: 5, tinFijo: 3, euribor: 2, diferencial: 1, tinMixtaInicial: 3, anosFijosMixta: 5, diferencialMixta: 1 };
assert.equal(compararTipos(entrada)[1].stress, null, "No debe simular un año 6 posterior al vencimiento");
assert.equal(compararTipos(entrada)[2].stress, null);
assert.equal(compararTipos({ ...entrada, anos: 6 })[1].stress.length, 3);
for (const importe of [5000, 10000, 20000]) {
  const r = amortizacionAnticipada({ capitalPendiente: 150000, tin: 3, anosRestantes: 25, importe, comision: 0 });
  assert.ok(r.reducirPlazo.ahorroNeto > r.reducirCuota.ahorroNeto);
  assert.ok(r.reducirCuota.cuota < r.cuotaActual);
  assert.ok(r.reducirPlazo.meses < 300);
}
const gratis = calcularOferta(180000, 25, { tin: 2.4, apertura: 0, gastosIniciales: 0, costeAnual: 0 });
cerca(gratis.tae, (Math.pow(1 + 0.024 / 12, 12) - 1) * 100, 0.000001);
const productos = calcularOferta(180000, 25, { tin: 2.4, apertura: 0, gastosIniciales: 0, costeAnual: 900 });
cerca(productos.cuota, gratis.cuota);
cerca(productos.costeTotal - gratis.costeTotal, 22500);
assert.ok(productos.tae > gratis.tae);
const cambio = cambioHipoteca({ capitalPendiente: 150000, tinActual: 3.5, anosRestantes: 25, tinNuevo: 2.6, comision: 0, otrosCostes: 800 });
assert.ok(cambio.ahorroMensual * cambio.mesesRecuperar >= 800);
assert.ok(cambio.ahorroMensual * (cambio.mesesRecuperar - 1) < 800);
assert.equal(GUIAS_TODAS.length, 127);
assert.equal(new Set(GUIAS_TODAS.map(g => g.slug)).size, 127);
const rutas = new Set(["/", ...GUIAS_TODAS.map(g => `/guias/${g.slug}`), ...HERRAMIENTAS.map(h => `/herramientas/${h.slug}`)]);
for (const g of GUIAS_ARRAS_NOTARIA) {
  assert.equal(g.fecha, GUIAS.find(o => o.slug === g.slug).fecha);
  assert.equal(GUIAS_TODAS.find(o => o.slug === g.slug).larga, true);
  for (const m of JSON.stringify(g).matchAll(/\]\((\/[^)]+)\)/g)) assert.ok(rutas.has(m[1].split("#")[0]), `Enlace roto ${m[1]}`);
}
for (const [guia, herramienta] of Object.entries(HERRAMIENTA_DE_GUIA)) {
  assert.ok(GUIAS_TODAS.some(g => g.slug === guia), guia);
  assert.ok(HERRAMIENTAS.some(h => h.slug === herramienta), herramienta);
}
console.log("OK: cuotas, saldos, escenarios de tipos, amortización, TAE, recuperación de costes y 127 URL de guías.");
