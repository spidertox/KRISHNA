import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { TECH_STACK, resolveText } from '../data/portfolio.js';
import { SVG_CARD_MAP } from '../data/svgAssets.js';
import { SectionHeader } from './SectionHeader.jsx';
import { SvgCardFrame } from './SvgCardFrame.jsx';

export function StackSection({ lang, copy, viewMode }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedTechId, setSelectedTechId] = useState('react');

  const filteredTech = useMemo(
    () =>
      activeFilter === 'all'
        ? TECH_STACK
        : TECH_STACK.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  const selectedTech =
    TECH_STACK.find((item) => item.id === selectedTechId) ?? filteredTech[0] ?? TECH_STACK[0];

  const groupedTech = useMemo(() => {
    const categories =
      activeFilter === 'all' ? ['frontend', 'backend', 'tools'] : [activeFilter];
    return categories.map((cat) => ({
      id: cat,
      label: copy.stack.categoryLabels[cat],
      items: TECH_STACK.filter((item) => item.category === cat),
    }));
  }, [activeFilter, copy.stack.categoryLabels]);

  return (
    <section id="stack" className="scroll-mt-20 pt-16 sm:pt-20">
      <SectionHeader
        eyebrow={copy.stack.sectionEyebrow}
        title={copy.stack.sectionTitle}
        action={
          viewMode !== 'svg' ? (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Tech stack filter">
              {copy.stack.filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={activeFilter === filter.id}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    activeFilter === filter.id
                      ? 'border-cyber bg-cyber/20 text-ink'
                      : 'border-white/10 bg-panel text-muted hover:border-white/25 hover:text-ink'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          ) : null
        }
      />

      {viewMode === 'svg' ? (
        <SvgCardFrame
          src={SVG_CARD_MAP[lang].stack.src}
          alt={SVG_CARD_MAP[lang].stack.alt}
          replayLabel={copy.common.replaySvg}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="card-hairline flex flex-col justify-between rounded-3xl p-5 lg:col-span-6"
          >
            <img
              src={SVG_CARD_MAP[lang].stack.src}
              alt={SVG_CARD_MAP[lang].stack.alt}
              loading="lazy"
              className="block h-auto w-full rounded-2xl border border-white/5 bg-canvas"
            />
            <div className="mt-4 rounded-2xl border border-cyber/30 bg-elevated/80 p-4 font-mono">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-ink">{selectedTech.name}</span>
                <span className="rounded-md bg-cyber/15 px-2 py-0.5 text-[11px] text-cyber">
                  {copy.stack.categoryLabels[selectedTech.category]}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted">
                {resolveText(selectedTech.note, lang)}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="card-hairline rounded-3xl p-6 lg:col-span-6"
          >
            <p className="mb-5 font-mono text-xs text-muted">{copy.stack.orbitHint}</p>
            <div className="space-y-6">
              {groupedTech.map((group) => (
                <div key={group.id}>
                  <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((tech) => {
                      const isSelected = tech.id === selectedTech.id;
                      return (
                        <button
                          key={tech.id}
                          type="button"
                          onClick={() => setSelectedTechId(tech.id)}
                          onMouseEnter={() => setSelectedTechId(tech.id)}
                          aria-pressed={isSelected}
                          className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition ${
                            isSelected
                              ? 'border-cyber bg-cyber/20 text-ink shadow-glow'
                              : 'border-white/10 bg-elevated/70 text-ink/90 hover:border-crimson/50 hover:bg-elevated'
                          }`}
                        >
                          {tech.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
