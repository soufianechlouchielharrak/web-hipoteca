# TuHipotecaFácil.es · Revisión del 4 de octubre de 2026

## Contexto y contenido

Se ha leído `investigacion-competencia.md` y contrastado el enfoque con las herramientas públicas de [iAhorro](https://www.iahorro.com/calculadoras/que-casa-me-puedo-permitir) y la metodología del [simulador hipotecario del Banco de España](https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/calculo-de-la-tae-de-un-prestamo-hipotecario.html).

El mensaje de la web se centra en presupuesto de compra, cuota, gastos, escenarios y explicación con IA. Se describen las capacidades presentes en el proyecto; no se anuncian acuerdos con bancos, aprobaciones ni testimonios inexistentes. Se conserva el orden de las secciones, los carruseles y las animaciones de la página.

El logo original se sirve desde `public/brand/logo.png`. Su azul casi negro y sus tonos dorados se aplican a navegación, botones, fondos, gráficos, calculadora y animaciones. Las capturas y referencias a la aplicación anterior se sustituyen por contenido hipotecario.

## Scroll

La calculadora es una sola instancia. Ahora está dentro de la pista del portátil, anclada con `position: sticky`. El scroll transforma y recorta la pantalla completa, sin compensar cada desplazamiento del documento con una traslación inversa. La altura de la pista incluye la calculadora y el recorrido del zoom, de modo que la pantalla se libera al llegar a tamaño completo. Los enlaces internos calculan su destino al final del zoom.

## Verificación

- `npx tsc --noEmit`: correcto.
- `npm run build`: correcto.
- Browser Use, ejecutado mediante su launcher Windows `browser-harness`.
- Escritorio 1440 × 900; móviles 390 × 844 y 320 × 740.
- Nueve posiciones de scroll por tamaño, incluyendo regreso hacia arriba: el desplazamiento interno medido del título es inferior a 0,001 px.
- Una única calculadora; liberación al finalizar el zoom y scroll normal posterior.
- Movimiento reducido: calculadora en flujo normal, sin transformación ni pista vacía.
- CTA del hero: llega a la calculadora completamente abierta.
- Consulta: abre el diálogo, traslada el texto al campo del asistente y cierra el diálogo. No se ha enviado la consulta a la API.
- Menú móvil: abre y cierra al seleccionar una sección.
- Sin imágenes rotas, anclas inexistentes ni desbordamiento horizontal en las comprobaciones.

La prueba de regresión está en `scripts/verify-scroll.py`. Se ejecuta con el proyecto abierto en el navegador de Browser Use:

```powershell
$OutputEncoding = [System.Text.UTF8Encoding]::new()
$env:PYTHONIOENCODING = 'utf-8'
Get-Content -Raw -Encoding utf8 scripts/verify-scroll.py | browser-harness
```

Esta revisión no modifica ni valida los servicios externos de IA o recepción de contactos.
