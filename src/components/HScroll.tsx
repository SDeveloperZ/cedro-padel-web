"use client";
import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** En desktop fija la sección y desplaza su contenido en horizontal; en mobile queda apilado. */
export function HScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`;
          },
        },
      });
      return () => tween.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={wrap} className={`relative overflow-hidden ${className}`}>
      <div ref={track} className="flex flex-col lg:h-[100svh] lg:w-max lg:flex-row lg:items-stretch">
        {children}
      </div>
      <div className="absolute inset-x-12 bottom-8 hidden h-[2px] bg-line lg:block" aria-hidden>
        <div ref={bar} className="h-full origin-left scale-x-0 bg-lime" />
      </div>
    </div>
  );
}
