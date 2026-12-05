import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Terminal, Zap } from 'lucide-react';
import { PORTFOLIO_DATA } from './data/portfolio';
import { MatrixRain } from './components/MatrixRain';
import { BootSequence } from './components/BootSequence';
import { Navbar } from './components/Navbar';
import { ScrambleText } from './components/ScrambleText';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { BentoArchitecture } from './components/BentoArchitecture';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceGitLog } from './components/ExperienceGitLog';
import { ContactRestClient } from './components/ContactRestClient';
import { CommandPalette } from './components/CommandPalette';

export default function App() {
  const [bootDone, setBootDone] = useState(false);
  const [matrixBoost, setMatrixBoost] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);

  // Rotate role title every 3.2s
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PORTFOLIO_DATA.profile.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#06080d] text-slate-100">
      {/* Background Blueprint Grid + Matrix Rain */}
      <div className="bg-cyber-grid fixed inset-0 z-0 pointer-events-none" />
      <MatrixRain boosted={matrixBoost} />

      {/* Subtle radial top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[540px] bg-[radial-gradient(ellipse_at_top,rgba(0,240,255,0.12),transparent_68%)]"
      />

      {/* Optional CRT Scanlines overlay */}
      {crtEnabled && <div className="crt-scanlines fixed inset-0 z-40" />}

      {/* Boot splash */}
      {!bootDone && <BootSequence onComplete={() => setBootDone(true)} />}

      {/* Command Palette */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onToggleMatrix={() => setMatrixBoost((p) => !p)}
        onToggleCrt={() => setCrtEnabled((p) => !p)}
      />

      {/* Main Content */}
      <div className="relative z-10">
        <Navbar
          onOpenCommand={() => setCommandOpen(true)}
          matrixBoost={matrixBoost}
          onToggleMatrix={() => setMatrixBoost((p) => !p)}
          crtEnabled={crtEnabled}
          onToggleCrt={() => setCrtEnabled((p) => !p)}
        />

        {/* HERO COMMAND CENTER */}
        <section id="hero" className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Identity & Telemetry */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{PORTFOLIO_DATA.profile.availability}</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-300">{PORTFOLIO_DATA.profile.location}</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Hi, I&apos;m{' '}
                <ScrambleText
                  text={PORTFOLIO_DATA.profile.name}
                  className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-violet-400 bg-clip-text text-transparent glow-text-cyan"
                />
              </h1>

              {/* Animated Role Ticker */}
              <div className="mt-4 flex h-9 items-center gap-2 font-mono text-base text-cyan-300 sm:text-xl">
                <span className="text-emerald-400">$</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PORTFOLIO_DATA.profile.roles[roleIdx]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="font-semibold"
                  >
                    {PORTFOLIO_DATA.profile.roles[roleIdx]}
                  </motion.span>
                </AnimatePresence>
                <span className="terminal-cursor" />
              </div>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {PORTFOLIO_DATA.profile.bio}
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-3 font-mono text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] hover:brightness-110"
                >
                  <Terminal className="h-4 w-4" />
                  <span>./view_projects.sh</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0b1019] px-5 py-3 font-mono text-xs font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-300"
                >
                  <Zap className="h-4 w-4 text-amber-400" />
                  <span>POST /ping</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href={PORTFOLIO_DATA.profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-xl border border-slate-800 bg-[#0b1019] p-3 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <Github className="h-4 w-4" />
                </a>

                <a
                  href={PORTFOLIO_DATA.profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-xl border border-slate-800 bg-[#0b1019] p-3 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>

              {/* Telemetry Metrics Strip */}
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {PORTFOLIO_DATA.telemetry.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.12 + i * 0.06 }}
                    className="rounded-xl border border-slate-800/90 bg-[#0b1019]/80 p-3 backdrop-blur-md"
                  >
                    <div className="font-mono text-[10px] text-slate-500">{item.label}</div>
                    <div className="mt-1 font-mono text-lg font-bold text-white">{item.value}</div>
                    <div className="font-mono text-[10px] text-emerald-400">{item.sub}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Interactive Terminal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <InteractiveTerminal onToggleMatrix={() => setMatrixBoost((p) => !p)} />
            </motion.div>
          </div>
        </section>

        {/* BENTO ARCHITECTURE & STACK */}
        <BentoArchitecture />

        {/* FEATURED PROJECTS */}
        <ProjectsSection />

        {/* GIT COMMIT EXPERIENCE */}
        <ExperienceGitLog />

        {/* REST API CONTACT */}
        <ContactRestClient />

        {/* FOOTER */}
        <footer className="border-t border-slate-800/80 bg-[#05070c]/90 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-slate-500 sm:flex-row sm:px-6">
            <div>
              © {new Date().getFullYear()} {PORTFOLIO_DATA.profile.name} • Built with React, TypeScript &amp; Framer Motion
            </div>
            <button
              onClick={() => setCommandOpen(true)}
              className="rounded-md border border-slate-800 bg-[#0b1019] px-3 py-1.5 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              Press <span className="text-cyan-400">Ctrl + K</span> for Command Palette
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
