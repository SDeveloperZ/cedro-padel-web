export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden>
        <circle cx="16" cy="16" r="15" fill="#d4ff3a" />
        <path d="M5 8c6 4 6 12 0 16M27 8c-6 4-6 12 0 16" fill="none" stroke="#0a0a0a" strokeWidth="2" />
      </svg>
      <span className="leading-none">
        <span className="display block text-[26px] tracking-tight">El Cedro</span>
        <span className="block text-[10px] font-semibold text-mute">Pádel · Banfield</span>
      </span>
    </span>
  );
}
