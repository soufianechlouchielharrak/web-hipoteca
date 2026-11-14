export type PerfilDocumental = "asalariado" | "autonomo" | "otro";
export const PERFILES_DOCUMENTALES: { valor: PerfilDocumental; nombre: string }[] = [
  { valor: "asalariado", nombre: "Trabajo por cuenta ajena" },
  { valor: "autonomo", nombre: "Soy autónomo/a" },
  { valor: "otro", nombre: "Pensión u otros ingresos" },
];

type Documento = { id: string; texto: string };
export type GrupoDocumental = { titulo: string; documentos: Documento[] };
const comunes: Documento[] = [
  { id: "identidad", texto: "Documento de identidad vigente, por ambas caras cuando corresponda." },
  { id: "renta", texto: "Renta presentada o documento fiscal alternativo que pida la entidad." },
  { id: "extractos", texto: "Extractos del periodo solicitado, con titular y movimientos legibles." },
  { id: "ahorro", texto: "Justificantes del ahorro y de su origen si hay aportaciones recientes." },
  { id: "deudas", texto: "Relación de préstamos y avales, con recibos y saldos pendientes si existen." },
];
const porPerfil: Record<PerfilDocumental, Documento[]> = {
  asalariado: [
    { id: "contrato", texto: "Contrato laboral y anexos que reflejen tu situación actual." },
    { id: "nominas", texto: "Nóminas del periodo pedido y justificantes de ingresos adicionales." },
    { id: "vida", texto: "Vida laboral actualizada, si la entidad la solicita." },
  ],
  autonomo: [
    { id: "actividad", texto: "Alta o documentación de la actividad y vida laboral, según lo solicitado." },
    { id: "fiscal", texto: "Declaraciones fiscales anuales y trimestrales que correspondan a tu régimen." },
    { id: "negocio", texto: "Justificantes de Seguridad Social e información económica del negocio solicitada." },
  ],
  otro: [
    { id: "ingresos", texto: "Certificado de pensión o justificantes del origen, importe y continuidad de tus ingresos." },
    { id: "adicionales", texto: "Contratos y cobros que acrediten otros ingresos que quieras aportar." },
  ],
};

export function gruposDocumentales(perfiles: PerfilDocumental[]): GrupoDocumental[] {
  return [
    ...perfiles.map((perfil, i) => ({
      titulo: `Titular ${i + 1} · ${PERFILES_DOCUMENTALES.find((p) => p.valor === perfil)!.nombre}`,
      documentos: [...comunes, ...porPerfil[perfil]].map((d) => ({ ...d, id: `t${i + 1}-${d.id}` })),
    })),
    { titulo: "Vivienda y operación · carpeta compartida", documentos: [
      { id: "vivienda", texto: "Dirección, precio e información de la vivienda; nota simple si ya está identificada." },
      { id: "arras", texto: "Reserva o arras y justificantes de pagos, si ya existen; si no, anota «pendiente de vivienda»." },
      { id: "lista-banco", texto: "Lista confirmada por la entidad: documentos, periodos y canal de entrega." },
    ] },
  ];
}
