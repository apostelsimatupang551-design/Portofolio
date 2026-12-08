import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, FileCode2, Terminal as TerminalIcon } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface InteractiveTerminalProps {
  onToggleMatrix: () => void;
}

interface LogEntry {
  id: number;
  command?: string;
  lines: { text: string; tone?: 'muted' | 'cyan' | 'emerald' | 'amber' | 'violet' | 'error' }[];
}

const QUICK_COMMANDS = ['help', 'neofetch', 'skills', 'projects', 'sudo hire', 'matrix', 'clear'];

const INITIAL_LOGS: LogEntry[] = [
  {
    id: 1,
    command: 'whoami && uptime',
    lines: [
      { text: `${PORTFOLIO_DATA.profile.name} — ${PORTFOLIO_DATA.profile.roles[0]}`, tone: 'cyan' },
      { text: `Location: ${PORTFOLIO_DATA.profile.location} | Load: 0.42, 0.38, 0.31 | SLA: 99.98%`, tone: 'emerald' },
      { text: 'Tip: Ketik "help" atau klik tombol command di bawah untuk mencoba terminal.', tone: 'muted' },
    ],
  },
];

const CODE_PREVIEW = `// src/config/engineer.ts
export const developer = {
  name: "${PORTFOLIO_DATA.profile.name}",
  handle: "${PORTFOLIO_DATA.profile.handle}",
  focus: ["Full-Stack", "Cloud Infra", "AppSec", "AI Agents"],
  stack: {
    frontend: ["React", "Next.js", "TypeScript", "Framer Motion"],
    backend: ["Go", "Node.js", "Rust", "PostgreSQL", "Redis"],
    infra: ["Kubernetes", "Docker", "Terraform", "Cloudflare"],
  },
  status: "${PORTFOLIO_DATA.profile.availability}",
  shipFastWithoutBreakingProd: true,
} as const;`;

export function InteractiveTerminal({ onToggleMatrix }: InteractiveTerminalProps) {
  const [activeTab, setActiveTab] = useState<'terminal' | 'code'>('terminal');
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [history, setHistory] = useState<string[]>(['whoami && uptime']);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [copiedCode, setCopiedCode] = useState(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, activeTab]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [rawCmd, ...prev]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setLogs([]);
      return;
    }

    let lines: LogEntry['lines'] = [];

    switch (cmd) {
      case 'help':
        lines = [
          { text: 'Available commands:', tone: 'cyan' },
          { text: '  whoami      -> Profil singkat & status ketersediaan', tone: 'muted' },
          { text: '  neofetch    -> Spesifikasi OS, editor, shell & stack', tone: 'muted' },
          { text: '  skills      -> Ringkasan keahlian teknis utama', tone: 'muted' },
          { text: '  projects    -> Daftar 4 proyek unggulan', tone: 'muted' },
          { text: '  contact     -> Email, GitHub, LinkedIn & SSH key', tone: 'muted' },
          { text: '  matrix      -> Toggle efek Matrix Rain latar belakang', tone: 'muted' },
          { text: '  sudo hire   -> Jalankan protokol rekrutmen cepat', tone: 'emerald' },
          { text: '  clear       -> Bersihkan layar terminal', tone: 'muted' },
        ];
        break;

      case 'whoami':
        lines = [
          { text: `${PORTFOLIO_DATA.profile.name} (${PORTFOLIO_DATA.profile.handle})`, tone: 'cyan' },
          { text: PORTFOLIO_DATA.profile.headline, tone: 'muted' },
          { text: `Status: ${PORTFOLIO_DATA.profile.availability}`, tone: 'emerald' },
        ];
        break;

      case 'neofetch':
        lines = [
          { text: `OS       : ${PORTFOLIO_DATA.neofetch.os}`, tone: 'cyan' },
          { text: `Shell    : ${PORTFOLIO_DATA.neofetch.shell}`, tone: 'muted' },
          { text: `Editor   : ${PORTFOLIO_DATA.neofetch.editor}`, tone: 'muted' },
          { text: `WM       : ${PORTFOLIO_DATA.neofetch.wm}`, tone: 'muted' },
          { text: `Langs    : ${PORTFOLIO_DATA.neofetch.languages}`, tone: 'emerald' },
          { text: `Fuel     : ${PORTFOLIO_DATA.neofetch.coffee}`, tone: 'amber' },
        ];
        break;

      case 'skills':
        lines = [
          { text: '[FRONTEND]   React, Next.js, TypeScript, Tailwind, Framer Motion', tone: 'cyan' },
          { text: '[BACKEND]    Go, Node.js, Rust, PostgreSQL, Redis, Kafka', tone: 'emerald' },
          { text: '[DEVOPS]     Kubernetes, Docker, Terraform, AWS, GitHub Actions', tone: 'violet' },
          { text: '[SEC & AI]   OWASP AppSec, OAuth2/OIDC, LLM Agents, pgvector', tone: 'amber' },
        ];
        break;

      case 'projects':
        lines = PORTFOLIO_DATA.projects.map((p) => ({
          text: `• [${p.status}] ${p.title} (${p.stack.slice(0, 3).join(', ')})`,
          tone: 'cyan' as const,
        }));
        break;

      case 'contact':
        lines = [
          { text: `Email    : ${PORTFOLIO_DATA.profile.email}`, tone: 'cyan' },
          { text: `GitHub   : ${PORTFOLIO_DATA.profile.github}`, tone: 'muted' },
          { text: `LinkedIn : ${PORTFOLIO_DATA.profile.linkedin}`, tone: 'muted' },
          { text: `SSH Key  : ${PORTFOLIO_DATA.profile.sshFingerprint}`, tone: 'emerald' },
        ];
        break;

      case 'matrix':
        onToggleMatrix();
        lines = [{ text: '[OK] Matrix Rain intensity toggled!', tone: 'emerald' }];
        break;

      case 'sudo hire':
      case 'sudo hire apostel':
        lines = [
          { text: '[sudo] password for recruiter: ********', tone: 'muted' },
          { text: '[ACCESS GRANTED] Deployment pipeline initialized!', tone: 'emerald' },
          { text: `Ready to build high-impact products together -> ${PORTFOLIO_DATA.profile.email}`, tone: 'cyan' },
        ];
        break;

      default:
        lines = [
          { text: `zsh: command not found: ${cmd}. Ketik "help" untuk daftar command.`, tone: 'error' },
        ];
    }

    setLogs((prev) => [...prev, { id: Date.now() + Math.random(), command: rawCmd, lines }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      if (history[nextIdx]) {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      if (nextIdx < 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx] ?? '');
      }
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(CODE_PREVIEW);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore clipboard errors in restricted environments
    }
  };

  const toneClass = (tone?: string) => {
    switch (tone) {
      case 'cyan':
        return 'text-cyan-300';
      case 'emerald':
        return 'text-emerald-400';
      case 'amber':
        return 'text-amber-300';
      case 'violet':
        return 'text-violet-300';
      case 'error':
        return 'text-rose-400';
      default:
        return 'text-slate-300';
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#090d16]/95 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
      {/* Window Titlebar */}
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0d1320] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 rounded-lg bg-[#060911] p-1 font-mono text-xs">
          <button
            onClick={() => setActiveTab('terminal')}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 transition ${
              activeTab === 'terminal'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <TerminalIcon className="h-3.5 w-3.5" />
            <span>zsh</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 transition ${
              activeTab === 'code'
                ? 'bg-violet-500/15 text-violet-300 border border-violet-400/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>engineer.ts</span>
          </button>
        </div>

        <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
          utf-8 • 60fps
        </span>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'terminal' ? (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            onClick={() => inputRef.current?.focus()}
            className="cursor-text p-4 font-mono text-xs sm:text-[13px]"
          >
            {/* Output area */}
            <div ref={scrollRef} className="h-64 space-y-3 overflow-y-auto pr-1">
              {logs.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.command && (
                    <div className="flex items-center gap-2 text-slate-200">
                      <span className="text-emerald-400">➜</span>
                      <span className="text-cyan-400">~</span>
                      <span>{entry.command}</span>
                    </div>
                  )}
                  <div className="space-y-0.5 pl-4">
                    {entry.lines.map((l, idx) => (
                      <div key={idx} className={`${toneClass(l.tone)} leading-relaxed`}>
                        {l.text}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Active input prompt */}
            <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2 border-t border-slate-800/80 pt-3">
              <span className="text-emerald-400">➜</span>
              <span className="text-cyan-400">~</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='Ketik command (mis. "neofetch", "sudo hire")...'
                className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
                aria-label="Interactive terminal input"
              />
            </form>

            {/* Quick command chips */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    executeCommand(cmd);
                  }}
                  className="rounded-md border border-slate-800 bg-[#0d1422] px-2 py-1 text-[11px] text-slate-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300"
                >
                  $ {cmd}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="code"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="relative p-4 font-mono text-xs sm:text-[13px]"
          >
            <button
              onClick={handleCopyCode}
              className="absolute right-4 top-4 flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedCode ? 'Copied' : 'Copy'}</span>
            </button>

            <div className="h-[322px] overflow-auto pr-2">
              {CODE_PREVIEW.split('\n').map((line, i) => (
                <div key={i} className="flex gap-4 leading-6 hover:bg-slate-800/30 rounded px-1">
                  <span className="w-5 shrink-0 select-none text-right text-slate-600">{i + 1}</span>
                  <span
                    className={
                      line.trim().startsWith('//')
                        ? 'text-slate-500 italic'
                        : line.includes('export const')
                          ? 'text-violet-300'
                          : line.includes(':')
                            ? 'text-cyan-200'
                            : 'text-slate-200'
                    }
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
