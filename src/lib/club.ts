export const club = {
  name: "El Cedro",
  fullName: "El Cedro • Complejo Deportivo Paddle",
  address: "Tomás Godoy Cruz 1476",
  city: "Banfield, Lomas de Zamora",
  postal: "B1828",
  lat: -34.7348244,
  lng: -58.4156186,
  phoneDisplay: "+54 9 11 6011-6848",
  phoneIntl: "5491160116848",
  instagram: "elcedropadel",
  instagramFollowers: "6 mil",
  googleRating: "4,3",
  googleReviews: 243,
  atcUrl: "https://atcsports.io/venues/el-cedro-padel-banfield",
  mapsUrl:
    "https://www.google.com/maps/place/El+Cedro+%E2%80%A2+Complejo+Deportivo+Paddle/@-34.7348244,-58.4156186,17z",
  coach: "Valentín Storino",
  coachIg: "valen_storino",
} as const;

export const waLink = (text?: string) =>
  `https://wa.me/${club.phoneIntl}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type Court = {
  id: 3 | 4 | 5;
  name: string;
  surface: string;
  detail: string;
};

export const courts: Court[] = [
  { id: 4, name: "Cancha 4", surface: "Césped sintético", detail: "Césped sintético con muro. Techada e iluminada: se juega igual con lluvia." },
  { id: 5, name: "Cancha 5", surface: "Césped sintético", detail: "Gemela de la 4: sintético, muro, techo e iluminación para jugar hasta la medianoche." },
  { id: 3, name: "Cancha 3", surface: "Cemento", detail: "Piso de cemento, bote rápido y bola viva. Techada e iluminada." },
];

export const prices = [
  { minutes: 60, price: 38000 },
  { minutes: 90, price: 50000 },
  { minutes: 120, price: 70000 },
] as const;

/** Horario de apertura por día de la semana (0 = domingo). Hora de cierre 24 = medianoche. */
export const hours: Record<number, { open: number; close: number }> = {
  0: { open: 13, close: 21 },
  1: { open: 9, close: 24 },
  2: { open: 9, close: 24 },
  3: { open: 9, close: 24 },
  4: { open: 9, close: 24 },
  5: { open: 9, close: 24 },
  6: { open: 9, close: 21 },
};

export const schedule = [
  { days: "Lunes a viernes", time: "9 a 00 h" },
  { days: "Sábados", time: "9 a 21 h" },
  { days: "Domingos", time: "13 a 21 h" },
  { days: "Feriados", time: "9 a 00 h" },
];

export const services = [
  "Vestuarios",
  "Bar",
  "Parrilla",
  "Wi-Fi",
  "Estacionamiento gratis",
  "Alquiler de paletas",
  "Cumpleaños",
  "Torneos",
  "Escuelita",
];

export const formatARS = (n: number) =>
  "$" + n.toLocaleString("es-AR", { maximumFractionDigits: 0 });
