import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Archivo } from "next/font/google";
import "./globals.css";
import { club } from "@/lib/club";

const display = Big_Shoulders({
  variable: "--font-bs",
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
});

const sans = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "El Cedro Pádel · Canchas cubiertas en Banfield hasta las 00 h",
  description:
    "Club de pádel en Banfield con 3 canchas cubiertas e iluminadas. Reservá online o por WhatsApp, clases para todos los niveles, torneos y escuelita.",
  keywords: ["pádel Banfield", "canchas de pádel Lomas de Zamora", "clases de pádel", "El Cedro Pádel"],
  openGraph: {
    title: "El Cedro Pádel · Acá se juega",
    description: "3 canchas cubiertas en Banfield. Abierto hasta la medianoche.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: club.fullName,
  telephone: "+" + club.phoneIntl,
  address: {
    "@type": "PostalAddress",
    streetAddress: club.address,
    addressLocality: "Banfield",
    addressRegion: "Buenos Aires",
    postalCode: club.postal,
    addressCountry: "AR",
  },
  geo: { "@type": "GeoCoordinates", latitude: club.lat, longitude: club.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "23:59" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "13:00", closes: "21:00" },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.3", reviewCount: club.googleReviews },
  sameAs: [`https://www.instagram.com/${club.instagram}/`, club.atcUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${display.variable} ${sans.variable} antialiased`}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-3 focus:font-bold focus:text-ink"
        >
          Saltar al contenido
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
