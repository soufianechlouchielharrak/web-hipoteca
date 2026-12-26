export const INMOBI_PCODE = process.env.NEXT_PUBLIC_INMOBI_PCODE ?? "";
export const INMOBI_ACTIVO = /^[A-Za-z0-9_-]{8,40}$/.test(INMOBI_PCODE);
