import { useState } from 'react';
import { Layers, Menu, Terminal, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'intro', key: 'intro' },
  { id: 'about', key: 'about' },
  { id: 'stack', key: 'stack' },
  { id: 'projects', key: 'projects' },
  { id: 'identity', key: 'identity' },
  { id: 'connect', key: 'connect' },
];

export function Navbar({
  lang,
  copy,
  viewMode,
  onToggleLang,
  onToggleMode,
  onOpenTerminal,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#intro"
          className="group inline-flex items-center gap-2 font-mono text-sm font-bold text-ink"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyber/50 bg-elevated text-xs text-ink shadow-glow transition group-hover:border-crimson/70">
            V
          </span>
          <span className="hidden sm:inline">
            <span className="text-muted">~/</span>vansh
            <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-crimson align-middle" />
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg px-2.5 py-1.5 font-mono text-xs text-muted transition hover:bg-white/5 hover:text-ink"
            >
              {copy.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMode}
            aria-pressed={viewMode === 'svg'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-elevated/80 px-2.5 py-1.5 font-mono text-xs text-muted transition hover:border-cyber/60 hover:text-ink"
            title={viewMode === 'svg' ? copy.nav.svgModeOff : copy.nav.svgModeOn}
          >
            <Layers className="h-3.5 w-3.5 text-cyber" />
            <span className="hidden sm:inline">
              {viewMode === 'svg' ? copy.nav.svgModeOff : copy.nav.svgModeOn}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyber/40 bg-cyber/10 px-2.5 py-1.5 font-mono text-xs text-ink transition hover:border-cyber hover:bg-cyber/20"
            aria-label={copy.nav.terminalBtn}
          >
            <Terminal className="h-3.5 w-3.5 text-cyber" />
            <span className="hidden sm:inline">{copy.nav.terminalBtn}</span>
            <kbd className="hidden rounded bg-canvas/80 px-1 text-[10px] text-muted lg:inline">
              ^K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={`Switch language to ${lang === 'en' ? 'Hindi' : 'English'}`}
            className="rounded-lg border border-white/15 bg-panel px-2.5 py-1.5 font-mono text-xs font-medium text-ink transition hover:border-crimson/60"
          >
            {copy.nav.langSwitch}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex rounded-lg border border-white/10 bg-elevated p-1.5 text-muted hover:text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-panel/95 px-4 py-3 md:hidden"
        >
          <div className="grid grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-white/5 bg-elevated/60 px-3 py-2 text-center font-mono text-xs text-muted transition hover:border-cyber/40 hover:text-ink"
              >
                {copy.nav[item.key]}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
