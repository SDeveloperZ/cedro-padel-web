import { hours, prices } from "./club";

export type Day = { key: string; date: Date; dow: number; dayNum: number; label: string; month: string };

const TZ = "America/Argentina/Buenos_Aires";
const WEEK = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** Fecha y minutos actuales en Argentina. */
export function nowAR() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const g = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  return { y: g("year"), m: g("month"), d: g("day"), minutes: g("hour") * 60 + g("minute") };
}

/** Hoy y los 6 días siguientes (las reservas se toman hasta 6 días antes). */
export function nextDays(): Day[] {
  const n = nowAR();
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(Date.UTC(n.y, n.m - 1, n.d + i, 12));
    const dow = date.getUTCDay();
    return {
      key: date.toISOString().slice(0, 10),
      date,
      dow,
      dayNum: date.getUTCDate(),
      month: MONTHS[date.getUTCMonth()],
      label: i === 0 ? "Hoy" : i === 1 ? "Mañana" : WEEK[dow],
    };
  });
}

export const fmtTime = (min: number) => {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 100;
}

/** Ocupación ilustrativa por bloque de 30 minutos: más llena en el horario pico (19 a 23 h). */
function blockTaken(dayKey: string, court: number, start: number) {
  const prime = start >= 19 * 60 && start < 23 * 60;
  return hash(`${dayKey}-${court}-${Math.floor(start / 60)}`) < (prime ? 68 : 30);
}

export function courtFree(dayKey: string, court: number, start: number, duration: number) {
  for (let t = start; t < start + duration; t += 30) if (blockTaken(dayKey, court, t)) return false;
  return true;
}

export type Slot = { start: number; free: number[] };

export function slotsFor(day: Day, duration: number, courtIds: number[], isToday: boolean): Slot[] {
  const { open, close } = hours[day.dow];
  const now = nowAR().minutes;
  const out: Slot[] = [];
  for (let s = open * 60; s + duration <= close * 60; s += 30) {
    if (isToday && s < now + 30) continue;
    out.push({ start: s, free: courtIds.filter((c) => courtFree(day.key, c, s, duration)) });
  }
  return out;
}

export const priceFor = (minutes: number) => prices.find((p) => p.minutes === minutes)!.price;
