import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Facilities } from "@/components/Facilities";
import { Booking } from "@/components/Booking";
import { Classes } from "@/components/Classes";
import { Tournaments } from "@/components/Tournaments";
import { Community } from "@/components/Community";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Marquee />
        <Facilities />
        <Booking />
        <Classes />
        <Tournaments />
        <Community />
        <Location />
      </main>
      <Footer />
    </>
  );
}
