// node scripts/verify-presupuesto.cjs — comprueba los ejemplos y la continuidad de las URL.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const resolve = Module._resolveFilename;
Module._resolveFilename = function (name, parent, ...rest) {
  return resolve.call(this, name.startsWith("@/") ? path.join(__dirname, "..", name.slice(2)) : name, parent, ...rest);
};
require.extensions[".ts"] = (m, file) => m._compile(ts.transpileModule(fs.readFileSync(file, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, file);

const { GUIAS } = require("../lib/guias.ts");
const { GUIAS_TODAS, contarPalabras } = require("../lib/guias-todas.ts");
const { GUIAS_PRESUPUESTO } = require("../lib/guias-largas/presupuesto.ts");
const { GUIAS_COMPRA_DOCUMENTOS } = require("../lib/guias-largas/compra-documentos.ts");
const { gruposDocumentales, PERFILES_DOCUMENTALES } = require("../lib/guias-largas/documentacion-lista.ts");
const { HERRAMIENTAS, cuotaMensual } = require("../lib/herramientas.ts");
const { gastosCompra } = require("../lib/hipoteca/calculo.ts");
const { EJ_AHORRO_COMPRA: ahorro, EJ_AHORRO_PRECIOS, EJ_PLAN_AHORRO, EJ_CAPACIDAD, SUPUESTOS_COMPRA: s } = require("../lib/guias-largas/presupuesto-ejemplos.ts");
const cerca = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} != ${b}`);

for (const e of EJ_AHORRO_PRECIOS) {
  cerca(e.entrada + e.precio * s.financiacion, e.precio);
  cerca(e.firma, e.entrada + e.impuestos + e.gastos);
  cerca(e.objetivo - e.firma, s.reserva);
  assert.ok(e.objetivo > e.entrada);
}
for (const p of EJ_PLAN_AHORRO) {
  assert.ok(p.inicial + p.meses * p.mensual >= ahorro.objetivo);
  assert.ok(p.inicial + (p.meses - 1) * p.mensual < ahorro.objetivo);
}
for (const { datos, resultado: r } of EJ_CAPACIDAD) {
  const prestamo = r.precio * (1 + s.impuesto) + gastosCompra(r.precio) - datos.ahorros;
  assert.ok(prestamo <= r.precio * s.financiacion + 0.01, "Se supera la financiación del ejemplo");
  assert.ok(cuotaMensual(prestamo, s.tin, s.plazo * 12) + datos.deudas <= datos.ingresos * 0.35 + 0.01, "Se supera el esfuerzo del ejemplo");
}
cerca(EJ_CAPACIDAD[0].resultado.precio, EJ_CAPACIDAD[1].resultado.precio);
assert.ok(EJ_CAPACIDAD[2].resultado.precio > EJ_CAPACIDAD[0].resultado.precio);
assert.equal(new Set(GUIAS_TODAS.map((g) => g.slug)).size, GUIAS_TODAS.length);
assert.equal(GUIAS_TODAS.length, 147, "Se conservan las 47 guías y se incorporan 100 artículos sin duplicados");
const rutas = new Set(["/", "/simulacion-gratuita", ...GUIAS_TODAS.map((g) => `/guias/${g.slug}`), ...HERRAMIENTAS.map((h) => `/herramientas/${h.slug}`)]);
for (const g of [...GUIAS_PRESUPUESTO, ...GUIAS_COMPRA_DOCUMENTOS]) {
  assert.equal(g.fecha, GUIAS.find((o) => o.slug === g.slug).fecha, "Debe conservarse la fecha original");
  assert.equal(GUIAS_TODAS.find((o) => o.slug === g.slug).larga, true);
  const textos = JSON.stringify(g);
  for (const match of textos.matchAll(/\]\((\/[^)]*)\)/g)) {
    assert.ok(rutas.has(match[1].split("#")[0]), `Enlace interno desconocido: ${match[1]}`);
  }
}
// La señal es parte del precio: no se añade al presupuesto otra vez.
cerca(10000 + (ahorro.firma - 10000), ahorro.entrada + ahorro.impuestos + ahorro.gastos);
cerca(ahorro.precio * s.financiacion + ahorro.firma, ahorro.precio + ahorro.impuestos + ahorro.gastos);
for (const p of PERFILES_DOCUMENTALES) {
  for (const otro of PERFILES_DOCUMENTALES) {
    const uno = gruposDocumentales([p.valor]);
    const dos = gruposDocumentales([p.valor, otro.valor]);
    const documentos = dos.flatMap((g) => g.documentos);
    assert.equal(new Set(documentos.map((d) => d.id)).size, documentos.length, "Cada titular necesita marcas independientes");
    assert.deepEqual(dos[0], uno[0]);
    assert.deepEqual(dos.at(-1), uno.at(-1), "Los documentos de vivienda no se duplican");
    assert.equal(dos.length, 3);
  }
}
console.log(JSON.stringify({ nuevas: GUIAS_TODAS.filter((g) => GUIAS_COMPRA_DOCUMENTOS.some((p) => p.slug === g.slug)).map((g) => ({ slug: g.slug, palabras: contarPalabras(g) })) }, null, 2));
console.log(JSON.stringify({ ok: true, guias: GUIAS_TODAS.length, objetivoAhorro: Math.round(ahorro.objetivo), escenarios: EJ_CAPACIDAD.map((e) => ({ nombre: e.nombre, precio: e.resultado.precio, limite: e.resultado.limitadoPor })), ampliadas: GUIAS_TODAS.filter((g) => GUIAS_PRESUPUESTO.some((p) => p.slug === g.slug)).map((g) => ({ slug: g.slug, palabras: contarPalabras(g) })) }, null, 2));
