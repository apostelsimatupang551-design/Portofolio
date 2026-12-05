import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Code2, Copy, ExternalLink, FolderGit2, X } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const FILTERS = ['All', 'Full-Stack', 'DevOps / Infra', 'AI / ML', 'Cybersecurity'] as const;

const ACCENT_MAP: Record<ProjectItem['accent'], { badge: string; spotlight: string }> = {
  cyan: {
    badge: 'border-cyan-400/40 bg-cyan-500/10 text-cyan-300',
    spotlight: 'rgba(0, 240, 255, 0.16)',
  },
  emerald: {
    badge: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300',
    spotlight: 'rgba(16, 185, 129, 0.16)',
  },
  amber: {
    badge: 'border-amber-400/40 bg-amber-500/10 text-amber-300',
    spotlight: 'rgba(245, 158, 11, 0.16)',
  },
  violet: {
    badge: 'border-violet-400/40 bg-violet-500/10 text-violet-300',
    spotlight: 'rgba(139, 92, 246, 0.16)',
  },
};

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const copySnippet = async (project: ProjectItem) => {
    try {
      await navigator.clipboard.writeText(project.codeSnippet);
      setCopiedId(project.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>PRODUCTION DEPLOYMENTS // /var/www/projects</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured <span className="text-emerald-400">Engineering Builds</span>
          </h2>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-[#0b1019] p-1.5">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`relative rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                activeFilter === filter
                  ? 'text-cyan-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {activeFilter === filter && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-lg border border-cyan-400/40 bg-cyan-500/15"
                />
              )}
              <span className="relative z-10">{filter}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Project Grid */}
      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => {
            const accent = ACCENT_MAP[project.accent];
            return (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
              >
                <SpotlightCard
                  enableTilt
                  accentColor={accent.spotlight}
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${accent.badge}`}>
                        [{project.status}] • {project.category}
                      </span>
                      <span className="font-mono text-xs text-slate-500">/{project.slug}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white transition group-hover:text-cyan-300">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {project.summary}
                    </p>

                    {/* Metrics */}
                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-slate-800/90 bg-[#060911] px-3 py-2"
                        >
                          <div className="font-mono text-[10px] uppercase text-slate-500">
                            {m.label}
                          </div>
                          <div className="mt-0.5 font-mono text-xs font-semibold text-slate-100 sm:text-sm">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Stack badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-slate-900/70 px-2 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-2 font-mono text-xs font-medium text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Inspect Architecture</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-slate-800 bg-[#070b13] px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
                      >
                        GitHub
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#070b13] px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                      >
                        <span>Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* IDE Inspector Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0a0f18] p-6 shadow-2xl shadow-cyan-500/15"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <span className="font-mono text-xs text-cyan-400">
                    INSPECTING // {selectedProject.slug}.{selectedProject.codeLang}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-white">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:border-slate-600 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selectedProject.description}
              </p>

              {/* Architecture flow */}
              <div className="mt-6">
                <div className="mb-2 font-mono text-xs uppercase text-slate-400">
                  Data &amp; Execution Flow
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.architectureFlow.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-200">
                        {step}
                      </span>
                      {i < selectedProject.architectureFlow.length - 1 && (
                        <span className="font-mono text-xs text-slate-500">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Code snippet */}
              <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-[#060911]">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 font-mono text-xs">
                  <span className="text-slate-400">core.{selectedProject.codeLang}</span>
                  <button
                    onClick={() => copySnippet(selectedProject)}
                    className="flex items-center gap-1 text-slate-300 hover:text-cyan-300"
                  >
                    {copiedId === selectedProject.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy snippet</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-cyan-100">
                  <code>{selectedProject.codeSnippet}</code>
                </pre>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-slate-500"
                >
                  <span>Source Code</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 font-mono text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  <span>Launch Live Preview</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
