import fs from "node:fs";
import path from "node:path";

type Props = {
  name: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  label?: string;
};

/** Foto del club. Si todavía no existe public/fotos/<name>.jpg, dibuja un placeholder con líneas de cancha. */
export function Photo({ name, alt, className = "", imgClassName = "", priority, label }: Props) {
  const file = path.join(process.cwd(), "public", "fotos", `${name}.jpg`);
  const exists = fs.existsSync(file);
  if (exists) {
    return (
      <div className={`grain overflow-hidden bg-coal ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`fotos/${name}.jpg`}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={`h-full w-full object-cover contrast-[1.08] saturate-[.85] ${imgClassName}`}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`grain relative overflow-hidden bg-coal ${className}`}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <g fill="none" stroke="#2a2a2a" strokeWidth="1.5">
          <path d="M40 290 L120 40 H280 L360 290 Z" />
          <path d="M80 165 H320" />
          <path d="M200 40 V290" />
          <path d="M96 115 H304" />
          <path d="M66 215 H334" />
        </g>
        <path d="M60 150 L340 150" stroke="#d4ff3a" strokeOpacity=".5" strokeDasharray="2 6" />
        <circle cx="262" cy="96" r="7" fill="#d4ff3a" />
      </svg>
      {label && (
        <span className="absolute bottom-3 left-3 text-[11px] font-semibold text-mute">{label}</span>
      )}
    </div>
  );
}
