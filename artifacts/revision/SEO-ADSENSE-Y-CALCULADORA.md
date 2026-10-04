# Revisión de calculadora, voz y preparación editorial

Fecha: 4 de octubre de 2026.

## Cambios terminados

- Calculadora con seis datos esenciales, ahorros e ingresos en paralelo, cifras más proporcionadas y 32 px entre columnas en escritorio.
- Condiciones del préstamo, ejemplos, desglose y análisis se muestran bajo petición sin perder los valores introducidos.
- En escritorio, formulario reducido de 877 a aproximadamente 464 px. La sección completa pasa de 2.073 a aproximadamente 1.258 px (un 39 % menos). Medidas a 1440 × 900, sin desplegables abiertos.
- Portada centrada en hero, calculadora, ventajas, enlaces a guías y preguntas frecuentes. Eliminados de su carga inicial los carruseles, vídeos y bibliotecas de animación que ya no necesita.
- Página Cómo funciona, con explicación ampliada y las tarjetas de presupuesto en metros y comparación de escenarios que antes estaban en la portada.
- Tres guías originales enlazadas entre sí: presupuesto, gastos y tipos de hipoteca. Metodología separada con hipótesis, límites y fuentes.
- Navegación responsive, enlaces entre páginas, una única cabecera H1 por ruta, canonicals propios, Open Graph, robots y sitemap.
- Datos estructurados WebApplication en la portada y BreadcrumbList en páginas interiores, comprobados en el DOM. No se inventan reseñas, credenciales ni autores expertos.
- Tipos precargados identificados como hipótesis editables, sin presentarlos como cotizaciones u ofertas actuales verificadas.

## Micrófono

El botón anterior ignoraba los errores y declaraba que estaba escuchando antes de recibir el evento real de inicio. Ahora se distinguen inicio, escucha y finalización, se muestran errores accionables y el dictado puede detenerse y reintentarse. El texto se conserva entre intervenciones y se limita a 1.200 caracteres. La grabación no se envía al servidor de este proyecto.

`scripts/verify-voice.py` comprueba con un servicio de voz simulado: transcripción, añadido de una segunda intervención, parada, reintento, permisos denegados, error de red, falta de dispositivo, silencio, excepción de arranque y navegador no compatible. No prueba una grabación real ni la disponibilidad del servicio de voz del navegador. Esta última prueba requiere micrófono, permiso y un navegador compatible.

## Verificación realizada

- TypeScript y compilación de producción.
- Rutas públicas, canonicals propios, un H1 por página, robots, sitemap y 404 de rutas inexistentes.
- Páginas revisadas a 1440, 390 y 320 píxeles de ancho, sin desbordamiento horizontal.
- Entrada directa desde otra página a `/#calculadora`: llega al final del zoom.
- `scripts/verify-scroll.py`: nueve posiciones por tamaño, scroll inverso y movimiento reducido, con una sola instancia de calculadora.
- Cambio real de un campo con teclado: pasar de 80.000 a 50.000 euros de ahorros cambia el presupuesto de 299.400 a 185.000 euros en el perfil inicial.
- Apertura de condiciones y desglose conserva los valores y no desborda en los tres tamaños.

## Pendientes antes de publicar y solicitar AdSense

1. Completar `SITE_LEGAL_NAME`, `SITE_LEGAL_NIF`, `SITE_LEGAL_ADDRESS` y `SITE_CONTACT_EMAIL` con datos reales. Se han solicitado al usuario. Las páginas de contacto, privacidad, cookies y aviso legal están señaladas como pendientes y llevan `noindex` mientras faltan esos datos; tampoco entran en el sitemap. La configuración no sustituye revisar el contenido legal y las condiciones de los proveedores elegidos.
2. Confirmar el dominio en `SITE_URL`, configurar HTTPS y verificar dominio y sitemap en Search Console. No se ha desplegado ni conectado Search Console.
3. Verificar tablas fiscales, referencias de mercado y ayudas con fuentes actualizadas antes de utilizarlas como información vigente. Hoy se identifican como hipótesis orientativas. Incorporar revisión profesional y autoría real cuando existan, sin inventarlas.
4. Configurar el identificador real `ADSENSE_PUBLISHER_ID` (formato `pub-` y 16 dígitos). `/ads.txt` devuelve 404 mientras no exista un identificador válido. La ruta está preparada, pero no activa publicidad.
5. Antes de servir anuncios, integrar y comprobar una CMP certificada por Google y el consentimiento aplicable. No se ha insertado un banner ficticio ni código publicitario sin esa integración. Mantener anuncios identificados y separados del formulario, controles y resultados.
6. Revisar privacidad con los datos definitivos de alojamiento, proveedor de IA, conservación, transferencias y vías de ejercicio de derechos. Comprobar rendimiento y Core Web Vitals en el dominio publicado; las pruebas locales no equivalen a datos de usuarios reales ni garantizan posicionamiento.

El antiguo endpoint de contactos solo registraba datos en consola y prometía una llamada sin una entrega real a una agencia. Se ha retirado esa captación: la tarjeta ahora propone preparar la compra con una guía y `/api/lead` responde 503 sin recoger datos. Habilitarla en el futuro exige un destinatario identificado y un flujo de entrega real.

## Referencias consultadas

- [Google: páginas preparadas para AdSense](https://support.google.com/adsense/answer/7299563).
- [Google: requisitos de CMP certificada](https://support.google.com/adsense/answer/13554020).
- [Google Search Central: contenido útil y fiable](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).
- [MDN: Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API).
- [Banco de España: gastos asociados a la hipoteca](https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html).
- [Banco de España: cálculo de TAE](https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/calculo-de-la-tae-de-un-prestamo-hipotecario.html).

No se garantiza aprobación de AdSense ni posiciones en Google. La base técnica y editorial está implementada; las condiciones pendientes anteriores requieren datos y servicios reales.
