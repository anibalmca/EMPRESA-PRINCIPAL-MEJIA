interface BrandEmblemProps {
  className?: string;
}

/**
 * Emblema técnico SVG provisional para MCOA SAC.
 * Para reemplazar con el logotipo oficial en el futuro, sustituye el contenido
 * de este componente por una etiqueta <img src="..." alt="Logotipo oficial MCOA SAC" />.
 */
export function BrandEmblem({ className = '' }: BrandEmblemProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-xl border border-slate-700/70 bg-[#08101E]/90 p-6 backdrop-blur-md ${className}`}
      aria-label="Espacio reservado para el logotipo oficial de MCOA SAC"
    >
      {/* Esquinas técnicas de precisión */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-cyan-400/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-cyan-400/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-amber-400/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-amber-400/60"
      />

      <svg
        viewBox="0 0 180 120"
        className="h-24 w-36 sm:h-28 sm:w-44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="mcoa-emblem-title"
      >
        <title id="mcoa-emblem-title">Emblema Técnico MCOA SAC</title>
        {/* Marco hexagonal industrial */}
        <polygon
          points="90,8 164,34 164,86 90,112 16,86 16,34"
          stroke="#22D3EE"
          strokeWidth="1.5"
          strokeOpacity="0.55"
          fill="#0B1528"
        />
        <polygon
          points="90,15 157,38 157,82 90,105 23,82 23,38"
          stroke="#F59E0B"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeDasharray="4 3"
        />

        {/* Trazos de circuito y rayo eléctrico estilizado */}
        <path
          d="M42 48 H64 M42 72 H60"
          stroke="#22D3EE"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <circle cx="40" cy="48" r="2.5" fill="#22D3EE" />
        <circle cx="40" cy="72" r="2.5" fill="#22D3EE" />

        <path
          d="M116 48 H138 M120 72 H138"
          stroke="#22D3EE"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <circle cx="140" cy="48" r="2.5" fill="#22D3EE" />
        <circle cx="140" cy="72" r="2.5" fill="#22D3EE" />

        {/* Símbolo central de energía / trifásico */}
        <path
          d="M93 26 L81 56 H92 L86 82 L103 49 H91 L93 26 Z"
          fill="#F59E0B"
        />

        {/* Monograma técnico inferior */}
        <text
          x="90"
          y="97"
          textAnchor="middle"
          fill="#F8FAFC"
          fontFamily="Outfit, sans-serif"
          fontSize="13"
          fontWeight="700"
          letterSpacing="2.4"
        >
          MCOA SAC
        </text>
      </svg>

      <div className="mt-3 text-center">
        <p className="font-display text-xs font-semibold tracking-widest text-slate-300 uppercase">
          MCOA SAC
        </p>
        <p className="mt-0.5 text-[11px] text-slate-400">
          Emblema Técnico · Electricidad Industrial
        </p>
      </div>
    </div>
  );
}
