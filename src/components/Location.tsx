import { MaskLines, Reveal } from "./Reveal";
import { Button } from "./Button";
import { club, schedule, waLink } from "@/lib/club";

function Map() {
  return (
    <svg viewBox="0 0 600 520" className="h-full w-full" role="img" aria-label="Mapa: El Cedro en Tomás Godoy Cruz 1476, Banfield">
      <rect width="600" height="520" fill="#161616" />
      <g stroke="#2a2a2a" strokeWidth="14" fill="none">
        <path d="M-20 120 L640 80" />
        <path d="M-20 260 L640 236" />
        <path d="M-20 400 L640 384" />
        <path d="M90 -20 L120 540" />
        <path d="M260 -20 L282 540" />
        <path d="M430 -20 L448 540" />
      </g>
      <g stroke="#3a3a3a" strokeWidth="5" fill="none">
        <path d="M-20 190 L640 158" />
        <path d="M-20 330 L640 310" />
        <path d="M175 -20 L200 540" />
        <path d="M345 -20 L366 540" />
        <path d="M515 -20 L530 540" />
      </g>
      <path d="M-20 260 L640 236" stroke="#d4ff3a" strokeWidth="3" strokeDasharray="10 8" fill="none" />
      <text x="24" y="252" fill="#8e8e87" fontSize="13" fontFamily="var(--font-archivo)" fontWeight="600" transform="rotate(-2 24 252)">Tomás Godoy Cruz</text>
      <text x="300" y="80" fill="#8e8e87" fontSize="12" fontFamily="var(--font-archivo)" transform="rotate(86 300 80)">Banfield</text>
      <g transform="translate(312 246)">
        <circle r="44" fill="#d4ff3a" opacity=".12">
          <animate attributeName="r" values="16;54;16" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values=".35;0;.35" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle r="14" fill="#d4ff3a" />
        <circle r="5" fill="#0a0a0a" />
      </g>
      <g transform="translate(336 196)">
        <rect width="150" height="44" fill="#d4ff3a" />
        <text x="12" y="20" fill="#0a0a0a" fontSize="14" fontWeight="800" fontFamily="var(--font-archivo)">El Cedro</text>
        <text x="12" y="36" fill="#0a0a0a" fontSize="12" fontFamily="var(--font-archivo)">Godoy Cruz 1476</text>
      </g>
    </svg>
  );
}

export function Location() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="border-t border-line bg-coal">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p className="text-[13px] font-semibold text-lime">Ubicación y contacto</p>
        <div className="mt-4 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MaskLines
              className="display text-[clamp(3.5rem,8.5vw,8rem)]"
              lines={["Godoy Cruz", <span key="n" className="text-lime">1476</span>]}
            />
            <p className="mt-4 text-[17px] text-chalk/80">
              {club.city} · Estacionamiento gratis en el club y en la calle.
            </p>

            <dl className="mt-10 border-t border-line">
              {schedule.map((s) => (
                <div key={s.days} className="flex items-baseline justify-between border-b border-line py-4">
                  <dt className="text-[16px] font-semibold">{s.days}</dt>
                  <dd className="display text-[30px] leading-none tabular-nums">{s.time}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={waLink("Hola El Cedro!")} target="_blank" rel="noopener noreferrer" className="sm:min-w-[260px]">
                WhatsApp {club.phoneDisplay.replace("+54 9 ", "")}
              </Button>
              <Button href={club.mapsUrl} target="_blank" rel="noopener noreferrer" variant="outline" className="sm:min-w-[200px]">
                Cómo llegar
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[14px] font-semibold">
              <li><a className="underline decoration-lime decoration-2 underline-offset-4 hover:text-lime" href={`https://www.instagram.com/${club.instagram}/`} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a className="underline decoration-lime decoration-2 underline-offset-4 hover:text-lime" href={club.atcUrl} target="_blank" rel="noopener noreferrer">ATC Sports</a></li>
              <li><span className="text-mute">Tel. {club.phoneDisplay}</span></li>
            </ul>
          </div>
          <Reveal className="lg:col-span-6">
            <a href={club.mapsUrl} target="_blank" rel="noopener noreferrer" className="group block aspect-[6/5] overflow-hidden border border-line">
              <div className="h-full w-full transition-transform duration-700 ease-snap group-hover:scale-[1.04]">
                <Map />
              </div>
            </a>
            <p className="mt-3 text-[12px] text-mute">Tocá el mapa para abrirlo en Google Maps.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
