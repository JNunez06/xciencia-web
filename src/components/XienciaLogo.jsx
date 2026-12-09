import { useId } from 'react';

/**
 * Emblema "X" de XIENCIA (reconstrucción vectorial del manual de marca).
 * Sustituir por el SVG oficial cuando esté disponible.
 */
export function XienciaMark({ size = 40, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const h = Math.round(size * 0.8);
  return (
    <svg
      className={className}
      width={size}
      height={h}
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`xa-${uid}`} x1="0" y1="0" x2="100" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2A1A7A" />
          <stop offset="0.55" stopColor="#5B32E0" />
          <stop offset="1" stopColor="#6A3DF5" />
        </linearGradient>
        <linearGradient id={`xb-${uid}`} x1="100" y1="0" x2="0" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7C55FF" />
          <stop offset="1" stopColor="#9B7BFF" />
        </linearGradient>
      </defs>
      {/* Trazo "\" */}
      <polygon points="0,0 28,0 100,80 72,80" fill={`url(#xa-${uid})`} />
      {/* Trazo "/" */}
      <polygon points="72,0 100,0 28,80 0,80" fill={`url(#xb-${uid})`} fillOpacity="0.92" />
      {/* Cruce con brillo */}
      <polygon points="50,24.4 62.6,38.4 50,52.4 37.4,38.4" fill="#B9A3FF" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Logotipo completo: emblema + "XIENCIA" + "EDITORIAL CIENTÍFICA".
 * variant: "default" (fondos claros) | "negative" (fondos oscuros)
 */
export default function XienciaLogo({ size = 'medium', variant = 'default', className = '' }) {
  const scale = { small: 0.8, medium: 1, large: 1.4 }[size] ?? 1;
  return (
    <span
      className={`x-logo x-logo--${variant} ${className}`}
      style={{ '--logo-scale': scale }}
      aria-label="XIENCIA Editorial Científica"
      role="img"
    >
      <XienciaMark size={Math.round(38 * scale)} />
      <span className="x-logo__text">
        <span className="x-logo__name">XIENCIA</span>
        <span className="x-logo__tag">EDITORIAL CIENTÍFICA</span>
      </span>
    </span>
  );
}
