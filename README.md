# El Cedro Pádel · Web

Sitio one-page para El Cedro • Complejo Deportivo Paddle (Banfield).
Next.js (App Router) + TypeScript + Tailwind CSS 4 + Motion + GSAP. Exporta HTML estático.

## Correr en tu compu

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera la carpeta out/ lista para subir a cualquier hosting (Vercel, Netlify, Hostinger)
```

## Dónde se cambia cada cosa

- Datos del club (teléfono, dirección, precios, horarios, servicios, canchas): `src/lib/club.ts`
- Torneos: lista `events` en `src/components/Tournaments.tsx` (hoy son fechas de ejemplo)
- Niveles y formatos de clases: `src/components/Classes.tsx`
- Fotos: `public/fotos/<nombre>.jpg` (hero, cesped, noche, cancha-azul, jugadora, detalle). Si falta una, se dibuja un placeholder con líneas de cancha.
- Colores y tipografías (tokens): `src/app/globals.css` (bloque `@theme`)

## Reservas

El widget calcula horarios según el horario real del club y arma el mensaje de WhatsApp con día, hora, cancha y precio.
La disponibilidad es ilustrativa: para mostrar turnos reales hay que conectarlo con ATC Sports (o una base propia) en `src/lib/booking.ts`.

Fotos de prueba: Unsplash (licencia libre). Reemplazar por fotos propias del club cuando estén.
