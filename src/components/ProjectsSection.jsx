import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Database, ExternalLink, Github, ShieldAlert, Terminal } from 'lucide-react';
import { PROJECTS, resolveText } from '../data/portfolio.js';
import { SectionHeader } from './SectionHeader.jsx';

const CATEGORY_ICON = {
  startup: ShieldAlert,
  web: Terminal,
  ai: Database,
};

export function ProjectsSection({ lang, copy }) {
  const [filter, setFilter] = useState('all');

  const visibleProjects = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="scroll-mt-20 pt-16 sm:pt-20">
      <SectionHeader
        eyebrow={copy.projects.sectionEyebrow}
        title={copy.projects.sectionTitle}
        action={
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Projects filter">
            {copy.projects.filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                  filter === item.id
                    ? 'border-cyber bg-cyber/20 text-ink'
                    : 'border-white/10 bg-panel text-muted hover:border-white/25 hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, idx) => {
          const Icon = CATEGORY_ICON[project.category] ?? Terminal;
          const name = resolveText(project.name, lang);
          const role = resolveText(project.role, lang);
          const status = resolveText(project.status, lang);
          const summary = resolveText(project.summary, lang);

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="card-hairline flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyber/40 bg-elevated text-cyber">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-elevated/90 px-3 py-1 font-mono text-[11px] text-ink/90">
                    {status}
                  </span>
                </div>

                <div className="mb-3 rounded-lg bg-canvas/75 px-3 py-1.5 font-mono text-[11px] text-muted">
                  <span className="text-crimson">$ </span>
                  <span className="break-all">{project.command}</span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-ink">{name}</h3>
                  <span className="font-mono text-xs text-cyber">{role}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">{summary}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-elevated/60 px-2.5 py-1 font-mono text-[11px] text-ink/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyber/15 px-3.5 py-2 font-mono text-xs font-medium text-ink transition hover:bg-cyber/25"
                  >
                    <span>{copy.projects.visitSite}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-xl border border-white/10 bg-elevated/50 px-3.5 py-2 font-mono text-xs text-muted">
                    {copy.projects.privateVenture}
                  </span>
                )}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-elevated/70 px-3.5 py-2 font-mono text-xs text-muted transition hover:border-cyber/60 hover:text-ink"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>{copy.projects.viewRepo}</span>
                  </a>
                ) : null}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
