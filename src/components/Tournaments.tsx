import { MaskLines, Reveal } from "./Reveal";
import { Arrow } from "./Button";
import { waLink } from "@/lib/club";

const events = [
  { day: "19", month: "dic", name: "Americano de fin de año", cat: "Mixto · todas las categorías", format: "Parejas rotativas · noche", status: "Inscripción abierta", hot: true },
  { day: "10", month: "ene", name: "Torneo Suma 13", cat: "Masculino y femenino", format: "Zonas + llave", status: "Inscripción abierta", hot: true },
  { day: "24", month: "ene", name: "Relámpago nocturno", cat: "6ta y 7ma", format: "Un día · de 19 a 00 h", status: "Cupos limitados", hot: false },
  { day: "07", month: "feb", name: "Liga de verano", cat: "Por niveles", format: "6 fechas · sábados", status: "Próximamente", hot: false },
  { day: "14", month: "feb", name: "Encuentro de la escuelita", cat: "Chicos y principiantes", format: "Mañana de juego + parrilla", status: "Próximamente", hot: false },
];

export function Tournaments() {
  return (
    <section id="torneos" aria-labelledby="torneos-title" className="relative border-t border-line bg-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[13px] font-semibold text-lime">Torneos y eventos</p>
            <MaskLines className="display mt-4 text-[clamp(3.75rem,10vw,9.5rem)]" lines={["Se viene", "partido"]} />
          </div>
          <Reveal className="max-w-[36ch] lg:pb-3">
            <p className="text-[16px] leading-relaxed text-chalk/75">
              Americanos, torneos por suma, relámpagos nocturnos y la liga de verano. Anotate con tu pareja o
              te armamos una.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t-2 border-chalk">
          <div className="hidden grid-cols-12 gap-4 border-b border-line py-3 text-[12px] font-semibold text-mute md:grid">
            <span className="col-span-2">Fecha</span>
            <span className="col-span-4">Evento</span>
            <span className="col-span-3">Formato</span>
            <span className="col-span-3 text-right">Estado</span>
          </div>
          <ul>
            {events.map((e, i) => (
              <Reveal key={e.name} delay={i * 0.05} y={16}>
                <li>
                  <a
                    href={waLink(`Hola! Quiero anotarme en: ${e.name} (${e.day} ${e.month})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative grid grid-cols-12 items-center gap-x-4 gap-y-1 overflow-hidden border-b border-line py-5 md:py-6"
                  >
                    <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-lime transition-transform duration-500 ease-snap group-hover:scale-y-100" />
                    <span className="relative col-span-3 flex items-baseline gap-1.5 md:col-span-2 group-hover:text-ink">
                      <span className="display text-[clamp(2.75rem,5vw,4.5rem)] leading-none tabular-nums">{e.day}</span>
                      <span className="text-[14px] font-bold">{e.month}</span>
                    </span>
                    <span className="relative col-span-9 md:col-span-4 group-hover:text-ink">
                      <span className="block text-[19px] font-bold leading-tight sm:text-[22px]">{e.name}</span>
                      <span className="mt-1 block text-[13px] text-chalk/65 group-hover:text-ink/70">{e.cat}</span>
                    </span>
                    <span className="relative col-span-9 col-start-4 text-[14px] text-chalk/75 md:col-span-3 md:col-start-auto group-hover:text-ink">{e.format}</span>
                    <span className="relative col-span-9 col-start-4 flex items-center gap-3 md:col-span-3 md:col-start-auto md:justify-end group-hover:text-ink">
                      <span className={`inline-flex items-center gap-2 text-[13px] font-bold ${e.hot ? "text-lime group-hover:text-ink" : "text-chalk/70 group-hover:text-ink"}`}>
                        {e.hot && <span className="h-2 w-2 animate-pulse rounded-full bg-lime group-hover:bg-ink" />}
                        {e.status}
                      </span>
                      <Arrow className="hidden -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block" />
                    </span>
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[12px] text-mute">Calendario de ejemplo: el club carga acá sus fechas reales.</p>
      </div>
    </section>
  );
}
