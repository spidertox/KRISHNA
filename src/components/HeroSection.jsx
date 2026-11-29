import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, CheckCircle2, Shield, Terminal } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';
import { SITE_META } from '../data/portfolio.js';
import { SVG_CARD_MAP } from '../data/svgAssets.js';
import { SvgCardFrame } from './SvgCardFrame.jsx';

export function HeroSection({ lang, copy, viewMode, onOpenTerminal }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [cardTab, setCardTab] = useState('svg');
  const roles = copy.hero.roles;

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [roles.length]);

  useEffect(() => {
    setRoleIndex(0);
  }, [lang]);

  if (viewMode === 'svg') {
    const svg = SVG_CARD_MAP[lang].hero;
    return (
      <section id="intro" className="scroll-mt-20 pt-8 sm:pt-12">
        <SvgCardFrame src={svg.src} alt={svg.alt} replayLabel={copy.common.replaySvg} />
      </section>
    );
  }

  const svg = SVG_CARD_MAP[lang].hero;

  return (
    <section id="intro" className="scroll-mt-20 pt-8 sm:pt-12">
      <div className="card-hairline relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
        <div className="hero-glow pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full" />
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-8"
            >
              <BrandLogo />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-3 inline-flex items-center gap-2 font-mono text-sm text-muted sm:text-base"
            >
              <span>{copy.hero.prompt}</span>
              <span
                aria-hidden="true"
                className="inline-block h-4 w-2 animate-pulse bg-crimson"
              />
            </motion.p>

            {/* Chromatic aberration layered display title matching hero.svg */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="relative select-none"
            >
              <h1 className="relative font-display text-5xl font-bold tracking-tight sm:text-7xl">
                <span
                  aria-hidden="true"
                  className="absolute left-[4px] top-[4px] text-crimson/85"
                >
                  {SITE_META.name}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-[2px] top-[2px] text-cyber/90"
                >
                  {SITE_META.name}
                </span>
                <span className="relative text-ink">{SITE_META.name}</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mt-3 flex flex-wrap items-center gap-3 font-mono text-sm text-muted sm:text-base"
            >
              <span>{copy.hero.aka}</span>
              <span className="text-white/20">·</span>
              <div className="relative h-6 min-w-[180px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${lang}-${roleIndex}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 font-medium text-cyber"
                  >
                    <span className="text-crimson">// </span>
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-ink/90 sm:text-base"
            >
              {copy.hero.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-cyber/40 bg-elevated/90 px-3.5 py-1.5 font-mono text-xs text-ink">
                <Shield className="h-3.5 w-3.5 text-crimson" />
                {copy.hero.founderBadge}
              </span>
              <a
                href="https://github.com/spidertox"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-elevated/70 px-3.5 py-1.5 font-mono text-xs text-ink transition hover:border-cyber/60"
              >
                {SITE_META.handle}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyber to-crimson px-5 py-2.5 font-mono text-xs font-bold text-white shadow-glow transition hover:opacity-95 sm:text-sm"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-elevated/85 px-5 py-2.5 font-mono text-xs font-medium text-ink transition hover:border-cyber/70 hover:bg-elevated sm:text-sm"
              >
                <Terminal className="h-4 w-4 text-cyber" />
                <span>{copy.hero.secondaryCta}</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.44 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-muted"
            >
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Building in public</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Mobile-first workflow</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-canvas/90 shadow-glow">
              <div className="flex items-center justify-between border-b border-white/10 bg-panel px-3.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-crimson/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-canvas/80 p-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setCardTab('svg')}
                    aria-pressed={cardTab === 'svg'}
                    className={`rounded-md px-2 py-0.5 transition ${
                      cardTab === 'svg' ? 'bg-cyber text-white' : 'text-muted hover:text-ink'
                    }`}
                  >
                    SVG
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardTab('tty')}
                    aria-pressed={cardTab === 'tty'}
                    className={`rounded-md px-2 py-0.5 transition ${
                      cardTab === 'tty' ? 'bg-cyber text-white' : 'text-muted hover:text-ink'
                    }`}
                  >
                    TTY
                  </button>
                </div>
              </div>

              {cardTab === 'svg' ? (
                <div className="p-2">
                  <img
                    src={svg.src}
                    alt={svg.alt}
                    className="block h-auto w-full rounded-xl"
                  />
                </div>
              ) : (
                <div className="terminal-scanlines space-y-2.5 p-4 font-mono text-xs leading-relaxed">
                  {copy.hero.terminalLines.map((line, idx) => (
                    <div
                      key={idx}
                      className={line.startsWith('$') ? 'text-cyber' : 'text-ink/90'}
                    >
                      {line}
                    </div>
                  ))}
                  <div className="pt-2 text-muted">
                    $ <span className="inline-block h-3.5 w-2 animate-pulse bg-crimson align-middle" />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
