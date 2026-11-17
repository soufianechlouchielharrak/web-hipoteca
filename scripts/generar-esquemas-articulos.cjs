// Esquemas de tres conceptos, dibujados en SVG y exportados con Sharp. No son fotografías ni imágenes de IA.
const fs = require("node:fs"), path = require("node:path"), Module = require("node:module"), ts = require("typescript"), sharp = require("sharp");
const resolve = Module._resolveFilename;
Module._resolveFilename = function(name,parent,...rest){return resolve.call(this,name.startsWith("@/")?path.join(__dirname,"..",name.slice(2)):name,parent,...rest);};
require.extensions[".ts"]=(m,file)=>m._compile(ts.transpileModule(fs.readFileSync(file,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
const { ARTICULOS } = require("../lib/articulos/index.ts");
const out = path.join(__dirname,"../public/articulos");
const xml = s => s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
function lineas(texto,max){const out=[];let linea="";for(const palabra of texto.split(" ")){if(linea&&`${linea} ${palabra}`.length>max){out.push(linea);linea=palabra;}else linea=linea?`${linea} ${palabra}`:palabra;}if(linea)out.push(linea);return out;}
const simbolos = {
  empezar:'<rect x="17" y="19" width="66" height="50" rx="9"/><path d="M17 32h66M60 44h23v15H60z"/>',
  perfil:'<circle cx="34" cy="30" r="14"/><circle cx="69" cy="35" r="11"/><path d="M10 79c0-27 48-27 48 0M62 57c18 0 26 10 26 22"/>',
  ofertas:'<path d="M50 12v69M28 81h44M14 29h72M24 29 10 58h28zM76 29 62 58h28z"/>',
  vivienda:'<path d="M8 44 50 10l42 34M18 37v48h64V37M40 85V58h20v27"/>',
  tramites:'<rect x="17" y="19" width="66" height="66" rx="9"/><path d="M17 39h66M32 10v18M68 10v18m-37 40 13 12 25-26"/>',
  impuestos:'<rect x="23" y="8" width="54" height="80" rx="8"/><path d="M34 23h32v15H34zM34 52h4M49 52h4M64 52h4M34 66h4M49 66h4M64 66h4"/>',
  cuenta:'<path d="M12 80h77M17 80V58h14v22M43 80V39h14v41M69 80V18h14v62M14 40l30-23 22 10 21-18"/>',
  despues:'<circle cx="34" cy="35" r="22"/><circle cx="34" cy="35" r="6"/><path d="m49 51 38 37M68 70l11-11M58 60l8-8"/>',
};
// Cada tema del segundo lote tiene su propio dibujo; el resto conserva el modelo anterior.
const simbolosPersonalizados = {
 "negociar-precio-vivienda-presupuesto":'<path d="M8 43 40 15l32 28M18 35v48h35M55 48h25l15 18-29 25-17-19z"/><circle cx="67" cy="59" r="3"/>',
 "gastos-mudanza-compra-vivienda":'<path d="m17 30 33-16 33 16v43L50 89 17 73zM17 30l33 16 33-16M50 46v43M33 22l34 16M8 8h25M8 8v18M92 92H67M92 92V74"/>',
 "hipoteca-deuda-tarjeta-revolving":'<rect x="14" y="20" width="70" height="47" rx="7"/><path d="M14 34h70M24 53h16M23 81c17 17 49 10 55-9M78 72l-1 15M78 72 63 76"/>',
 "hipoteca-ingresos-alquiler":'<path d="M6 41 36 15l30 26M16 33v49h36M31 82V56h14v26"/><circle cx="75" cy="64" r="15"/><path d="M75 49V39M70 59h8a4 4 0 0 1 0 8h-6M75 79v10"/>',
 "hipoteca-dos-trabajos":'<rect x="7" y="21" width="49" height="33" rx="5"/><path d="M21 21v-9h20v9M7 35h49M28 35v9"/><rect x="43" y="58" width="49" height="33" rx="5"/><path d="M57 58v-9h20v9M43 72h49M64 72v9"/>',
 "hipoteca-excedencia-laboral":'<rect x="14" y="20" width="72" height="67" rx="7"/><path d="M14 39h72M30 12v17M70 12v17M39 52v23M60 52v23"/>',
 "cuenta-asociada-hipoteca-comisiones":'<path d="m9 32 39-20 39 20H9M18 41v28M39 41v28M60 41v13M9 78h45"/><circle cx="75" cy="72" r="18"/><path d="M75 58v28M81 63H71a5 5 0 0 0 0 9h6a5 5 0 0 1 0 9H67"/>',
 "responsabilidad-hipotecaria-capital-pendiente":'<path d="M50 10 85 23v28c0 18-20 31-35 39C35 82 15 69 15 51V23zM28 47l22-18 22 18M35 43v24h30V43M45 67V53h10v14"/>',
 "intereses-hipoteca-base-360-365":'<circle cx="50" cy="49" r="35"/><path d="M50 24v27l18 12M50 14V7M15 49H8M85 49h7M50 84v7"/>',
 "comprar-vivienda-embargo":'<path d="M7 42 40 13l33 29M17 34v51h27"/><rect x="51" y="55" width="38" height="32" rx="5"/><path d="M59 55V44a11 11 0 0 1 22 0v11M70 68v7"/>',
 "alquiler-opcion-compra-hipoteca":'<path d="M7 38 36 13l29 25M16 31v52h29"/><rect x="48" y="49" width="44" height="39" rx="5"/><path d="M48 62h44M59 42v14M80 42v14m-22 19 7 6 15-13"/>',
 "ite-iee-antes-comprar-piso":'<path d="M6 39 35 14l29 25M15 32v52h25M28 48h13v15H28z"/><circle cx="66" cy="62" r="20"/><path d="m80 77 14 14M60 56h12M60 65h9"/>',
 "reserva-inmobiliaria-arras-diferencias":'<path d="M19 13h43l16 16v29M62 13v18h16M30 43h30M30 55h20M19 13v73h31m5-12 25-25 12 12-25 25-17 5zM75 54l12 12"/>',
 "provision-fondos-gestoria-compra":'<path d="M17 12h35v76H17zM25 28h19M25 41h19M25 54h10M65 30h17l-3 15c19 16 17 41-6 41S48 61 68 45zM67 45h13M68 61h11M68 70h11"/>',
 "copia-escritura-hipoteca":'<path d="M12 12h48l13 14v47H12zM60 12v17h13M25 40h32M25 51h32M25 62h20M39 77v13h48V43H77"/>',
 "itp-comprar-vivienda-castilla-leon":'<path d="M13 85V27h15V14h12v13h20V14h12v13h15v58H13M27 85V53h16v32M57 73l18-27"/><circle cx="59" cy="48" r="4"/><circle cx="73" cy="71" r="4"/>',
 "itp-comprar-vivienda-galicia":'<path d="M7 41 38 14l31 27M18 33v51h27M31 84V56h14v28"/><ellipse cx="74" cy="76" rx="18" ry="9"/><path d="M56 65v11M92 65v11"/><ellipse cx="74" cy="65" rx="18" ry="9"/><path d="M56 54v11M92 54v11"/><ellipse cx="74" cy="54" rx="18" ry="9"/>',
 "itp-comprar-vivienda-aragon":'<path d="M10 86h80M18 86V66h18v20M41 86V46h18v40M65 86V22h18v64M13 43l22-15 16 7L77 9M64 9h13v13"/>',
 "certificado-saldo-cero-hipoteca":'<path d="M19 10h43l18 18v28M62 10v20h18M19 10v78h29M30 43h28M30 55h19"/><ellipse cx="41" cy="72" rx="7" ry="10"/><circle cx="74" cy="73" r="18"/><path d="m63 73 7 7 15-17"/>',
 "amortizacion-anticipada-comprobar-aplicacion":'<path d="M17 12h49l14 14v58l-10-6-10 6-10-6-10 6-10-6-13 6zM66 12v17h14M29 41h36M29 53h18m-17 15 9 9 23-20"/>',
};
const desdeArgumento=process.argv.slice(2).find(arg=>arg.startsWith("--desde="));
const desde=desdeArgumento?Number(desdeArgumento.slice(8)):1;
if(!Number.isInteger(desde)||desde<1)throw new Error("--desde debe ser un número entero positivo");
const seleccion=ARTICULOS.filter(g=>g.numero>=desde);
async function main(){
 fs.mkdirSync(out,{recursive:true});
 for(const g of seleccion){
  const titulo=lineas(g.short,32);
  const tarjetas=g.clavesVisuales.map((texto,i)=>{const x=70+i*365;const ls=lineas(texto,22);return `<rect x="${x}" y="422" width="330" height="190" rx="22" fill="#fffdf8" stroke="#ded5c4" stroke-width="2"/><circle cx="${x+165}" cy="458" r="22" fill="#102333"/><text x="${x+165}" y="466" text-anchor="middle" font-size="25" fill="#fff">${i+1}</text>${ls.map((l,j)=>`<text x="${x+165}" y="${527+j*36}" text-anchor="middle" font-size="27" fill="#102333">${xml(l)}</text>`).join("")}`;}).join("");
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750"><rect width="1200" height="750" fill="#f3eee3"/><path d="M0 0h1200v10H0z" fill="#b8904f"/><g font-family="DejaVu Sans,Arial,sans-serif"><text x="70" y="70" font-size="22" letter-spacing="3" fill="#7b5828">TU COMPRA, CON LAS CUENTAS CLARAS</text><circle cx="600" cy="174" r="65" fill="#e4d6b9"/><g transform="translate(552 126)" fill="none" stroke="#102333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${simbolosPersonalizados[g.slug] || simbolos[g.categoria]}</g>${titulo.map((l,i)=>`<text x="600" y="${303+i*52}" text-anchor="middle" font-size="43" font-weight="bold" fill="#102333">${xml(l)}</text>`).join("")}${tarjetas}<text x="600" y="680" text-anchor="middle" font-size="21" fill="#596570">Tres puntos para revisar en la guía</text><text x="600" y="720" text-anchor="middle" font-size="18" fill="#7b5828">TuHipotecaFácil.es</text></g></svg>`;
  await sharp(Buffer.from(svg)).webp({quality:88}).toFile(path.join(out,`${g.slug}.webp`));
  await sharp(Buffer.from(svg)).resize(480,300).webp({quality:82}).toFile(path.join(out,`${g.slug}-mini.webp`));
 }
 console.log(`Generados ${seleccion.length} esquemas de 1200×750 y ${seleccion.length} miniaturas.`);
}
main().catch(e=>{console.error(e);process.exitCode=1;});
