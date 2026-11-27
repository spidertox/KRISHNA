export function AmbientGrid() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-dot-matrix opacity-80" />
      <div
        className="absolute -top-40 left-[8%] h-[460px] w-[460px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(36, 123, 255, 0.16), transparent 70%)' }}
      />
      <div
        className="absolute top-[28%] -right-32 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255, 53, 79, 0.12), transparent 70%)' }}
      />
      <div
        className="absolute -bottom-36 left-[35%] h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(36, 123, 255, 0.12), transparent 70%)' }}
      />
    </div>
  );
}
