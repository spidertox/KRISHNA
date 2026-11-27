import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, ChevronLeft, ChevronRight, Code2, Gamepad2, ShieldCheck, Smartphone, Terminal } from 'lucide-react';
import { SVG_CARD_MAP } from '../data/svgAssets.js';
import { SectionHeader } from './SectionHeader.jsx';
import { SvgCardFrame } from './SvgCardFrame.jsx';

const BUILD_ICONS = {
  web: Code2,
  bots: Bot,
  security: ShieldCheck,
  mobile: Smartphone,
};

const LIFE_ICONS = {
  gaming: Gamepad2,
  bots: Bot,
  'mobile-coding': Terminal,
};

export function AboutSection({ lang, copy, viewMode }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = copy.about.slides;

  useEffect(() => {
    if (paused || viewMode === 'svg') return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, slides.length, viewMode]);

  const currentSlide = slides[slideIndex] ?? slides[0];
  const SlideIcon = LIFE_ICONS[currentSlide.id] ?? Gamepad2;

  const stepSlide = (delta) => {
    setSlideIndex((prev) => (prev + delta + slides.length) % slides.length);
  };

  return (
    <section id="about" className="scroll-mt-20 pt-16 sm:pt-20">
      <SectionHeader
        eyebrow={copy.about.sectionEyebrow}
        title={copy.about.sectionTitle}
      />

      {viewMode === 'svg' ? (
        <SvgCardFrame
          src={SVG_CARD_MAP[lang].about.src}
          alt={SVG_CARD_MAP[lang].about.alt}
          replayLabel={copy.common.replaySvg}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="card-hairline rounded-3xl p-6 lg:col-span-7"
          >
            <h3 className="mb-5 font-display text-xl font-bold text-ink">
              {copy.about.buildHeading}
            </h3>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {copy.about.builds.map((item) => {
                const Icon = BUILD_ICONS[item.id] ?? Code2;
                return (
                  <div
                    key={item.id}
                    className="group rounded-2xl border border-white/10 bg-elevated/60 p-4 transition hover:border-cyber/55 hover:bg-elevated"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyber/30 bg-panel text-cyber transition group-hover:border-crimson/50 group-hover:text-crimson">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-mono text-sm font-bold text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="card-hairline flex flex-col justify-between rounded-3xl p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-ink">
                {copy.about.lifeHeading}
              </h3>
              <span className="font-mono text-xs text-muted">
                {slideIndex + 1} / {slides.length}
              </span>
            </div>

            <div className="relative my-6 min-h-[168px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${currentSlide.id}`}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                  className="relative flex h-full flex-col justify-between"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 top-0 select-none font-display text-7xl font-bold text-ink/[0.06]"
                  >
                    {slideIndex + 1}
                  </span>
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyber/40 bg-gradient-to-br from-cyber/20 to-crimson/20 text-ink">
                    <SlideIcon className="h-7 w-7 text-cyber" />
                  </div>
                  <div>
                    <h4 className="font-display text-2xl font-bold text-ink">
                      {currentSlide.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {currentSlide.desc}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={slide.title}
                    aria-pressed={idx === slideIndex}
                    className="group py-1.5 text-left"
                  >
                    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <span
                        className={`block h-full rounded-full transition-all duration-300 ${
                          idx === slideIndex
                            ? 'w-full bg-gradient-to-r from-cyber to-crimson'
                            : idx < slideIndex
                              ? 'w-full bg-cyber/45'
                              : 'w-0'
                        }`}
                      />
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-[11px] text-muted">
                  {paused ? 'paused' : 'auto · 4s'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    aria-label={copy.about.prevSlide}
                    className="rounded-lg border border-white/10 bg-elevated p-1.5 text-muted transition hover:border-cyber/60 hover:text-ink"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    aria-label={copy.about.nextSlide}
                    className="rounded-lg border border-white/10 bg-elevated p-1.5 text-muted transition hover:border-cyber/60 hover:text-ink"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
