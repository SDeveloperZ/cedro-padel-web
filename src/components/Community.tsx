import { Photo } from "./Photo";
import { Curtain, MaskLines, Reveal } from "./Reveal";
import { Button } from "./Button";
import { club, waLink } from "@/lib/club";

const quotes = [
  { text: "El ambiente y las personas que lo frecuentan se siente como si fuera una familia.", who: "Matías F." },
  { text: "Los dueños tienen siempre buen trato con las personas que van a jugar.", who: "Reseña en Google" },
  { text: "Atendida por sus dueños (excelentes personas).", who: "Reseña en Google" },
];

export function Community() {
  return (
    <section aria-labelledby="comu-title" className="relative overflow-hidden border-t border-line bg-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p className="text-[13px] font-semibold text-lime">Comunidad</p>
        <div className="mt-4 grid gap-10 lg:grid-cols-12">
          <MaskLines
            className="display text-[clamp(3.75rem,10vw,9.5rem)] lg:col-span-7"
            lines={["Más que", "un club,", <span key="b" className="text-transparent [-webkit-text-stroke:2px_#d4ff3a]">el barrio</span>]}
          />
          <Reveal className="flex items-end gap-6 lg:col-span-5 lg:justify-end">
            <div>
              <p className="display text-[clamp(6rem,14vw,12rem)] leading-[0.8] text-lime">{club.googleRating}</p>
              <p className="mt-2 text-[14px] font-semibold text-chalk/75">
                Puntaje en Google
                <br />
                sobre {club.googleReviews} reseñas
              </p>
            </div>
          </Reveal>
        </div>

        {/* collage */}
        <div className="mt-16 grid grid-cols-12 gap-3 sm:gap-4">
          <Curtain className="col-span-12 aspect-[16/10] sm:col-span-7 sm:row-span-2 sm:aspect-auto">
            <Photo name="detalle" alt="Pelota de pádel picando sobre una paleta junto a la red" className="h-full w-full grayscale" imgClassName="object-[50%_60%]" />
          </Curtain>
          <Reveal className="col-span-12 sm:col-span-5">
            <figure className="flex h-full flex-col justify-between bg-lime p-6 text-ink sm:p-8">
              <blockquote className="display text-[clamp(2rem,3.6vw,3.25rem)] leading-[0.92]">
                “{quotes[0].text}”
              </blockquote>
              <figcaption className="mt-6 text-[13px] font-bold">{quotes[0].who} · Reseña en Google</figcaption>
            </figure>
          </Reveal>
          <Reveal className="col-span-6 sm:col-span-2">
            <a href={`https://www.instagram.com/${club.instagram}/`} target="_blank" rel="noopener noreferrer" className="group flex aspect-square h-full flex-col justify-between bg-chalk p-4 text-ink sm:aspect-auto">
              <span className="text-[12px] font-bold">Instagram</span>
              <span className="display text-[clamp(2.5rem,5vw,4rem)] leading-[0.85] transition-colors group-hover:text-[#5a7a00]">+6 mil</span>
            </a>
          </Reveal>
          <Reveal className="col-span-6 sm:col-span-3">
            <figure className="flex h-full flex-col justify-between border border-line p-5">
              <blockquote className="text-[16px] font-semibold leading-snug">“{quotes[1].text}”</blockquote>
              <figcaption className="mt-4 text-[12px] text-mute">{quotes[1].who}</figcaption>
            </figure>
          </Reveal>
        </div>

        {/* instagram + tienda */}
        <div className="mt-16 grid gap-10 border-t border-line pt-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-[13px] font-semibold text-mute">En Instagram</p>
            <a
              href={`https://www.instagram.com/${club.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="display mt-2 block text-[clamp(2.75rem,6.5vw,6rem)] leading-none transition-colors hover:text-lime"
            >
              @{club.instagram}
            </a>
            <p className="mt-4 max-w-[40ch] text-[16px] text-chalk/75">
              Más de {club.instagramFollowers} jugadores siguen los entrenamientos, los partidos de la semana y lo
              nuevo que llega a la tienda.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative overflow-hidden border border-lime p-6 sm:p-8">
              <p className="text-[13px] font-bold text-lime">Tienda del club</p>
              <p className="display mt-2 text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.9]">Paletas nuevas y usadas</p>
              <p className="mt-3 text-[15px] text-chalk/75">VS, Nox, Babolat y más. Zapatillas, bolsos, pelotas y accesorios. Probalas en la cancha antes de llevarlas.</p>
              <div className="mt-6 flex flex-wrap gap-2 text-[13px] font-bold">
                <span className="bg-lime px-3 py-1.5 text-ink">10% off en efectivo</span>
                <span className="border border-chalk/40 px-3 py-1.5">Hasta 12 cuotas</span>
              </div>
              <Button href={waLink("Hola! Quería consultar por paletas")} target="_blank" rel="noopener noreferrer" variant="outline" className="mt-6 w-full sm:w-auto sm:min-w-[240px]">
                Consultar stock
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
