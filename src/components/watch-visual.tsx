// Luxury soat SVG illustratsiyasi — tashqi rasm o'rniga.
// Har mahsulotning o'z dial/accent rangi bilan chiroyli ko'rinadi.

type Props = {
  dial?: string;
  accent?: string;
  size?: number;
  className?: string;
  uid?: string; // gradient id'lari noyob bo'lishi uchun (dublikat id bo'lmasin)
};

export default function WatchVisual({
  dial = "#0E241C",
  accent = "#C8A74E",
  size = 260,
  className,
  uid = "w",
}: Props) {
  const dialId = `dial-${uid}`;
  const bezelId = `bezel-${uid}`;
  // soat markerlari (12 ta)
  const markers = Array.from({ length: 12 });
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Luxury watch"
    >
      <defs>
        <radialGradient id={dialId} cx="42%" cy="35%" r="75%">
          <stop offset="0%" stopColor={dial} stopOpacity="1" />
          <stop offset="100%" stopColor="#05100c" stopOpacity="1" />
        </radialGradient>
        <linearGradient id={bezelId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="45%" stopColor="#8a6f2e" />
          <stop offset="55%" stopColor={accent} />
          <stop offset="100%" stopColor="#6f5824" />
        </linearGradient>
      </defs>

      {/* tashqi gold bezel */}
      <circle cx="100" cy="100" r="92" fill={`url(#${bezelId})`} />
      <circle cx="100" cy="100" r="82" fill="#05100c" />
      {/* dial */}
      <circle cx="100" cy="100" r="78" fill={`url(#${dialId})`} />

      {/* soat markerlari */}
      {markers.map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const r1 = 70;
        const r2 = i % 3 === 0 ? 60 : 64;
        // yaxlitlaymiz — aks holda server/klient kasr sonlari farq qilib
        // hydration mismatch beradi
        const round = (n: number) => Math.round(n * 1000) / 1000;
        const x1 = round(100 + r1 * Math.sin(angle));
        const y1 = round(100 - r1 * Math.cos(angle));
        const x2 = round(100 + r2 * Math.sin(angle));
        const y2 = round(100 - r2 * Math.cos(angle));
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={accent}
            strokeWidth={i % 3 === 0 ? 3 : 1.5}
            strokeLinecap="round"
            opacity="0.9"
          />
        );
      })}

      {/* strelkalar (statik, elegant burchak) */}
      <line x1="100" y1="100" x2="100" y2="52" stroke={accent} strokeWidth="4" strokeLinecap="round" />
      <line x1="100" y1="100" x2="138" y2="118" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="100" x2="82" y2="128" stroke="#e9e6dd" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <circle cx="100" cy="100" r="4" fill={accent} />

      {/* nozik yorug'lik aksi */}
      <ellipse cx="78" cy="70" rx="34" ry="20" fill="#ffffff" opacity="0.06" />
    </svg>
  );
}
