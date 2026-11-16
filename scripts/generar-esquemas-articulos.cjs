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
async function main(){
 fs.mkdirSync(out,{recursive:true});
 for(const g of ARTICULOS){
  const titulo=lineas(g.short,32);
  const tarjetas=g.clavesVisuales.map((texto,i)=>{const x=70+i*365;const ls=lineas(texto,22);return `<rect x="${x}" y="422" width="330" height="190" rx="22" fill="#fffdf8" stroke="#ded5c4" stroke-width="2"/><circle cx="${x+165}" cy="458" r="22" fill="#102333"/><text x="${x+165}" y="466" text-anchor="middle" font-size="25" fill="#fff">${i+1}</text>${ls.map((l,j)=>`<text x="${x+165}" y="${527+j*36}" text-anchor="middle" font-size="27" fill="#102333">${xml(l)}</text>`).join("")}`;}).join("");
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750"><rect width="1200" height="750" fill="#f3eee3"/><path d="M0 0h1200v10H0z" fill="#b8904f"/><g font-family="DejaVu Sans,Arial,sans-serif"><text x="70" y="70" font-size="22" letter-spacing="3" fill="#7b5828">TU COMPRA, CON LAS CUENTAS CLARAS</text><circle cx="600" cy="174" r="65" fill="#e4d6b9"/><g transform="translate(552 126)" fill="none" stroke="#102333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${simbolos[g.categoria]}</g>${titulo.map((l,i)=>`<text x="600" y="${303+i*52}" text-anchor="middle" font-size="43" font-weight="bold" fill="#102333">${xml(l)}</text>`).join("")}${tarjetas}<text x="600" y="680" text-anchor="middle" font-size="21" fill="#596570">Tres puntos para revisar en la guía</text><text x="600" y="720" text-anchor="middle" font-size="18" fill="#7b5828">TuHipotecaFácil.es</text></g></svg>`;
  await sharp(Buffer.from(svg)).webp({quality:88}).toFile(path.join(out,`${g.slug}.webp`));
  await sharp(Buffer.from(svg)).resize(480,300).webp({quality:82}).toFile(path.join(out,`${g.slug}-mini.webp`));
 }
 console.log(`Generados ${ARTICULOS.length} esquemas de 1200×750 y ${ARTICULOS.length} miniaturas.`);
}
main().catch(e=>{console.error(e);process.exitCode=1;});
