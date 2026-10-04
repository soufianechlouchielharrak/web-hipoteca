// Intérprete local del texto libre ("Somos dos, cobramos 2.400 y 1.900 € y tenemos 60.000 ahorrados…").
// Es el respaldo cuando no hay clave de IA o la IA falla: cubre las frases habituales, no todas.
import { PROVINCIAS } from "./datos";
import type { Datos } from "./calculo";

export type Campos = Partial<Pick<Datos,
  "provincia" | "ahorros" | "ingresos" | "deudas" | "edad" | "contrato" | "uso" | "vivienda" | "plazo" | "tipo">> & {
  precioObjetivo?: number;
};

const sinTildes = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Ciudades y nombres alternativos que no coinciden con el nombre de la provincia. */
const ALIAS: Record<string, string> = {
  bilbao: "Bizkaia", vizcaya: "Bizkaia", "san sebastian": "Gipuzkoa", donostia: "Gipuzkoa", guipuzcoa: "Gipuzkoa",
  vitoria: "Álava", araba: "Álava", palma: "Illes Balears", mallorca: "Illes Balears", ibiza: "Illes Balears",
  menorca: "Illes Balears", baleares: "Illes Balears", "gran canaria": "Las Palmas", lanzarote: "Las Palmas",
  fuerteventura: "Las Palmas", tenerife: "Santa Cruz de Tenerife", "la palma": "Santa Cruz de Tenerife",
  oviedo: "Asturias", gijon: "Asturias", aviles: "Asturias", santander: "Cantabria", pamplona: "Navarra",
  logrono: "La Rioja", rioja: "La Rioja", vigo: "Pontevedra", coruna: "A Coruña", "la coruna": "A Coruña",
  santiago: "A Coruña", ferrol: "A Coruña", marbella: "Málaga", estepona: "Málaga", fuengirola: "Málaga",
  elche: "Alicante", benidorm: "Alicante", torrevieja: "Alicante", alacant: "Alicante", jerez: "Cádiz",
  algeciras: "Cádiz", cartagena: "Murcia", gandia: "Valencia", "castello": "Castellón", lerida: "Lleida",
  gerona: "Girona", orense: "Ourense", reus: "Tarragona", sabadell: "Barcelona", terrassa: "Barcelona",
  badalona: "Barcelona", hospitalet: "Barcelona", mostoles: "Madrid", alcala: "Madrid", getafe: "Madrid",
  leganes: "Madrid", fuenlabrada: "Madrid", dos_hermanas: "Sevilla", merida: "Badajoz", talavera: "Toledo",
  ponferrada: "León", "las rozas": "Madrid", pozuelo: "Madrid",
};

/** "60.000", "60k", "60 mil", "1,5 millones", "2.400,50" → número. */
function importe(raw: string, sufijo = ""): number | undefined {
  let s = raw.trim();
  if (/\d\.\d{3}(?!\d)/.test(s) || /\d,\d{1,2}$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
  else s = s.replace(",", ".");
  let n = parseFloat(s);
  if (!Number.isFinite(n)) return undefined;
  const suf = sufijo.trim().toLowerCase();
  if (suf.startsWith("k") || suf.startsWith("mil")) n *= 1000;
  if (suf.startsWith("mill") || suf === "m") n *= 1_000_000;
  return n;
}

const NUM = String.raw`(\d{1,3}(?:[.\s]\d{3})+(?:,\d{1,2})?|\d+(?:[.,]\d+)?)\s*(k|mil(?:\s+euros)?|millones|millón|m(?![a-zñ]))?`;

interface Hallazgo { n: number; i: number; fin: number; ctx: string }

function importes(texto: string): Hallazgo[] {
  const out: Hallazgo[] = [];
  const re = new RegExp(NUM, "gi");
  for (const m of texto.matchAll(re)) {
    const n = importe(m[1], m[2] ?? "");
    if (n === undefined) continue;
    const i = m.index ?? 0;
    const fin = i + m[0].length;
    out.push({ n, i, fin, ctx: texto.slice(Math.max(0, i - 40), Math.min(texto.length, fin + 40)) });
  }
  return out;
}

export function interpretar(textoOriginal: string): Campos {
  const t = sinTildes(textoOriginal);
  const c: Campos = {};

  // Provincia: primero nombres de provincia, luego ciudades conocidas.
  for (const p of PROVINCIAS) {
    const n = sinTildes(p.nombre);
    if (new RegExp(`\\b${n.replace(/ /g, "\\s+")}\\b`).test(t)) { c.provincia = p.nombre; break; }
  }
  if (!c.provincia) {
    for (const [alias, prov] of Object.entries(ALIAS)) {
      if (new RegExp(`\\b${alias.replace(/[_ ]/g, "\\s+")}\\b`).test(t)) { c.provincia = prov; break; }
    }
  }

  // Contrato, uso, tipo de vivienda y de hipoteca.
  if (/funcionari/.test(t)) c.contrato = "funcionario";
  else if (/autonom|freelance|por cuenta propia/.test(t)) c.contrato = "autonomo";
  else if (/temporal|eventual|interin|obra y servicio|fijo discontinuo/.test(t)) c.contrato = "temporal";
  else if (/indefinid|contrato fijo|fijos en la empresa/.test(t)) c.contrato = "indefinido";
  if (/segunda (residencia|vivienda)|vacacional|para invertir|para alquilar|inversion/.test(t)) c.uso = "segunda";
  else if (/vivienda habitual|primera vivienda|para vivir/.test(t)) c.uso = "habitual";
  if (/obra nueva|a estrenar|promocion|nueva construccion/.test(t)) c.vivienda = "nueva";
  else if (/segunda mano|usada/.test(t)) c.vivienda = "usada";
  if (/hipoteca (a tipo )?mixta|\bmixta\b/.test(t)) c.tipo = "mixta";
  else if (/hipoteca (a tipo )?variable|\bvariable\b/.test(t)) c.tipo = "variable";
  else if (/hipoteca (a tipo )?fija|tipo fijo|\bfija\b/.test(t)) c.tipo = "fija";

  // Edades y plazo ("tengo 34 años", "34 y 36 años", "a 30 años").
  const edades: number[] = [];
  for (const m of t.matchAll(/(?<![\d.,])(\d{2})\s*(?:y\s*(\d{2})\s*)?anos/g)) {
    const antes = t.slice(Math.max(0, (m.index ?? 0) - 14), m.index);
    if (/(\ba|plazo( de)?|en|durante)\s*$/.test(antes)) {
      const p = Number(m[1]);
      if (p >= 5 && p <= 40) c.plazo = p;
      continue;
    }
    for (const g of [m[1], m[2]]) if (g) edades.push(Number(g));
  }
  for (const m of t.matchAll(/\b(?:tengo|tenemos|edad(?: de)?)\s*(\d{2})(?![\d.,]?\d|\s*(?:k\b|mil|€|euros))/g)) edades.push(Number(m[1]));
  const validas = edades.filter((e) => e >= 18 && e <= 80);
  if (validas.length) c.edad = Math.min(...validas);

  // Importes, según las palabras que tengan cerca.
  let ingresos = 0;
  let anual = false;
  for (const h of importes(t)) {
    const antes = t.slice(Math.max(0, h.i - 45), h.i);
    const despues = t.slice(h.fin, h.fin + 45);
    if (/^\s*(anos|%|m2|metros|habitaciones|hijos)/.test(despues) || /\d{2}\s*$/.test(antes) && h.n < 100) continue;
    if (h.n < 300 && !/mil|k/.test(t.slice(h.i, h.fin))) continue;
    const cerca = `${antes}|${despues}`;
    if (/(prestamo|deuda|coche|financiacion|tarjeta)[^|]*$/.test(antes) || /^[^|]*(al mes|mensuales?)[^|]*(prestamo|coche|deuda)/.test(despues)) {
      if (h.n < 5000) { c.deudas = (c.deudas ?? 0) + h.n; continue; }
    }
    if (/(piso|casa|vivienda|precio|cuesta|vale|de unos|de hasta|presupuesto)[^,.]{0,25}$/.test(antes) && h.n >= 30000) {
      c.precioObjetivo = h.n;
      continue;
    }
    const pegado = `${antes.slice(-28)}|${despues.slice(0, 22)}`;
    const tengo = /(tengo|tenemos|contamos con)\s*$/.test(antes) && h.n >= 3000;
    if (tengo || (/ahorr|entrada|aportar|aporto|aportamos|colchon/.test(pegado) && !/cobr|gan|sueldo|nomina|ingres/.test(antes.slice(-20)))) {
      c.ahorros = (c.ahorros ?? 0) + h.n;
      continue;
    }
    if (/cobr|gan|sueldo|nomina|ingres|netos|brutos|salario/.test(cerca) || (h.n >= 600 && h.n <= 15000 && /y\s*$/.test(antes) && ingresos > 0)) {
      if (/(al ano|anuales|brutos al ano|anual)/.test(despues.slice(0, 25)) || h.n > 15000) anual = true;
      ingresos += anual && h.n > 15000 ? (h.n * (/(brut)/.test(cerca) ? 0.78 : 1)) / 12 : h.n;
      continue;
    }
  }
  if (ingresos > 0) c.ingresos = Math.round(ingresos);
  if (c.ahorros !== undefined) c.ahorros = Math.round(c.ahorros);
  return c;
}
