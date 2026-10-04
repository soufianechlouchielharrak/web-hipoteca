// Iconos en línea (heredan color y tamaño del texto).
type P = { className?: string };
const base = { width: "1em", height: "1em", "aria-hidden": true as const, focusable: false as const };

export const Chispa = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11 2.5l1.95 5.55L18.5 10l-5.55 1.95L11 17.5l-1.95-5.55L3.5 10l5.55-1.95z" />
    <path d="M18.5 14l.95 2.55L22 17.5l-2.55.95L18.5 21l-.95-2.55L15 17.5l2.55-.95z" />
  </svg>
);

export const Casa = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3.2 2.8 10.6a1 1 0 0 0 1.25 1.56L5 11.4V19a2 2 0 0 0 2 2h3.5v-5.5h3V21H17a2 2 0 0 0 2-2v-7.6l.95.76a1 1 0 0 0 1.25-1.56z" />
  </svg>
);

export const Micro = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
  </svg>
);

export const Enviar = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const Check = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const Flecha = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

export const Subida = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 17l6-6 4 4 6-7" />
    <path d="M15 8h5v5" />
  </svg>
);

export const Recargar = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" />
  </svg>
);

export const Telefono = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
);
