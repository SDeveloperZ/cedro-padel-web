import { Photo } from "./Photo";
import { MaskLines, Reveal, Curtain } from "./Reveal";
import { Button } from "./Button";
import { club, waLink } from "@/lib/club";

const levels = [
  { name: "Iniciación", desc: "Reglas, empuñadura, posición en cancha y los primeros golpes de fondo.", w: "w-[72%] lg:w-[40%]" },
  { name: "Intermedio", desc: "Salida de pared, volea, bandeja y juego en pareja.", w: "w-[82%] lg:w-[60%]" },
  { name: "Avanzado", desc: "Víbora, remate por 3 y por 4, transiciones y lectura táctica.", w: "w-[91%] lg:w-[80%]" },
  { name: "Competición", desc: "Preparación para torneos: intensidad, estrategia y cabeza fría.", w: "w-full" },
];

const formats = [
  { name: "Individual", detail: "Uno a uno con el profe. Corregís lo que querés, a tu ritmo.", when: "Lunes a sábado" },
  { name: "Grupal", detail: "Grupos chicos armados por nivel. Más pelotas, más partido.", when: "Lunes a sábado" },
  { name: "Escuelita", detail: "Para chicos y grandes que arrancan. Todas las edades.", when: "Sábados de 12 a 13 h" },
];

export function Classes() {
  return (
    <section id="clases" aria-labelledby="clases-title" className="relative overflow-hidden border-t border-line bg-coal">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold text-lime">Clases y entrenamiento</p>
            <MaskLines
              className="display mt-4 text-[clamp(3.75rem,10.5vw,10rem)]"
              lines={["Entrená", "para", <span key="g" className="text-lime">ganar</span>]}
            />
          </div>
          <div className="relative lg:col-span-5">
            <Curtain className="aspect-[4/5] w-full lg:-mt-4">
              <Photo name="jugadora" alt="Jugadora llegando a una pelota baja en plena carrera" className="h-full w-full" imgClassName="object-[48%_50%]" />
            </Curtain>
            <div className="absolute -bottom-6 left-0 bg-lime px-5 py-4 text-ink lg:-left-16">
              <p className="text-[12px] font-bold">Profe del club</p>
              <p className="display text-[34px] leading-none">{club.coach}</p>
            </div>
          </div>
        </div>

        {/* escalera de niveles */}
        <div className="mt-24 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="text-[24px] font-bold leading-tight">Un camino claro, del primer golpe al primer torneo.</h3>
            <p className="mt-4 max-w-[38ch] text-[16px] leading-relaxed text-chalk/75">
              Te evaluamos en la primera clase y te ubicamos en el nivel justo. Cada escalón tiene objetivos
              concretos para que veas cómo mejorás.
            </p>
          </Reveal>
          <ol className="space-y-3 lg:col-span-8">
            {levels.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.08} y={20}>
                <li className="group">
                  <div className={`${l.w} flex min-h-[72px] items-center justify-between gap-4 border-l-4 border-lime bg-ink px-5 py-3 transition-colors duration-300 group-hover:bg-lime group-hover:text-ink`}>
                    <span className="display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-none">{l.name}</span>
                    <span className="display shrink-0 text-[20px] text-mute group-hover:text-ink/60">Nivel {i + 1}</span>
                  </div>
                  <p className="mt-2 pl-5 text-[14px] text-chalk/70">{l.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* formatos */}
        <div className="mt-24 border-t border-line">
          {formats.map((f) => (
            <Reveal key={f.name} y={16}>
              <div className="group grid grid-cols-12 items-baseline gap-4 border-b border-line py-6 transition-colors hover:bg-ink">
                <p className="display col-span-12 text-[clamp(2.75rem,6vw,5.5rem)] leading-none transition-colors group-hover:text-lime sm:col-span-5">{f.name}</p>
                <p className="col-span-12 max-w-[40ch] text-[16px] text-chalk/75 sm:col-span-4">{f.detail}</p>
                <p className="col-span-12 text-[14px] font-bold text-lime sm:col-span-3 sm:text-right">{f.when}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={waLink("Hola! Quiero info de clases de pádel en El Cedro")} target="_blank" rel="noopener noreferrer" className="sm:min-w-[280px]">
            Consultar clases
          </Button>
          <Button href={`https://www.instagram.com/${club.coachIg}/`} target="_blank" rel="noopener noreferrer" variant="outline" className="sm:min-w-[240px]">
            Ver al profe en Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}
