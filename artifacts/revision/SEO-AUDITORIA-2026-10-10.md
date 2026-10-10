# Auditoría SEO · TuHipotecaFácil.es · 10 de octubre de 2026

Proyecto Next.js 16 (App Router), HTML renderizado en servidor: el contenido principal y la calculadora llegan en el HTML inicial, visibles para Google sin ejecutar JavaScript. Dominio canónico: `https://tuhipotecafacil.es`.

## Diagnóstico inicial

Base correcta: títulos y descripciones propios por página, canonical, un H1 por página, robots.txt, sitemap, BreadcrumbList, páginas legales con `noindex` mientras faltan los datos del responsable y 404 con su código.

Problemas encontrados:

| Prioridad | Problema | Impacto |
|---|---|---|
| Alta | 2,8 MB de fuentes TTF en la portada (más que todo lo demás junto) | LCP lento en móvil |
| Alta | `web-hipoteca.vercel.app` y las previsualizaciones servían la web completa, indexable | Contenido duplicado |
| Media | Imagen social = logo alargado 2172 × 724; tarjeta `summary` | Previsualizaciones pobres en redes y WhatsApp |
| Media | Favicon = logo alargado; Google exige un icono cuadrado | Icono ilegible en resultados de búsqueda |
| Media | H1 de Cómo funciona, Guías y Metodología eran eslóganes | Menos relevancia temática |
| Media | Sin Organization/WebSite; guías sin Article; migas de 2 niveles en las guías | Entidad de marca difusa |
| Media | `/simulacion-gratuita` (página de conversión) con pocos enlaces internos | Menos autoridad interna |
| Baja | `www` sin redirección en código; 404 vacía; textos alternativos en inglés de la plantilla | Coherencia y UX |

## Cambios realizados

- Fuentes Noto Sans convertidas a WOFF2 con subconjunto latino (de ~580 KB a ~14 KB cada una), con el TTF como respaldo y caché de un año.
- `next.config.ts`: `X-Robots-Tag: noindex, nofollow` en cualquier host `*.vercel.app` y redirección permanente de `www.tuhipotecafacil.es` a la versión sin www.
- `robots.ts`: bloqueo total en previsualizaciones de Vercel (`VERCEL_ENV` distinto de `production`).
- `lib/site.ts`: marca en el título cuando cabe en unos 62 caracteres, imagen social de 1200 × 630 (`/brand/og.png`), `summary_large_image` y `og:type` `article` en las guías.
- `layout.tsx`: iconos cuadrados (`app/icon.png` y `app/apple-icon.png`), `themeColor` y verificación de Search Console opcional con `GOOGLE_SITE_VERIFICATION`.
- Datos estructurados: grafo Organization + WebSite + WebApplication en la portada, Article en las guías y BreadcrumbList de 3 niveles (Inicio › Guías › guía).
- H1 descriptivos en Cómo funciona, Guías y Metodología; el eslogan pasa a la entradilla.
- Descripciones nuevas de la portada, Simulación gratuita y Sobre nosotros; título de la portada con «gratis».
- Enlaces internos contextuales a las guías y a `/simulacion-gratuita` desde Cómo funciona y Simulación gratuita, y enlace del pie «Simulación gratuita con broker» en todas las páginas.
- Página 404 propia (`app/not-found.tsx`) con `noindex` y enlaces a las secciones principales.
- Sitemap con fechas reales de modificación y prioridades coherentes.

No se ha añadido FAQPage: desde 2023 Google solo muestra ese resultado enriquecido en webs oficiales de gobierno y salud. Tampoco hay reseñas ni valoraciones, porque no existen datos reales.

## Mapa de palabras clave (hipótesis pendientes de validar)

Los volúmenes y la dificultad no se han consultado. Hay que validarlos con Search Console tras unas semanas de datos, o con Google Ads Keyword Planner.

| URL | Intención | Consulta principal | Variantes |
|---|---|---|---|
| `/` | Transaccional/herramienta | calculadora de hipoteca | simulador hipoteca gratis, qué casa me puedo permitir, calcular cuota hipoteca |
| `/simulacion-gratuita` | Comercial | estudio de viabilidad hipoteca gratis | broker hipotecario gratis, me conceden la hipoteca, viabilidad hipotecaria |
| `/guias/que-casa-me-puedo-permitir` | Informativa | qué casa me puedo permitir | cuánto me prestan para una hipoteca, cuánto ganar para una hipoteca de X € |
| `/guias/gastos-comprar-vivienda` | Informativa | gastos de comprar una vivienda | cuánto dinero necesito para comprar un piso, ITP, gastos de notaría y registro |
| `/guias/hipoteca-fija-variable-mixta` | Informativa | hipoteca fija o variable | hipoteca mixta, qué es el TIN, euríbor |
| `/como-funciona`, `/metodologia` | Apoyo/confianza | marca + cómo funciona | se posicionan por marca; no compiten con las anteriores |

No conviene crear páginas por ciudad cambiando solo el nombre (contenido puerta). Si se hacen páginas locales, cada una debe aportar datos propios: precio por m² de la calculadora, impuestos de su comunidad autónoma y un ejemplo resuelto.

## Configuración externa pendiente

1. **Google Search Console**: añadir la propiedad de dominio `tuhipotecafacil.es` y verificarla con un registro TXT en el DNS de IONOS (o con `GOOGLE_SITE_VERIFICATION` en Vercel y redeploy), y enviar `https://tuhipotecafacil.es/sitemap.xml`.
2. **Vercel → Domains**: añadir `www.tuhipotecafacil.es`. El DNS ya apunta, pero sin ese paso no hay certificado y la redirección no actúa.
3. **Analítica (GA4)**: no instalada. Requiere el ID de medición `G-…` y una CMP con modo de consentimiento v2 antes de cargar cookies. Eventos recomendados: `generate_lead` (envío de `/api/lead`), clic en el teléfono y en «Calcular mi hipoteca».
4. **Google Business Profile**: solo aplica si hay oficina física o se presta el servicio con dirección real. No crear un perfil sin dirección verificable.

## Próximas prioridades

| Impacto | Urgencia | Acción |
|---|---|---|
| Alto | Alta | Activar FormSubmit y completar datos legales: E-E-A-T y confianza en una web financiera (YMYL) |
| Alto | Alta | Search Console y envío del sitemap |
| Alto | Media | Autoría real: nombre y número de registro de la broker como revisora de las guías |
| Medio | Media | Reducir el JavaScript de la portada (unos 970 KB sin comprimir: GSAP, motor IX2, Lottie); medir antes en PageSpeed Insights con la web publicada |
| Medio | Media | H1 de la portada con la intención principal (p. ej. «Calcula tu hipoteca, fácil desde el primer paso»), validando el diseño |
| Medio | Baja | Nuevas guías con preguntas reales de clientes de la broker (hipoteca para autónomos, hipoteca joven con aval ICO, hipoteca sin ahorros del 20 %) |
