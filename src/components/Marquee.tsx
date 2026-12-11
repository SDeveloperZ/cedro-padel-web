const items = ["Pádel cubierto", "Banfield", "Hasta las 00 h", "60 min $38.000", "Clases todos los niveles", "Torneos", "Escuelita los sábados"];

export function Marquee({ tone = "lime" }: { tone?: "lime" | "dark" }) {
  const row = [...items, ...items];
  return (
    <div
      aria-hidden
      className={`relative z-10 -my-px overflow-hidden border-y py-3 ${
        tone === "lime" ? "-rotate-[1.5deg] scale-[1.03] border-lime bg-lime text-ink" : "border-line bg-ink text-chalk"
      }`}
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="display flex items-center whitespace-nowrap text-[clamp(1.75rem,4vw,3rem)] leading-none">
                <span className="px-6">{t}</span>
                <span className={`inline-block h-3 w-3 rounded-full ${tone === "lime" ? "bg-ink" : "bg-lime"}`} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
