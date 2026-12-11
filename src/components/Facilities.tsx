import { HScroll } from "./HScroll";
import { Photo } from "./Photo";
import { courts, services } from "@/lib/club";

const courtPhotos = ["cesped", "noche", "cancha-azul"];

export function Facilities() {
  return (
    <section id="instalaciones" aria-labelledby="inst-title" className="bg-ink">
      <HScroll>
        {/* intro */}
        <div className="flex shrink-0 flex-col justify-between px-4 pb-16 pt-24 sm:px-8 lg:w-[46vw] lg:px-12 lg:pb-20 lg:pt-28">
          <p className="text-[13px] font-semibold text-lime">Instalaciones</p>
          <div>
            <h2 id="inst-title" className="display text-[clamp(4rem,10vw,10rem)]">
              Tres canchas.
              <br />
              <span className="text-transparent [-webkit-text-stroke:2px_#f2f2ec]">Cero</span> excusas.
            </h2>
            <p className="mt-8 max-w-[40ch] text-[17px] leading-relaxed text-chalk/80">
              Todas techadas e iluminadas: si llueve, se juega igual. Dos de césped sintético con muro y
              una de cemento para los que le pegan fuerte.
            </p>
          </div>
          <p className="mt-10 hidden items-center gap-3 text-[13px] font-semibold text-mute lg:flex">
            Seguí bajando
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" /></svg>
          </p>
        </div>

        {courts.map((c, i) => (
          <article
            key={c.id}
            className="relative shrink-0 border-t border-line px-4 py-14 sm:px-8 lg:h-full lg:w-[66vw] lg:border-l lg:border-t-0 lg:p-0 xl:w-[58vw]"
          >
            <Photo
              name={courtPhotos[i]}
              alt={`${c.name}, ${c.surface.toLowerCase()}`}
              className="aspect-[4/3] w-full lg:absolute lg:bottom-[30%] lg:right-12 lg:top-[14%] lg:aspect-auto lg:w-[64%]"
            />
            <p
              aria-hidden
              className="display pointer-events-none absolute left-2 top-6 text-[clamp(8rem,30vw,13rem)] leading-[0.75] text-lime mix-blend-difference sm:left-6 lg:left-10 lg:top-[10%] lg:text-[clamp(14rem,24vw,26rem)]"
            >
              0{c.id}
            </p>
            <div className="mt-6 lg:absolute lg:bottom-[9%] lg:left-12 lg:right-12 lg:mt-0 lg:flex lg:items-end lg:justify-between lg:gap-10">
              <div>
                <p className="inline-block bg-chalk px-2.5 py-1 text-[12px] font-bold text-ink">{c.surface}</p>
                <h3 className="display mt-4 text-[clamp(2.75rem,5vw,4.75rem)]">{c.name}</h3>
                <p className="mt-3 max-w-[42ch] text-[16px] leading-relaxed text-chalk/75">{c.detail}</p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-semibold text-mute lg:mt-0 lg:shrink-0 lg:pb-1">
                <li>Techada</li>
                <li>Iluminada</li>
                <li>Paletas en alquiler</li>
              </ul>
            </div>
          </article>
        ))}

        {/* servicios */}
        <div className="flex shrink-0 flex-col justify-center border-t border-line bg-lime px-4 py-16 text-ink sm:px-8 lg:h-full lg:w-[44vw] lg:border-t-0 lg:px-12">
          <p className="text-[13px] font-bold">Además</p>
          <ul className="mt-4">
            {services.map((s) => (
              <li key={s} className="display border-b border-ink/20 py-1.5 text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.95]">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </HScroll>
    </section>
  );
}
