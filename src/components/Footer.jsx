import { ArrowUp } from 'lucide-react';
import { SITE_META } from '../data/portfolio.js';

export function Footer({ copy }) {
  return (
    <footer className="relative z-10 mt-20 border-t border-white/10 bg-panel/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="text-ink/90">
            {SITE_META.name} ({SITE_META.alias}) · {SITE_META.handle}
          </p>
          <p>{copy.footer.builtWith}</p>
          <p className="text-[11px] text-muted/80">
            {copy.footer.credits} · {copy.footer.shortcutHint}
          </p>
        </div>

        <a
          href="#intro"
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/10 bg-elevated px-3.5 py-2 text-ink transition hover:border-cyber/60"
        >
          <ArrowUp className="h-3.5 w-3.5 text-cyber" />
          <span>{copy.footer.backToTop}</span>
        </a>
      </div>
    </footer>
  );
}
