"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";

const ease = [0.2, 0.8, 0.2, 1] as const;

export function HeroTitle() {
  const ball = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (reduce || !ball.current) return;
    const el = ball.current;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const tl = gsap.timeline({ delay: 1.2 });
    tl.set(el, { opacity: 1 })
      .fromTo(
        el,
        { x: w * 0.42, y: -h * 0.78, scale: 0.55 },
        {
          keyframes: [
            { x: w * 0.3, y: -h * 0.18, scale: 0.8, duration: 0.42, ease: "power2.in" },
            { x: w * 0.12, y: -h * 0.44, scale: 0.9, duration: 0.36, ease: "power2.out" },
            { x: 0, y: 0, scale: 1, duration: 0.4, ease: "power2.in" },
          ],
        },
      )
      .to(el, { scaleX: 1.35, scaleY: 0.7, duration: 0.08, transformOrigin: "50% 100%" })
      .to(el, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" });
    return () => {
      tl.kill();
    };
  }, [reduce]);

  const line = (text: string, i: number, extra?: React.ReactNode) => (
    <span className={`-mt-[0.18em] block pb-[0.04em] pt-[0.18em] ${open || reduce ? "overflow-visible" : "overflow-hidden"}`}>
      <motion.span
        className="block whitespace-nowrap"
        initial={reduce ? false : { y: "102%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1, delay: 0.15 + i * 0.12, ease }}
        onAnimationComplete={() => i === 1 && setOpen(true)}
      >
        {text}
        {extra}
      </motion.span>
    </span>
  );

  return (
    <h1 className="display text-[clamp(5.5rem,22vw,20rem)] leading-[0.8] tracking-[-0.02em]">
      <span className="sr-only">Acá se juega. Pádel en Banfield.</span>
      <span aria-hidden>
        {line("Acá se", 0)}
        {line(
          "juega",
          1,
          <span
            ref={ball}
            style={{ opacity: reduce ? 1 : 0 }}
            className="ml-[0.04em] inline-block h-[0.17em] w-[0.17em] rounded-full bg-lime align-baseline"
          />,
        )}
      </span>
    </h1>
  );
}
