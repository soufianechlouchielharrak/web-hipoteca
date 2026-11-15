export const REVISION_EXPERIENCIA = "2026-11-15";
export const RECORRIDOS = [
  { id: "empezar", titulo: "Estoy empezando", descripcion: "Pon un límite de precio y reúne el ahorro antes de visitar viviendas.", pasos: [
    { texto: "Calcula tu presupuesto", href: "/#calculadora", ayuda: "Aparta una reserva y compara hasta tres escenarios." },
    { texto: "Planifica la entrada y los gastos", href: "/guias/cuanto-ahorrar-entrada-hipoteca", ayuda: "Distingue el precio del dinero que tendrás que aportar." },
    { texto: "Ordena tus documentos", href: "/guias/documentacion-pedir-hipoteca", ayuda: "Prepara ingresos, deudas y origen del ahorro." },
    { texto: "Comprueba qué limita tu compra", href: "/guias/que-casa-me-puedo-permitir", ayuda: "Decide si necesitas más ahorro, menos precio o revisar la cuota." },
  ] },
  { id: "vivienda-elegida", titulo: "Ya tengo una vivienda elegida", descripcion: "Comprueba las cuentas y los documentos antes de entregar una señal.", pasos: [
    { texto: "Calcula los impuestos de esa compra", href: "/herramientas/impuestos-compra-vivienda", ayuda: "Elige territorio y revisa si la base fiscal supera el precio." },
    { texto: "Pide los documentos al vendedor", href: "/guias/documentos-vendedor-antes-de-firmar", ayuda: "Revisa cargas, comunidad, IBI y estado del edificio." },
    { texto: "Revisa la reserva y las arras", href: "/guias/arras-contrato-reserva-compra", ayuda: "Aclara los plazos y qué sucede si no consigues financiación." },
    { texto: "Comprueba el efecto de la tasación", href: "/guias/tasacion-vivienda-hipoteca", ayuda: "Calcula cuánto aportarías si se tasa por debajo del precio." },
  ] },
  { id: "ofertas-banco", titulo: "Ya tengo ofertas del banco", descripcion: "Compara el coste completo con el mismo capital y plazo.", pasos: [
    { texto: "Lee la FEIN y la FiAE", href: "/guias/fein-fiae-oferta-vinculante", ayuda: "Identifica tipo, plazo, comisiones y condiciones de la oferta." },
    { texto: "Compara TAE y coste de las ofertas", href: "/herramientas/calculadora-tae-hipoteca", ayuda: "Incluye gastos iniciales y productos, además de la cuota." },
    { texto: "Valora las bonificaciones", href: "/guias/productos-vinculados-bonificaciones-hipoteca", ayuda: "Comprueba cuánto pagas por los productos que bajan el TIN." },
    { texto: "Prepara la firma notarial", href: "/guias/proceso-firma-hipoteca-notaria", ayuda: "Resuelve dudas y coordina documentación, pagos y plazos." },
  ] },
] as const;
