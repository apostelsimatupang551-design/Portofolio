import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, GitCommitHorizontal, Layers, Server, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA, SkillItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const CATEGORIES: { id: SkillItem['category']; label: string }[] = [
  { id: 'frontend', label: 'Frontend & Motion' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'devops', label: 'Cloud & DevOps' },
  { id: 'security_ai', label: 'Security & AI' },
];

const ARCH_NODES = [
  { id: 'client', title: 'Edge Client', sub: 'React 18 / 60fps' },
  { id: 'waf', title: 'Edge WAF', sub: 'TLS 1.3 + Rate Limit' },
  { id: 'api', title: 'Go / Node API', sub: 'gRPC + REST' },
  { id: 'queue', title: 'Kafka / Redis', sub: 'Event Stream' },
  { id: 'db', title: 'Postgres + Vector', sub: 'ACID + pgvector' },
];

export function BentoArchitecture() {
  const [selectedCat, setSelectedCat] = useState<SkillItem['category']>('frontend');
  const [hoveredCell, setHoveredCell] = useState<{ week: number; day: number; count: number } | null>(null);

  const filteredSkills = useMemo(
    () => PORTFOLIO_DATA.skills.filter((s) => s.category === selectedCat),
    [selectedCat]
  );

  // Deterministic 26 weeks x 7 days GitHub-style commit heatmap
  const heatmap = useMemo(() => {
    const weeks = 26;
    const grid: { week: number; day: number; count: number }[][] = [];
    for (let w = 0; w < weeks; w++) {
      const col: { week: number; day: number; count: number }[] = [];
      for (let d = 0; d < 7; d++) {
        const seed = ((w * 17 + d * 31 + 7) % 19) + ((w + d) % 5);
        const count = seed < 4 ? 0 : seed < 9 ? 2 : seed < 14 ? 5 : seed < 18 ? 9 : 14;
        col.push({ week: w, day: d, count });
      }
      grid.push(col);
    }
    return grid;
  }, []);

  const cellColor = (count: number) => {
    if (count === 0) return 'bg-slate-800/70';
    if (count <= 2) return 'bg-emerald-900/90';
    if (count <= 5) return 'bg-emerald-600/80';
    if (count <= 9) return 'bg-emerald-400/90';
    return 'bg-cyan-300 shadow-[0_0_8px_rgba(0,240,255,0.6)]';
  };

  return (
    <section id="architecture" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
            <Layers className="h-3.5 w-3.5" />
            <span>SYSTEM ARCHITECTURE // BENTO TELEMETRY</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineering Stack &amp; <span className="text-cyan-400">Runtime Specs</span>
          </h2>
        </div>
        <p className="max-w-md font-mono text-xs text-slate-400 sm:text-sm">
          Kombinasi UI presisi, arsitektur backend tangguh, dan pipeline cloud otomatis.
        </p>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Card 1: Tech Stack Matrix */}
        <SpotlightCard className="p-6 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-sm font-semibold text-slate-100">
              <Cpu className="h-4 w-4 text-cyan-400" />
              <span>TECH_STACK_MATRIX.json</span>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-[#060911] p-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`relative rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${
                    selectedCat === cat.id
                      ? 'text-cyan-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {selectedCat === cat.id && (
                    <motion.span
                      layoutId="stack-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg border border-cyan-400/40 bg-cyan-500/15"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="space-y-1.5"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-100">{skill.name}</span>
                    <span className="rounded border border-slate-700/80 bg-slate-900 px-1.5 py-0.5 text-[10px] text-slate-400">
                      {skill.tag}
                    </span>
                  </div>
                  <span className="text-cyan-300">{skill.level}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.6, delay: idx * 0.06, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </SpotlightCard>

        {/* Card 2: Neofetch System Specs */}
        <SpotlightCard className="p-6 lg:col-span-5" accentColor="rgba(16, 185, 129, 0.14)">
          <div className="mb-4 flex items-center justify-between font-mono text-sm font-semibold text-slate-100">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-emerald-400" />
              <span>neofetch --workstation</span>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300 border border-emerald-400/30">
              ONLINE
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 items-center">
            <pre className="hidden sm:block sm:col-span-2 select-none font-mono text-[10px] leading-tight text-cyan-400/90">
{`      /\\
     /  \\
    /\\   \\
   /  __  \\
  /  (  )  \\
 / __|  |__ \\
/.'        '.\\`}
            </pre>

            <div className="sm:col-span-3 space-y-2 font-mono text-xs">
              {Object.entries(PORTFOLIO_DATA.neofetch).map(([key, value]) => (
                <div key={key} className="flex items-baseline gap-2 border-b border-slate-800/60 pb-1">
                  <span className="w-20 shrink-0 text-emerald-400 uppercase text-[11px]">{key}</span>
                  <span className="text-slate-300 truncate" title={value}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Card 3: Live Architecture Pipeline Diagram */}
        <SpotlightCard className="p-6 lg:col-span-7" accentColor="rgba(139, 92, 246, 0.14)">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-sm font-semibold text-slate-100">
              <Activity className="h-4 w-4 text-violet-400" />
              <span>LIVE_PRODUCTION_TOPOLOGY</span>
            </div>
            <span className="font-mono text-[11px] text-emerald-400 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              packets flowing
            </span>
          </div>

          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {ARCH_NODES.map((node, index) => (
              <div key={node.id} className="relative flex flex-1 items-center">
                <motion.div
                  whileHover={{ y: -3, scale: 1.03 }}
                  className="w-full rounded-xl border border-slate-800 bg-[#070b13] p-3 text-center transition hover:border-cyan-400/50"
                >
                  <div className="font-mono text-xs font-semibold text-cyan-300">{node.title}</div>
                  <div className="mt-1 font-mono text-[10px] text-slate-400">{node.sub}</div>
                </motion.div>

                {index < ARCH_NODES.length - 1 && (
                  <div className="hidden sm:flex w-6 shrink-0 items-center justify-center relative">
                    <div className="h-[2px] w-full bg-slate-700" />
                    <motion.div
                      animate={{ x: [-10, 10], opacity: [0, 1, 0] }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        delay: index * 0.25,
                        ease: 'linear',
                      }}
                      className="absolute h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#060911] px-4 py-2.5 font-mono text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Zero-Trust mTLS enabled between internal services
            </span>
            <span>Auto-failover: ap-southeast-1 ↔ ap-southeast-3</span>
          </div>
        </SpotlightCard>

        {/* Card 4: GitHub Contribution Heatmap */}
        <SpotlightCard className="p-6 lg:col-span-5" accentColor="rgba(16, 185, 129, 0.16)">
          <div className="mb-4 flex items-center justify-between font-mono text-sm font-semibold text-slate-100">
            <div className="flex items-center gap-2">
              <GitCommitHorizontal className="h-4 w-4 text-emerald-400" />
              <span>COMMIT_ACTIVITY</span>
            </div>
            <span className="text-xs text-slate-400">2,418 commits / yr</span>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="inline-flex gap-1">
              {heatmap.map((col, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {col.map((cell) => (
                    <div
                      key={`${cell.week}-${cell.day}`}
                      onMouseEnter={() => setHoveredCell(cell)}
                      onMouseLeave={() => setHoveredCell(null)}
                      className={`h-3 w-3 rounded-[2px] transition-transform hover:scale-125 ${cellColor(
                        cell.count
                      )}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>
              {hoveredCell
                ? `Week ${hoveredCell.week + 1}, Day ${hoveredCell.day + 1}: ${hoveredCell.count} commits`
                : 'Hover kotak untuk inspeksi aktivitas harian'}
            </span>
            <div className="flex items-center gap-1">
              <span>Less</span>
              <span className="h-2.5 w-2.5 rounded-[2px] bg-slate-800" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-900" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-600" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-400" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-cyan-300" />
              <span>More</span>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
