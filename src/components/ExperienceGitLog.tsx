import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronDown, GitBranch, GitCommit } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function ExperienceGitLog() {
  const [expandedHash, setExpandedHash] = useState<string | null>(
    PORTFOLIO_DATA.experiences[0]?.hash ?? null
  );

  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10"
      >
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-300">
          <GitBranch className="h-3.5 w-3.5" />
          <span>git log --graph --decorate --stat</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Career <span className="text-violet-400">Commit History</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Git Timeline */}
        <div className="relative space-y-5 lg:col-span-8">
          <div className="absolute bottom-6 left-5 top-6 w-px bg-gradient-to-b from-cyan-400 via-violet-500 to-slate-800" />

          {PORTFOLIO_DATA.experiences.map((exp, idx) => {
            const isOpen = expandedHash === exp.hash;
            return (
              <motion.div
                key={exp.hash}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="relative pl-14"
              >
                {/* Commit node */}
                <div className="absolute left-2.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400 bg-[#06080d] shadow-[0_0_12px_rgba(0,240,255,0.45)]">
                  <GitCommit className="h-3 w-3 text-cyan-300" />
                </div>

                <SpotlightCard
                  accentColor="rgba(139, 92, 246, 0.14)"
                  className="p-5 transition hover:border-violet-400/40"
                >
                  <button
                    onClick={() => setExpandedHash(isOpen ? null : exp.hash)}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="rounded bg-amber-500/15 px-2 py-0.5 text-amber-300 border border-amber-400/30">
                          commit {exp.hash}
                        </span>
                        <span className="text-cyan-300">({exp.branch})</span>
                        <span className="text-slate-500">{exp.date}</span>
                      </div>

                      <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                        {exp.role}{' '}
                        <span className="font-normal text-slate-400">@ {exp.company}</span>
                      </h3>
                      <div className="mt-1 font-mono text-xs text-slate-400">
                        {exp.location} • {exp.type} •{' '}
                        <span className="text-emerald-400">+{exp.diffAdded}</span>{' '}
                        <span className="text-rose-400">-{exp.diffRemoved}</span>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-cyan-300' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-4 text-sm text-slate-300">
                          {exp.highlights.map((h, i) => (
                            <div key={i} className="flex items-start gap-2.5">
                              <span className="mt-1 font-mono text-xs text-emerald-400">+</span>
                              <p className="leading-relaxed">{h}</p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-slate-800 bg-[#060911] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications Sidebar */}
        <div className="space-y-4 lg:col-span-4">
          <SpotlightCard className="p-6" accentColor="rgba(245, 158, 11, 0.14)">
            <div className="mb-4 flex items-center gap-2 font-mono text-sm font-semibold text-white">
              <Award className="h-4 w-4 text-amber-400" />
              <span>VERIFIED_CREDENTIALS</span>
            </div>

            <div className="space-y-3">
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <div
                  key={cert.code}
                  className="rounded-xl border border-slate-800/90 bg-[#060911] p-3.5 transition hover:border-amber-400/40"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-amber-300">{cert.code}</span>
                    <span className="text-slate-500">{cert.year}</span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-100">{cert.title}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-400">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
