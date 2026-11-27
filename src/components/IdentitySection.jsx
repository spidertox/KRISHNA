import { motion } from 'framer-motion';
import { Check, Copy, Database, ExternalLink, HardDrive, Shield } from 'lucide-react';
import { SITE_META, SNAPSHOT_DATA } from '../data/portfolio.js';
import { SVG_CARD_MAP } from '../data/svgAssets.js';
import { useCopyFeedback } from '../utils/clipboard.js';
import { SectionHeader } from './SectionHeader.jsx';
import { SvgCardFrame } from './SvgCardFrame.jsx';

const BARCODE_WIDTHS = [2, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 2, 3, 1, 4, 2];

export function IdentitySection({ lang, copy, viewMode }) {
  const { copiedId, copy: copyText } = useCopyFeedback();

  return (
    <section id="identity" className="scroll-mt-20 pt-16 sm:pt-20">
      <SectionHeader
        eyebrow={copy.identity.sectionEyebrow}
        title={copy.identity.sectionTitle}
      />

      {viewMode === 'svg' ? (
        <SvgCardFrame
          src={SVG_CARD_MAP[lang].identity.src}
          alt={SVG_CARD_MAP[lang].identity.alt}
          replayLabel={copy.common.replaySvg}
        />
      ) : (
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive ID card inspired by id-dashboard.svg */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -4, rotate: -0.5 }}
            transition={{ duration: 0.35 }}
            className="card-hairline relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 lg:col-span-5"
          >
            <div className="mx-auto mb-5 h-2.5 w-14 rounded-full border border-white/20 bg-canvas" />

            <div className="flex items-center justify-between font-mono text-sm">
              <span className="inline-flex items-center gap-2 font-bold text-ink">
                <Shield className="h-4 w-4 text-cyber" />
                {copy.identity.cardOrg}
              </span>
              <span className="font-bold text-crimson">{copy.identity.cardRole}</span>
            </div>

            <div className="my-6 rounded-2xl border border-white/10 bg-gradient-to-br from-elevated via-panel to-canvas p-6 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyber/50 bg-canvas font-display text-4xl font-bold text-ink shadow-glow">
                V
              </div>
              <p className="font-display text-3xl font-bold tracking-tight text-ink">
                {SITE_META.name}
              </p>
              <p className="mt-1 font-mono text-xs text-muted">
                {copy.hero.aka}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-cyber">{SITE_META.handle}</span>
                <button
                  type="button"
                  onClick={() => copyText(SITE_META.handle, 'handle')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-elevated px-2.5 py-1 text-ink transition hover:border-cyber/60"
                >
                  {copiedId === 'handle' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{copy.identity.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-muted" />
                      <span>{copy.identity.copyHandle}</span>
                    </>
                  )}
                </button>
              </div>

              <div
                aria-hidden="true"
                className="flex h-6 items-center justify-center gap-1 opacity-40"
              >
                {BARCODE_WIDTHS.map((w, idx) => (
                  <span
                    key={idx}
                    className="h-full bg-ink"
                    style={{ width: `${w * 2}px` }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Hugging Face snapshot panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="card-hairline flex flex-col justify-between rounded-3xl p-6 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-ink">
                  {copy.identity.snapshotTitle}
                </h3>
                <span className="font-mono text-xs text-muted">
                  {copy.identity.snapshotMeta}
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-display text-5xl font-bold text-ink">
                      {SNAPSHOT_DATA.bucketsCount}
                    </span>
                    <Database className="h-6 w-6 text-cyber" />
                  </div>
                  <p className="font-mono text-sm font-bold text-ink">
                    {copy.identity.bucketsLabel}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {copy.identity.accountLabel}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-ink sm:text-5xl">
                      {SNAPSHOT_DATA.bucketSize}
                    </span>
                    <HardDrive className="h-6 w-6 text-crimson" />
                  </div>
                  <p className="font-mono text-sm font-bold text-ink">
                    {copy.identity.kr30Label}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {copy.identity.kr30Files}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-xs">
              <span className="text-muted">
                {copy.identity.sourcePrefix}{' '}
                <a
                  href={SNAPSHOT_DATA.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-cyber/60 underline-offset-4 hover:text-cyber"
                >
                  {SNAPSHOT_DATA.sourceDisplay}
                </a>
              </span>
              <a
                href={SNAPSHOT_DATA.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-elevated px-3 py-1.5 text-ink transition hover:border-cyber/60"
              >
                <span>Hugging Face</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
