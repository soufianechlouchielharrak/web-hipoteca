# Calculadora de hipoteca con IA — Investigación de competencia

Fecha: 2026-10-04 · Mercado: España

## 1. Quién lo está haciendo ya

| Competidor | Qué ofrece | Uso de IA | Cómo convierte en lead | Modelo de ingresos |
|---|---|---|---|---|
| **iAhorro** (iahorro.com/calculadoras/que-casa-me-puedo-permitir) | 6 campos: provincia, ahorros, uso, contrato, ingresos, edad → precio máximo. Ejemplos de perfiles (Eva, Paloma…), reseñas y guía SEO larga | **iAhorro Neo**: app dentro de ChatGPT (mayo 2026) | Botón «Llamadme» tras el resultado → gestor humano | Bróker gratuito: cobra al banco al firmar |
| **Trioteca** | Plataforma hipotecaria online | Primera app hipotecaria en ChatGPT (junio 2026) y botones «Pregunta a ChatGPT sobre Trioteca» con un prompt ya escrito (posicionamiento en IA / GEO) | Conversación → asesor | Comisión bancaria |
| **SmartCredit+** (scplus.es/asistente-ia) | Asistente IA 24/7: capacidad, importe máximo, ratio de endeudamiento, comparativa de 10-15 bancos, OCR de documentos | Chat + formulario guiado por IA | 4 pasos: perfil → análisis → comparativa → asesor humano hasta notaría | Intermediario BdE nº E103, 0 € para el cliente |
| **Pantia** (pantia.com) | Bróker digital «inteligencia hipotecaria»: simulaciones, viabilidad, revisión de documentos | App en ChatGPT; mucho contenido SEO sobre «IA para hipotecas» | Contacto/WhatsApp | Intermediario BdE nº E586, gratis para el usuario |
| **Iproteca** (iproteca.com) | +15 herramientas: Viabilidad Express (30 s), precio máximo, simulador, valoración del inmueble, asistente de voz IA, chatbot de abogado inmobiliario | La más amplia en herramientas | Estudio gratis sin datos al principio → viabilidad → expediente | 3 % sobre el éxito (incluido en la financiación) |
| **Gibobs** | Bróker con +70 entidades, programa para inmobiliarias y promotoras (alianza con Engel & Völkers) | Poca IA visible | Calculadora → registro | Comisión bancaria; partners inmobiliarios |
| **Openteca / OpenICI** | CRM hipotecario para inmobiliarias | — | La inmobiliaria mete al cliente | Reparte con la inmobiliaria la comisión del banco: **0,4 % del importe de la hipoteca** (según su snippet en Google) |
| **Homter** | «Agente del comprador»: búsqueda off-market, inspección, revisión legal + bróker | — | «Solicita tu estudio» | Honorarios del comprador + hipoteca |
| **Mortgage in Spain** | Público extranjero/no residentes, 17 idiomas, landings «bróker hipotecario + ciudad», GPT propio | GPT en ChatGPT | Llamada agendada | Honorarios del bróker (BdE D969) |
| Portales y bancos: idealista/hipotecas, Fotocasa, HelpMyCash, BBVA, CaixaBank, Bankinter, Banco de España | Calculadoras clásicas de formulario | No | Formulario del propio banco o bróker | Producto propio |

## 2. Patrones comunes

1. **La IA se queda en la entrada.** Todos usan la IA para responder dudas y preparar el perfil, y después pasan el caso a un humano. Nadie promete aprobación.
2. **La guerra ya está en ChatGPT.** iAhorro, Trioteca y Pantia tienen apps dentro de ChatGPT desde mayo-junio de 2026. El tráfico de «primera consulta» se va de Google a las IAs.
3. **Todos acaban en una hipoteca vía bróker** (comisión del banco). Ninguno monetiza la **venta de la vivienda** pasando el lead a una inmobiliaria: es el hueco de nuestro modelo.
4. **Las calculadoras son formularios fríos** con resultado de un solo número. No hay explicación personalizada, ni escenarios, ni plan de acción.
5. **Los LLM calculan mal.** HelpMyCash demostró que ChatGPT da 685,35 €/mes en vez de 672,93 € (150.000 € a 25 años al 2,5 %) por un error en la potencia. Argumento para nosotros: **el cálculo exacto lo hace el código y la IA solo lo explica**.

## 3. Huecos donde podemos ser mejores

1. **«Qué casa me puedo permitir, y dónde»:** cruzar el presupuesto con precios €/m² por municipio o barrio → «con tu perfil puedes comprar ~75 m² en Getafe o ~55 m² en Chamberí». Nadie lo hace bien, y lleva de forma natural al lead para la inmobiliaria de esa zona.
2. **Explicación en lenguaje natural del resultado** + escenarios («si ahorras 6 meses más…», «si sube el Euríbor 1 punto…», «con aval ICO para jóvenes / 95 %»).
3. **Ayudas públicas por comunidad autónoma** (avales ICO menores de 35, hipoteca joven de cada comunidad, ITP reducido): pocas calculadoras las integran y son muy buscadas en SEO.
4. **Gastos reales por comunidad** (ITP vs IVA+AJD, notaría, registro, tasación): el 10 % genérico que usan todos es inexacto.
5. **Informe descargable / enviado por email** = captura de lead sin la fricción de «Llamadme».
6. **Contenido para posicionar en IA (GEO):** páginas por ciudad y perfil, datos propios citables, llms.txt (ver la skill `ai-seo-geo`).

## 4. Monetización — puntos críticos

### AdSense
- Las hipotecas están entre los nichos con CPC más alto («hipoteca tipo fijo» ~34 € CPC en Google Ads según Optimoclick 2026). Hay que tener en cuenta que muchos anunciantes serán los propios competidores (iAhorro, bancos).
- Es contenido **YMYL** (finanzas): Google exige E-E-A-T. Hace falta autoría, fuentes, aviso legal y metodología visible para posicionar y para que AdSense lo apruebe.
- Tensión: anuncios del banco o de un bróker en la página del resultado pueden **robarnos el lead**. Conviene no poner anuncios junto al CTA de conversión.

### Pasar el lead y cobrar comisión — ⚠️ revisar con un abogado
- **Ley 5/2019, art. 4.5:** es *intermediario de crédito inmobiliario* quien, a cambio de remuneración, **pone en contacto** a un prestatario con un prestamista o le presenta contratos de préstamo. Exige inscripción en el Banco de España o en la comunidad autónoma, seguro de RC, formación, etc.
- **Si cobramos por la venta del inmueble** (referido a una inmobiliaria), eso es intermediación inmobiliaria y en principio no es crédito → mucho más sencillo.
- **Si cobramos por la hipoteca** (pasar el lead a un bróker o banco), hay riesgo de que se considere intermediación de crédito. Opciones legales: ser **representante designado** (art. 4.8) de un intermediario registrado, o un acuerdo de colaboración / marketing con un bróker que asuma la parte regulada (modelo Openteca: 0,4 % del importe).
- RGPD: consentimiento explícito y separado para ceder los datos a la inmobiliaria o al bróker, con su nombre indicado.

## 5. Fuentes
- https://www.iahorro.com/calculadoras/que-casa-me-puedo-permitir
- https://www.iahorro.com/blog/noticias/iahorro-neo-primer-broker-hipotecario-chatgpt
- https://intereconomia.com/inmobiliario/la-nueva-guerra-hipotecaria-empieza-en-chatgpt-cada-vez-mas-compradores-consultan-primero-a-la-ia-20260608-0840/
- https://www.scplus.es/asistente-ia
- https://pantia.com/ia-hipotecas/
- https://iproteca.com/
- https://www.gibobs.com/ · https://www.gibobs.com/inmobiliarias-y-promotoras/
- https://www.openteca.es/ (solo el snippet de Google; la web no cargó)
- https://homter.es/
- https://www.mortgageinspain.es/es/chatgpt
- https://www.helpmycash.com/blog/este-es-el-error-que-comete-chatgpt-al-calcular-la-cuota-de-una-hipoteca/
- https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814
- https://www.optimoclick.com/blog/las-50-palabras-clave-mas-caras-en-google-ads-para-2026/
