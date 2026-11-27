import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Github, Globe, Instagram, Sparkles } from 'lucide-react';
import { SOCIAL_LINKS, resolveText } from '../data/portfolio.js';
import { SVG_CARD_MAP } from '../data/svgAssets.js';
import { useCopyFeedback } from '../utils/clipboard.js';
import { SectionHeader } from './SectionHeader.jsx';
import { SvgCardFrame } from './SvgCardFrame.jsx';

const CHANNEL_ICON = {
  instagram: Instagram,
  github: Github,
  huggingface: Sparkles,
  website: Globe,
};

export function ConnectSection({ lang, copy, viewMode }) {
  const { copiedId, copy: copyText } = useCopyFeedback();

  return (
    <section id="connect" className="scroll-mt-20 pt-16 sm:pt-20">
      <SectionHeader
        eyebrow={copy.connect.sectionEyebrow}
        title={copy.connect.sectionTitle}
        subtitle={copy.connect.subtitle}
      />

      {viewMode === 'svg' ? (
        <SvgCardFrame
          src={SVG_CARD_MAP[lang].connect.src}
          alt={SVG_CARD_MAP[lang].connect.alt}
          replayLabel={copy.common.replaySvg}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {SOCIAL_LINKS.map((item, idx) => {
            const Icon = CHANNEL_ICON[item.id] ?? Globe;
            const label = resolveText(item.label, lang);
            const desc = resolveText(item.description, lang);
            const isCopied = copiedId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="card-hairline flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 flex-1 items-center gap-4"
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-elevated transition group-hover:scale-105"
                    style={{ color: item.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-mono text-base font-bold text-ink group-hover:text-cyber">
                        {label}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 text-muted opacity-0 transition group-hover:opacity-100" />
                    </div>
                    <p className="truncate font-mono text-xs text-cyber">{item.handle}</p>
                    <p className="mt-0.5 truncate text-xs text-muted">{desc}</p>
                  </div>
                </a>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(item.handle, item.id)}
                    aria-label={`${copy.connect.copyAction} (${item.handle})`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-elevated px-3 py-2 font-mono text-xs text-muted transition hover:border-cyber/60 hover:text-ink"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">{copy.connect.copiedAction}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copy.connect.copyAction}</span>
                      </>
                    )}
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl bg-cyber/15 px-3 py-2 font-mono text-xs font-medium text-ink transition hover:bg-cyber/25"
                  >
                    <span>{copy.connect.openAction}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
