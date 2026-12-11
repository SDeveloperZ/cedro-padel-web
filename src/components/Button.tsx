import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "dark";

const base =
  "group relative inline-flex min-h-14 items-center justify-between gap-6 overflow-hidden px-6 text-[15px] font-bold tracking-tight transition-colors duration-300 ease-snap";

const variants: Record<Variant, string> = {
  primary: "bg-lime text-ink",
  outline: "border border-chalk/70 text-chalk hover:text-ink",
  dark: "bg-ink text-chalk hover:text-ink",
};

const sweep: Record<Variant, string> = {
  primary: "bg-chalk",
  outline: "bg-chalk",
  dark: "bg-lime",
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-5 w-5 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="square" />
    </svg>
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  icon = true,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; icon?: boolean; children: ReactNode }) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <span
        aria-hidden
        className={`absolute inset-0 -translate-x-full transition-transform duration-500 ease-snap group-hover:translate-x-0 ${sweep[variant]}`}
      />
      <span className="relative">{children}</span>
      {icon && <Arrow className="relative transition-transform duration-300 ease-snap group-hover:translate-x-1" />}
    </a>
  );
}
