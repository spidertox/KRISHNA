import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function SvgCardFrame({ src, alt, replayLabel = 'Replay SVG' }) {
  const [replayCount, setReplayCount] = useState(0);
  const resolvedSrc = replayCount > 0 ? `${src}#r=${replayCount}` : src;

  return (
    <div className="card-hairline group relative overflow-hidden rounded-3xl p-2 sm:p-3">
      <div className="mb-2 flex items-center justify-between px-2 pt-1">
        <span className="font-mono text-[11px] text-muted">SVG // animated card</span>
        <button
          type="button"
          onClick={() => setReplayCount((c) => c + 1)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-elevated/80 px-2.5 py-1 font-mono text-[11px] text-muted transition hover:border-cyber/60 hover:text-ink"
          aria-label={replayLabel}
        >
          <RotateCcw className="h-3 w-3" />
          <span>{replayLabel}</span>
        </button>
      </div>
      <img
        key={replayCount}
        src={resolvedSrc}
        alt={alt}
        loading="lazy"
        className="block h-auto w-full rounded-2xl border border-white/5 bg-canvas"
      />
    </div>
  );
}
