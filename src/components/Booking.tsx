"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { club, courts, prices, formatARS, waLink } from "@/lib/club";
import { nextDays, slotsFor, fmtTime, priceFor, type Day } from "@/lib/booking";
import { Arrow } from "./Button";

type Status = "loading" | "ready" | "error";
const courtIds = courts.map((c) => c.id);
const ease = [0.2, 0.8, 0.2, 1] as const;

function StepTitle({ n, children, done }: { n: number; children: React.ReactNode; done?: boolean }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span
        className={`grid h-7 w-7 place-items-center text-[13px] font-bold transition-colors ${done ? "bg-lime text-ink" : "border border-line text-mute"}`}
      >
        {done ? "✓" : n}
      </span>
      <h3 className="text-[15px] font-bold">{children}</h3>
    </div>
  );
}

export function Booking() {
  const reduce = useReducedMotion();
  const [days, setDays] = useState<Day[]>([]);
  const [dayIdx, setDayIdx] = useState(0);
  const [duration, setDuration] = useState<number>(90);
  const [start, setStart] = useState<number | null>(null);
  const [court, setCourt] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);
  const [done, setDone] = useState(false);
  const [tries, setTries] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setDays(nextDays()), 0);
    return () => clearTimeout(t);
  }, []);

  // Simula la consulta de disponibilidad al cambiar día o duración.
  const query = (next: { day?: number; dur?: number }) => {
    if (next.day !== undefined) setDayIdx(next.day);
    if (next.dur !== undefined) setDuration(next.dur);
    setStatus("loading");
    setStart(null);
    setCourt(null);
    setDone(false);
    setTries((t) => t + 1);
  };

  useEffect(() => {
    if (!days.length) return;
    const t = setTimeout(() => setStatus(navigator.onLine === false ? "error" : "ready"), 450);
    return () => clearTimeout(t);
  }, [dayIdx, duration, days.length, tries]);

  const day = days[dayIdx];
  const slots = useMemo(
    () => (day ? slotsFor(day, duration, courtIds, dayIdx === 0) : []),
    [day, duration, dayIdx],
  );
  const slot = slots.find((s) => s.start === start);
  const price = priceFor(duration);
  const ready = day && start !== null && court !== null;

  const groups = [
    { label: "Mañana", from: 0, to: 12 * 60 },
    { label: "Tarde", from: 12 * 60, to: 18 * 60 },
    { label: "Noche", from: 18 * 60, to: 24 * 60 },
  ]
    .map((g) => ({ ...g, items: slots.filter((s) => s.start >= g.from && s.start < g.to) }))
    .filter((g) => g.items.length);

  const freeCount = slots.filter((s) => s.free.length).length;

  const message = ready
    ? `Hola El Cedro! Quiero reservar la Cancha ${court} el ${day.label === "Hoy" || day.label === "Mañana" ? day.label.toLowerCase() : day.label} ${day.dayNum} de ${day.month}, de ${fmtTime(start!)} a ${fmtTime(start! + duration)} (${duration} min, ${formatARS(price)}). A nombre de ${name.trim()}.`
    : "";

  const pick = (s: number, free: number[]) => {
    setStart(s);
    setCourt(free.includes(court ?? -1) ? court : free[0] ?? null);
    setDone(false);
  };

  return (
    <section id="reservas" aria-labelledby="res-title" className="relative border-t border-line bg-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="res-title" className="display text-[clamp(3.75rem,10vw,9.5rem)] lg:col-span-8">
            Reservá en
            <br />
            <span className="text-lime">30 segundos</span>
          </h2>
          <p className="max-w-[38ch] text-[16px] leading-relaxed text-chalk/75 lg:col-span-4 lg:pb-3">
            Elegí día, duración y horario. Te armamos el mensaje para confirmar por WhatsApp, o pagás
            online en ATC. Se reserva hasta 6 días antes.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-12 lg:col-span-7">
            {/* Día */}
            <div>
              <StepTitle n={1} done={!!day}>Día</StepTitle>
              <div role="radiogroup" aria-label="Día" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
                {days.length === 0
                  ? Array.from({ length: 7 }).map((_, i) => <div key={i} className="h-[92px] w-[76px] shrink-0 animate-pulse bg-coal" />)
                  : days.map((d, i) => {
                      const on = i === dayIdx;
                      return (
                        <button
                          key={d.key}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => query({ day: i })}
                          className={`flex h-[92px] w-[76px] shrink-0 flex-col items-center justify-center border transition-colors duration-200 ${
                            on ? "border-lime bg-lime text-ink" : "border-line hover:border-chalk/60"
                          }`}
                        >
                          <span className="text-[12px] font-bold">{d.label}</span>
                          <span className="display text-[40px] leading-none">{d.dayNum}</span>
                          <span className={`text-[11px] font-semibold ${on ? "text-ink/70" : "text-mute"}`}>{d.month}</span>
                        </button>
                      );
                    })}
              </div>
            </div>

            {/* Duración */}
            <div>
              <StepTitle n={2} done>Duración y precio por cancha</StepTitle>
              <div role="radiogroup" aria-label="Duración" className="grid grid-cols-3 border border-line">
                {prices.map((p) => {
                  const on = p.minutes === duration;
                  return (
                    <button
                      key={p.minutes}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => query({ dur: p.minutes })}
                      className={`relative flex min-h-[84px] flex-col items-start justify-center border-r border-line px-3 text-left transition-colors last:border-r-0 sm:px-5 ${
                        on ? "bg-chalk text-ink" : "hover:bg-coal"
                      }`}
                    >
                      <span className="display text-[30px] leading-none sm:text-[36px]">{p.minutes}′</span>
                      <span className={`mt-1 text-[13px] font-semibold sm:text-[14px] ${on ? "text-ink/75" : "text-chalk/70"}`}>{formatARS(p.price)}</span>
                      {p.minutes === 90 && (
                        <span className={`absolute right-2 top-2 hidden text-[10px] font-bold sm:block ${on ? "text-ink/60" : "text-lime"}`}>El más pedido</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Horario */}
            <div>
              <StepTitle n={3} done={start !== null}>Horario</StepTitle>
              <div aria-live="polite" className="min-h-[180px]">
                {status === "loading" && (
                  <div className="grid grid-cols-4 gap-2 sm:grid-cols-6" aria-label="Buscando horarios libres">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className="h-12 animate-pulse bg-coal" style={{ animationDelay: `${i * 40}ms` }} />
                    ))}
                    <p className="sr-only">Buscando horarios libres…</p>
                  </div>
                )}
                {status === "error" && (
                  <div className="border border-alert/60 p-5">
                    <p className="font-bold text-alert">No pudimos cargar los horarios.</p>
                    <p className="mt-1 text-[14px] text-chalk/75">Revisá tu conexión o escribinos directo por WhatsApp.</p>
                    <button type="button" onClick={() => query({})} className="mt-4 h-11 border border-chalk/60 px-4 text-[14px] font-bold hover:bg-chalk hover:text-ink">
                      Reintentar
                    </button>
                  </div>
                )}
                {status === "ready" && freeCount === 0 && (
                  <div className="border border-line p-5">
                    <p className="font-bold">No quedan turnos de {duration} min para este día.</p>
                    <p className="mt-1 text-[14px] text-chalk/75">Probá con otra duración u otro día, o pedí que te avisemos si se libera algo.</p>
                    <a href={waLink("Hola El Cedro! Avisame si se libera una cancha")} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-11 items-center border border-chalk/60 px-4 text-[14px] font-bold hover:bg-chalk hover:text-ink">
                      Avisame por WhatsApp
                    </a>
                  </div>
                )}
                {status === "ready" && freeCount > 0 && (
                  <div className="space-y-6">
                    {groups.map((g) => (
                      <div key={g.label}>
                        <p className="mb-2 text-[12px] font-semibold text-mute">{g.label}</p>
                        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                          {g.items.map((s) => {
                            const full = s.free.length === 0;
                            const on = s.start === start;
                            return (
                              <motion.button
                                key={s.start}
                                type="button"
                                disabled={full}
                                onClick={() => pick(s.start, s.free)}
                                aria-pressed={on}
                                aria-label={`${fmtTime(s.start)}${full ? ", ocupado" : `, ${s.free.length} cancha${s.free.length > 1 ? "s" : ""} libre${s.free.length > 1 ? "s" : ""}`}`}
                                initial={reduce ? false : { opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, ease }}
                                className={`relative h-12 border text-[15px] font-bold tabular-nums transition-colors ${
                                  on
                                    ? "border-lime bg-lime text-ink"
                                    : full
                                      ? "cursor-not-allowed border-line/60 text-chalk/30 line-through decoration-alert"
                                      : "border-line hover:border-lime hover:text-lime"
                                }`}
                              >
                                {fmtTime(s.start)}
                                {!full && s.free.length === 1 && !on && (
                                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-alert" aria-hidden />
                                )}
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                    <p className="flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-mute">
                      <span><span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-alert align-middle" />Última cancha libre</span>
                      <span><span className="mr-1.5 line-through decoration-alert">00:00</span>Ocupado</span>
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Cancha */}
            <div>
              <StepTitle n={4} done={court !== null}>Cancha</StepTitle>
              <div role="radiogroup" aria-label="Cancha" className="grid gap-2 sm:grid-cols-3">
                {courts.map((c) => {
                  const free = slot ? slot.free.includes(c.id) : false;
                  const on = court === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      disabled={!free}
                      onClick={() => setCourt(c.id)}
                      className={`flex items-center justify-between gap-3 border px-4 py-3 text-left transition-colors ${
                        on ? "border-lime bg-lime text-ink" : free ? "border-line hover:border-chalk/60" : "cursor-not-allowed border-line/50 text-chalk/35"
                      }`}
                    >
                      <span>
                        <span className="display block text-[28px] leading-none">{c.name}</span>
                        <span className={`text-[12px] font-semibold ${on ? "text-ink/70" : "text-mute"}`}>{c.surface}</span>
                      </span>
                      <span className={`text-[11px] font-bold ${on ? "" : free ? "text-lime" : "text-chalk/35"}`}>
                        {!slot ? "Elegí horario" : free ? "Libre" : "Ocupada"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Ticket */}
          <aside className="min-w-0 lg:col-span-5" aria-label="Resumen de la reserva">
            <div className="lg:sticky lg:top-24">
              <div className="relative bg-chalk text-ink">
                <div className="flex items-start justify-between p-6 pb-5">
                  <div>
                    <p className="text-[12px] font-bold text-ink/60">Tu reserva</p>
                    <p className="display mt-1 text-[44px] leading-none">
                      {day ? `${day.label} ${day.dayNum}` : "—"}
                    </p>
                    <p className="text-[14px] font-semibold text-ink/70">{day ? day.month : ""}</p>
                  </div>
                  <svg viewBox="0 0 32 32" className="h-10 w-10" aria-hidden>
                    <circle cx="16" cy="16" r="15" fill="#0a0a0a" />
                    <path d="M5 8c6 4 6 12 0 16M27 8c-6 4-6 12 0 16" fill="none" stroke="#d4ff3a" strokeWidth="2" />
                  </svg>
                </div>
                <dl className="grid grid-cols-2 border-y border-dashed border-ink/30 text-[14px]">
                  <div className="border-r border-dashed border-ink/30 p-6 py-4">
                    <dt className="text-[12px] font-bold text-ink/55">Horario</dt>
                    <dd className="display mt-1 text-[30px] leading-none tabular-nums">
                      {start !== null ? `${fmtTime(start)}–${fmtTime(start + duration)}` : "--:--"}
                    </dd>
                  </div>
                  <div className="p-6 py-4">
                    <dt className="text-[12px] font-bold text-ink/55">Cancha</dt>
                    <dd className="display mt-1 text-[30px] leading-none">{court ?? "—"}</dd>
                  </div>
                </dl>
                <div className="flex items-end justify-between p-6 py-5">
                  <div>
                    <p className="text-[12px] font-bold text-ink/55">Total · {duration} min</p>
                    <p className="display text-[56px] leading-none tabular-nums">{formatARS(price)}</p>
                  </div>
                  <p className="pb-1 text-right text-[13px] font-semibold text-ink/65">
                    {formatARS(Math.round(price / 4))}
                    <br />
                    por jugador
                  </p>
                </div>
                <div className="border-t border-ink/15 p-6 pt-5">
                  <label htmlFor="res-nombre" className="text-[12px] font-bold text-ink/60">
                    A nombre de
                  </label>
                  <input
                    id="res-nombre"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError(false);
                    }}
                    autoComplete="given-name"
                    placeholder="Tu nombre"
                    aria-invalid={nameError}
                    aria-describedby={nameError ? "res-nombre-error" : undefined}
                    className={`mt-1 block w-full border-0 border-b-2 bg-transparent py-2 text-[18px] font-semibold outline-none placeholder:text-ink/35 focus:border-ink ${nameError ? "border-alert" : "border-ink/25"}`}
                  />
                  {nameError && (
                    <p id="res-nombre-error" className="mt-2 text-[13px] font-semibold text-[#c2361a]">
                      Poné tu nombre así el club sabe a quién anotar.
                    </p>
                  )}
                  <a
                    href={ready ? waLink(message) : "#reservas"}
                    target={ready ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-disabled={!ready}
                    onClick={(e) => {
                      if (!ready) {
                        e.preventDefault();
                        return;
                      }
                      if (name.trim().length < 2) {
                        e.preventDefault();
                        setNameError(true);
                        document.getElementById("res-nombre")?.focus();
                        return;
                      }
                      setDone(true);
                    }}
                    className={`group mt-5 flex min-h-14 items-center justify-between px-5 text-[15px] font-bold transition-colors ${
                      ready ? "bg-ink text-lime hover:bg-[#25d366] hover:text-ink" : "cursor-not-allowed bg-ink/15 text-ink/45"
                    }`}
                  >
                    {ready ? "Confirmar por WhatsApp" : "Elegí un horario"}
                    <Arrow className="transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href={club.atcUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex min-h-12 items-center justify-between border border-ink/30 px-5 text-[14px] font-bold hover:border-ink"
                  >
                    Pagar online en ATC
                    <Arrow className="h-4 w-4" />
                  </a>
                </div>
                <AnimatePresence>
                  {done && (
                    <motion.div
                      role="status"
                      initial={{ clipPath: "inset(100% 0 0 0)" }}
                      animate={{ clipPath: "inset(0% 0 0 0)" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease }}
                      className="absolute inset-0 flex flex-col justify-between bg-lime p-6"
                    >
                      <div>
                        <p className="text-[12px] font-bold">Listo, {name.trim()}</p>
                        <p className="display mt-2 text-[clamp(3rem,6vw,4.5rem)] leading-[0.85]">Te esperamos en la {court}</p>
                        <p className="mt-4 max-w-[32ch] text-[15px] font-semibold">
                          Se abrió WhatsApp con tu pedido. El club te confirma el turno por ahí. Si no se abrió, escribí al {club.phoneDisplay}.
                        </p>
                      </div>
                      <button type="button" onClick={() => { setDone(false); setStart(null); setCourt(null); }} className="h-12 self-start border-2 border-ink px-5 text-[14px] font-bold hover:bg-ink hover:text-lime">
                        Hacer otra reserva
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* perforaciones del ticket */}
                <span aria-hidden className="absolute -left-3 top-[132px] h-6 w-6 rounded-full bg-ink" />
                <span aria-hidden className="absolute -right-3 top-[132px] h-6 w-6 rounded-full bg-ink" />
              </div>
              <p className="mt-3 text-[12px] text-mute">
                Disponibilidad ilustrativa en esta versión. El turno queda firme cuando el club lo confirma o al pagar en ATC.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Barra móvil */}
      <AnimatePresence>
        {start !== null && !done && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.4, ease }}
            className="sticky bottom-0 z-30 flex items-center justify-between gap-4 border-t border-line bg-ink/95 px-4 py-3 backdrop-blur-sm lg:hidden"
          >
            <div className="leading-tight">
              <p className="text-[12px] text-mute">{day?.label} {day?.dayNum} · {fmtTime(start)} · Cancha {court}</p>
              <p className="display text-[28px] text-lime">{formatARS(price)}</p>
            </div>
            <a href="#res-nombre" className="inline-flex h-12 items-center bg-lime px-5 text-[14px] font-bold text-ink">
              Confirmar
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
