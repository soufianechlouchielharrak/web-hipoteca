# web-hipoteca — calculadora de hipotecas con IA sobre la réplica de mojek.money

Réplica en Next.js 16 de la portada de https://www.mojek.money/ (hecha en Webflow): mismo markup y
clases, mismo CSS, mismas animaciones (motor IX2 de Webflow portado) y los mismos carruseles,
Lottie y vídeo. Sobre esa base, el móvil del hero se ha sustituido por un **portátil** cuya pantalla
es la **calculadora hipotecaria con IA**: al hacer scroll el portátil se acerca y la calculadora
pasa a ocupar la pantalla completa; debajo siguen el resto de secciones.

## Comandos

```bash
npm install
npm run dev      # desarrollo
npm run build    # compilación de producción (parar antes `npm run dev`)
npm run start    # servir la compilación
```

## IA (opcional)

Copia `.env.example` como `.env.local` y pon tu `ANTHROPIC_API_KEY`. Sin clave, la calculadora
funciona igual: el texto libre lo interpreta un analizador local y el análisis se genera con las
mismas cifras (la interfaz lo marca como «Automático» en vez de «IA»).

La IA nunca calcula: las cifras salen de `lib/hipoteca/calculo.ts` y Claude solo (1) convierte el
texto del usuario en datos del formulario y (2) explica el resultado y responde preguntas.

## Estructura

| Ruta | Qué hay |
|---|---|
| `components/sections/Portatil.tsx` | Portátil del hero y zoom con el scroll: la sección de la calculadora se encoge con `transform` + `clip-path` dentro de la pantalla y se suelta al llegar a pantalla completa |
| `components/calculadora/` | Calculadora: formulario, resultado, asesor con IA y contacto con la inmobiliaria |
| `lib/hipoteca/datos.ts` | Datos de mercado: euríbor, tipos, criterios bancarios, ITP/AJD por comunidad, provincias y €/m² |
| `lib/hipoteca/calculo.ts` | Cálculo puro: precio máximo (ahorros e ingresos), desglose, escenarios y amortización |
| `lib/hipoteca/parser.ts` | Intérprete local del texto libre (respaldo de la IA) |
| `lib/hipoteca/ia.ts` | Cliente de Claude, contexto con las cifras, prompts, límite por IP y respuestas locales |
| `app/api/ia/extraer`, `app/api/ia/analisis`, `app/api/lead` | Rutas: texto → datos, análisis en streaming, recepción de contactos |
| `app/hipoteca.css` | Estilos del portátil (`lx-`) y de la calculadora (`hc-`) |
| `app/globals.css` | Hoja de Webflow podada a las reglas que usa la portada, más los estados iniciales de IX2 y el custom code de la referencia |
| `components/sections/*.tsx` | Markup de cada sección de la referencia, generado a partir del DOM original |
| `components/Interactions.tsx` | Arranca todos los comportamientos sobre el markup estático |
| `lib/ix2.ts` + `lib/ix2-home.json` | Mini-motor que ejecuta las interacciones IX2 originales |
| `lib/webflow.ts` | Splide, SplitType + GSAP, Lottie, vídeo de fondo, buscador y menú |
| `public/` | Imágenes, fuentes Noto Sans, animaciones Lottie y vídeo de la referencia |

## Criterios del cálculo

- Financiación máxima: 80 % del precio en vivienda habitual, 70 % en segunda vivienda.
- Cuota (más otras deudas) hasta el 35 % de los ingresos netos (30 % con contrato temporal o autónomo).
- Plazo recortado para terminar de pagar antes de los 75 años.
- Impuestos: ITP general de la comunidad (usada) o IVA + AJD (obra nueva); gastos de notaría,
  registro, gestoría y tasación estimados.
- Escenarios: +10.000 € de ahorro, +500 €/mes, más plazo, sin deudas, banco al 90 %, aval ICO
  (≤ 35 años) e ITP joven.

## Antes de publicar

- Los textos, logotipos, capturas, logos de bancos y testimonios del resto de la página son de
  Mojek: hay que sustituirlos por contenido propio en `components/sections/`.
- Revisar los datos de `lib/hipoteca/datos.ts` (euríbor, tipos, ITP) y sustituir la tabla de €/m²
  por datos reales.
- `app/api/lead` solo valida y escribe en el log: falta guardarlo (base de datos o CRM) y avisar a
  la inmobiliaria. Falta también la página de política de privacidad.
- El límite de peticiones es en memoria: en un hosting serverless hay que moverlo a un almacén compartido.

## Diferencias con la referencia, a propósito

- **Sin widget de ElevenLabs ni analítica** (Google Analytics, GTM, píxel de Meta): son cuentas de Mojek.
- **Testimonios quietos, como en la referencia.** Allí Splide 3.2.2 y AutoScroll 0.5.3 son incompatibles,
  la marquesina se rompe a los pocos fotogramas y queda parada. Aquí se reproduce lo mismo sin
  errores en consola. Para que se muevan: `MARQUEE_MOTION = true` en `lib/webflow.ts`.
