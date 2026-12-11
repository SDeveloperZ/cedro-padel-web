import { Button } from "./Button";
import { club, waLink } from "@/lib/club";

const nav = [
  { href: "#instalaciones", label: "Instalaciones" },
  { href: "#reservas", label: "Reservas" },
  { href: "#clases", label: "Clases" },
  { href: "#torneos", label: "Torneos" },
  { href: "#contacto", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-lime text-ink">
      <div className="mx-auto max-w-[1440px] px-4 pt-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.9]">¿Jugamos hoy?</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button href="#reservas" variant="dark" className="sm:min-w-[230px]">Reservá tu cancha</Button>
            <a href={waLink("Hola El Cedro!")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center border-2 border-ink px-6 text-[15px] font-bold hover:bg-ink hover:text-lime">
              Escribinos
            </a>
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t-2 border-ink pt-8 text-[14px] font-semibold sm:grid-cols-3">
          <nav aria-label="Secundaria">
            <ul className="space-y-1.5">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="hover:underline">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="space-y-1.5">
            <p>{club.address}</p>
            <p>{club.city}</p>
            <p>{club.phoneDisplay}</p>
          </div>
          <div className="space-y-1.5 sm:text-right">
            <p><a href={`https://www.instagram.com/${club.instagram}/`} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a></p>
            <p><a href={club.atcUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Reservas en ATC</a></p>
            <p className="text-ink/60">© {new Date().getFullYear()} El Cedro Pádel</p>
          </div>
        </div>
      </div>
      <p aria-hidden className="display mt-10 select-none whitespace-nowrap text-center text-[25.5vw] leading-[0.72] tracking-[-0.03em]">
        El Cedro
      </p>
    </footer>
  );
}
