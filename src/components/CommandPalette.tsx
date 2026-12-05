import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  FolderGit2,
  GitBranch,
  Home,
  Layers,
  Mail,
  Monitor,
  Search,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleMatrix: () => void;
  onToggleCrt: () => void;
}

interface ActionItem {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onToggleMatrix,
  onToggleCrt,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const actions: ActionItem[] = useMemo(
    () => [
      {
        id: 'home',
        label: 'Go to ~/home (Command Center)',
        hint: 'Jump',
        icon: <Home className="h-4 w-4 text-cyan-400" />,
        run: () => {
          document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'stack',
        label: 'Inspect ./stack & System Topology',
        hint: 'Jump',
        icon: <Layers className="h-4 w-4 text-emerald-400" />,
        run: () => {
          document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'projects',
        label: 'Browse ./projects (Featured Builds)',
        hint: 'Jump',
        icon: <FolderGit2 className="h-4 w-4 text-cyan-400" />,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'experience',
        label: 'Read git_log (Career History)',
        hint: 'Jump',
        icon: <GitBranch className="h-4 w-4 text-violet-400" />,
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'contact',
        label: 'Open POST /v1/contact',
        hint: 'Jump',
        icon: <Mail className="h-4 w-4 text-amber-400" />,
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'matrix',
        label: 'Toggle Matrix Code Rain Boost',
        hint: 'Effect',
        icon: <Sparkles className="h-4 w-4 text-emerald-400" />,
        run: () => {
          onToggleMatrix();
          onClose();
        },
      },
      {
        id: 'crt',
        label: 'Toggle Retro CRT Scanlines',
        hint: 'Effect',
        icon: <Monitor className="h-4 w-4 text-cyan-400" />,
        run: () => {
          onToggleCrt();
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PORTFOLIO_DATA.profile.email})`,
        hint: 'Clipboard',
        icon: <Copy className="h-4 w-4 text-slate-300" />,
        run: () => {
          navigator.clipboard?.writeText(PORTFOLIO_DATA.profile.email).catch(() => {});
          onClose();
        },
      },
    ],
    [onClose, onToggleCrt, onToggleMatrix]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, filtered, onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-[#0b1019] shadow-2xl shadow-cyan-500/20"
          >
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
              <Search className="h-4 w-4 text-cyan-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent font-mono text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
              <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center font-mono text-xs text-slate-500">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={item.run}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left font-mono text-xs transition ${
                      idx === activeIndex
                        ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/30'
                        : 'text-slate-300 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    <span className="text-[10px] uppercase text-slate-500">{item.hint}</span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
