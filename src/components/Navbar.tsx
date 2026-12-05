import { useEffect, useState } from 'react';
import { Command, Cpu, Monitor, Sparkles, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface NavbarProps {
  onOpenCommand: () => void;
  matrixBoost: boolean;
  onToggleMatrix: () => void;
  crtEnabled: boolean;
  onToggleCrt: () => void;
}

const NAV_LINKS = [
  { href: '#hero', label: '~/home' },
  { href: '#architecture', label: './stack' },
  { href: '#projects', label: './projects' },
  { href: '#experience', label: 'git_log' },
  { href: '#contact', label: 'POST /ping' },
];

export function Navbar({
  onOpenCommand,
  matrixBoost,
  onToggleMatrix,
  crtEnabled,
  onToggleCrt,
}: NavbarProps) {
  const [clock, setClock] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#06080d]/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Left Brand */}
        <a href="#hero" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-400 transition group-hover:border-cyan-400 group-hover:shadow-[0_0_16px_rgba(0,240,255,0.3)]">
            <Terminal className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 font-mono text-sm font-semibold text-slate-100">
              <span>{PORTFOLIO_DATA.profile.domain}</span>
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="font-mono text-[11px] text-slate-400">
              {PORTFOLIO_DATA.profile.handle}
            </div>
          </div>
        </a>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-slate-800/90 bg-[#0b1019]/80 px-2 py-1 backdrop-blur-md md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <span className="hidden rounded-md border border-slate-800 bg-[#0b1019] px-2.5 py-1.5 font-mono text-[11px] text-slate-400 lg:inline-flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 text-emerald-400" />
            <span>{clock}</span>
          </span>

          <button
            onClick={onToggleMatrix}
            title="Toggle Matrix Rain Boost"
            className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs transition flex items-center gap-1.5 ${
              matrixBoost
                ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300 shadow-[0_0_14px_rgba(16,185,129,0.25)]'
                : 'border-slate-800 bg-[#0b1019] text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Matrix</span>
          </button>

          <button
            onClick={onToggleCrt}
            title="Toggle CRT Scanlines"
            className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs transition hidden sm:flex items-center gap-1.5 ${
              crtEnabled
                ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-300'
                : 'border-slate-800 bg-[#0b1019] text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>CRT</span>
          </button>

          <button
            onClick={onOpenCommand}
            className="flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="rounded bg-slate-900/90 px-1.5 py-0.5 text-[10px] text-slate-300 border border-slate-700">
              Ctrl K
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
