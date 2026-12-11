import { Photo } from "./Photo";
import { HeroTitle } from "./HeroTitle";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { club } from "@/lib/club";

const stats = [
  { big: "3", small: "canchas cubiertas e iluminadas" },
  { big: "00 h", small: "cerramos de lunes a viernes" },
  { big: club.googleRating, small: `en Google · ${club.googleReviews} reseñas` },
];

export function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pt-[72px]">
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[46%]">
        <Photo
          name="hero"
          priority
          alt="Jugadora saltando a rematar sobre la red en una cancha iluminada de noche"
          className="h-full w-full"
          imgClassName="object-[50%_22%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,.5)_0%,rgba(10,10,10,.05)_30%,rgba(10,10,10,.8)_70%,#0a0a0a_100%)] lg:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0)_35%),linear-gradient(180deg,rgba(10,10,10,0)_60%,#0a0a0a_100%)]" />
      </div>
      <svg className="absolute inset-0 -z-10 h-full w-full opacity-30" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
        <path d="M0 64 H100" stroke="#f2f2ec" strokeWidth=".12" vectorEffect="non-scaling-stroke" />
        <path d="M54 0 V100" stroke="#f2f2ec" strokeWidth=".12" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="absolute right-4 top-[96px] hidden text-right sm:right-8 sm:block lg:right-12 text-[12px] font-semibold leading-5 text-chalk/70">
        <p>Tomás Godoy Cruz 1476</p>
        <p>Banfield · Lomas de Zamora</p>
        <p className="text-lime">34°44′ S · 58°24′ O</p>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pb-10 sm:px-8 lg:px-12 lg:pb-14">
        <HeroTitle />
        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.9} className="lg:col-span-5">
            <p className="max-w-[34ch] text-[17px] leading-relaxed text-chalk/85 sm:text-[19px]">
              Pádel cubierto en Banfield hasta la medianoche. Tres canchas, precio de barrio y un club
              que te conoce por el nombre.
            </p>
            <div className="mt-7 flex flex-col gap-3 xs:flex-row">
              <Button href="#reservas" className="xs:min-w-[240px]">Reservá tu cancha</Button>
              <Button href="#instalaciones" variant="outline" className="xs:min-w-[200px]">Conocé el club</Button>
            </div>
          </Reveal>
          <Reveal delay={1.1} className="lg:col-span-6 lg:col-start-7">
            <dl className="grid grid-cols-3 border-t border-chalk/25">
              {stats.map((s) => (
                <div key={s.small} className="border-r border-chalk/25 pr-3 pt-4 last:border-r-0 [&:not(:first-child)]:pl-3 sm:[&:not(:first-child)]:pl-6">
                  <dt className="display text-[clamp(2.5rem,7vw,5rem)] leading-none text-lime">{s.big}</dt>
                  <dd className="mt-2 text-[12px] font-semibold leading-snug text-chalk/75 sm:text-[13px]">{s.small}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
