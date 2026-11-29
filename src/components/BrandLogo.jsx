export function BrandLogo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="h-9 w-9 shrink-0 drop-shadow-[0_8px_16px_rgba(64,119,255,0.25)]"
      >
        <defs>
          <linearGradient id="brand-gradient" x1="5" y1="3" x2="35" y2="37" gradientUnits="userSpaceOnUse">
            <stop stopColor="#79A9FF" />
            <stop offset="1" stopColor="#3D63F5" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="12" fill="url(#brand-gradient)" />
        <path d="M10 11.5h5.3L20 26l4.7-14.5H30L21.8 30h-3.6L10 11.5Z" fill="white" />
        <circle cx="30" cy="10" r="3" fill="#FFB8C0" />
      </svg>
      {!compact ? (
        <span className="leading-none">
          <span className="block font-display text-sm font-bold tracking-[0.12em] text-ink">VANSH</span>
          <span className="mt-1 block font-mono text-[9px] font-medium tracking-[0.18em] text-muted">DIGITAL STUDIO</span>
        </span>
      ) : null}
    </span>
  );
}
