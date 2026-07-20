// Essel Watches — brend logotipi.
// Logo  = gorizontal wordmark (header/footer).
// LogoMark = katta doiraviy emblema (About sahifasi uchun).

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display leading-none tracking-[0.22em] text-text ${className}`}
    >
      ESSEL
      <span className="ml-2 text-[0.5em] tracking-[0.35em] text-gold">
        WATCHES
      </span>
    </span>
  );
}

// Doiraviy "soat sifer" emblemasi — markazda ES monogrammasi, ostida WATCHES.
export function LogoMark({ size = 280 }: { size?: number }) {
  const ticks = Array.from({ length: 12 });
  const round = (n: number) => Math.round(n * 1000) / 1000;
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label="Essel Watches"
    >
      <defs>
        <radialGradient id="tz-dial" cx="42%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#0E241C" />
          <stop offset="100%" stopColor="#05100c" />
        </radialGradient>
        <linearGradient id="tz-bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C8A74E" />
          <stop offset="45%" stopColor="#8a6f2e" />
          <stop offset="55%" stopColor="#C8A74E" />
          <stop offset="100%" stopColor="#6f5824" />
        </linearGradient>
      </defs>

      {/* bezel + dial */}
      <circle cx="100" cy="100" r="94" fill="url(#tz-bezel)" />
      <circle cx="100" cy="100" r="84" fill="#05100c" />
      <circle cx="100" cy="100" r="80" fill="url(#tz-dial)" />

      {/* markerlar */}
      {ticks.map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const r1 = 72;
        const r2 = i % 3 === 0 ? 62 : 66;
        return (
          <line
            key={i}
            x1={round(100 + r1 * Math.sin(a))}
            y1={round(100 - r1 * Math.cos(a))}
            x2={round(100 + r2 * Math.sin(a))}
            y2={round(100 - r2 * Math.cos(a))}
            stroke="#C8A74E"
            strokeWidth={i % 3 === 0 ? 3 : 1.5}
            strokeLinecap="round"
            opacity="0.9"
          />
        );
      })}

      {/* markaziy "ES" monogrammasi */}
      <text
        x="100"
        y="102"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#C8A74E"
        style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "48px", letterSpacing: "2px" }}
      >
        ES
      </text>

      {/* WATCHES yozuvi */}
      <text
        x="100"
        y="140"
        textAnchor="middle"
        fill="#F8F7F4"
        style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "11px", letterSpacing: "5px" }}
      >
        WATCHES
      </text>

      {/* yorug'lik aksi */}
      <ellipse cx="78" cy="70" rx="32" ry="18" fill="#ffffff" opacity="0.05" />
    </svg>
  );
}
