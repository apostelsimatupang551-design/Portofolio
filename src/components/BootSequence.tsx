import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  { status: 'OK', text: 'Initializing kernel modules & WebGL compositor...' },
  { status: 'OK', text: 'Mounting /dev/portfolio/apostel.fs (read-write)' },
  { status: 'OK', text: 'Establishing encrypted TLS 1.3 telemetry stream' },
  { status: 'OK', text: 'Hydrating Framer Motion 60fps physics engine' },
  { status: 'READY', text: 'System online. Launching interactive workspace...' },
];

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const timers: number[] = [];
    BOOT_LINES.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setVisibleCount(idx + 1);
      }, idx * 170);
      timers.push(t);
    });

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1150);
    timers.push(doneTimer);

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#06080d] px-6 font-mono"
      >
        <div className="w-full max-w-xl rounded-xl border border-slate-800/80 bg-[#0b101b] p-6 shadow-2xl shadow-cyan-500/10">
          <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-xs text-cyan-400">
              <Terminal className="h-4 w-4" />
              <span>BOOTLOADER v4.2 // ARCH-SYSTEMS</span>
            </div>
            <button
              onClick={onComplete}
              className="rounded border border-slate-700 px-2 py-0.5 text-[11px] text-slate-400 transition hover:border-cyan-400/60 hover:text-cyan-300"
            >
              [SKIP]
            </button>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            {BOOT_LINES.slice(0, visibleCount).map((line, i) => (
              <motion.div
                key={line.text}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-start gap-3"
              >
                <span
                  className={`shrink-0 font-semibold ${
                    line.status === 'READY' ? 'text-cyan-400' : 'text-emerald-400'
                  }`}
                >
                  [{line.status}]
                </span>
                <span className={i === BOOT_LINES.length - 1 ? 'text-slate-100' : 'text-slate-400'}>
                  {line.text}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${(visibleCount / BOOT_LINES.length) * 100}%` }}
              transition={{ duration: 0.2 }}
              className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
