export function Bolt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M13.5 1 4 13.5h6.2L8.8 23 20 9.6h-6.4L13.5 1Z" fill="currentColor" />
    </svg>
  );
}

/** O3 STEEZ wordmark: bolt-in-circle "O", the 3, then STEEZ. Inherits text colour. */
export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 leading-none ${className}`}>
      <span className="inline-flex items-center">
        <span className="grid size-[1.35em] place-items-center rounded-full bg-current">
          <Bolt className="size-[0.85em] text-steez" />
        </span>
        <span className="-ml-[0.05em] font-display text-[1.5em] leading-none">3</span>
      </span>
      {!compact && <span className="font-sans text-[0.95em] font-black italic tracking-[0.08em]">STEEZ</span>}
    </span>
  );
}
