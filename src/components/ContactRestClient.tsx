import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, KeyRound, Mail, Send, TerminalSquare } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function ContactRestClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Full-Stack / Cloud Project');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
    }, 700);
  };

  const payloadPreview = JSON.stringify(
    {
      endpoint: 'POST https://api.apostel.dev/v1/contact',
      headers: {
        'Content-Type': 'application/json',
        'X-Client-Origin': 'portfolio-web',
      },
      body: {
        sender: name || 'recruiter_or_founder',
        replyTo: email || 'you@company.com',
        intent: topic,
        message: message || 'Let us build something fast & scalable.',
      },
    },
    null,
    2
  );

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10"
      >
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
          <TerminalSquare className="h-3.5 w-3.5" />
          <span>REST API CLIENT // POST /v1/contact</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Initialize a <span className="text-cyan-400">Connection</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form Side */}
        <SpotlightCard className="p-6 lg:col-span-6">
          <form onSubmit={handleSend} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs text-slate-400">
                  sender.name *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status === 'sent') setStatus('idle');
                  }}
                  placeholder="Alex / Tech Lead"
                  className="w-full rounded-xl border border-slate-800 bg-[#060911] px-3.5 py-2.5 font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-xs text-slate-400">
                  sender.email *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'sent') setStatus('idle');
                  }}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-slate-800 bg-[#060911] px-3.5 py-2.5 font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-slate-400">
                request.intent
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-[#060911] px-3.5 py-2.5 font-mono text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
              >
                <option>Full-Stack / Cloud Project</option>
                <option>Full-Time Engineering Role</option>
                <option>Security Audit &amp; DevOps Consulting</option>
                <option>Open Source Collaboration</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-slate-400">
                payload.message *
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status === 'sent') setStatus('idle');
                }}
                placeholder="Ceritakan project, timeline, atau role yang sedang Anda cari..."
                className="w-full rounded-xl border border-slate-800 bg-[#060911] px-3.5 py-2.5 font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-2.5 font-mono text-xs font-bold text-slate-950 transition hover:brightness-110 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>
                  {status === 'sending'
                    ? 'Dispatching...'
                    : status === 'sent'
                      ? '200 OK — Payload Sent!'
                      : 'Execute POST Request'}
                </span>
              </button>

              <a
                href={`mailto:${PORTFOLIO_DATA.profile.email}?subject=${encodeURIComponent(topic)}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-cyan-300"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Open Mail Client</span>
              </a>
            </div>
          </form>
        </SpotlightCard>

        {/* Live JSON Payload + Direct Keys */}
        <div className="space-y-4 lg:col-span-6">
          <SpotlightCard className="p-5" accentColor="rgba(16, 185, 129, 0.14)">
            <div className="mb-3 flex items-center justify-between font-mono text-xs">
              <span className="text-emerald-400">LIVE_PAYLOAD_PREVIEW.json</span>
              <span
                className={`rounded px-2 py-0.5 text-[10px] ${
                  status === 'sent'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {status === 'sent' ? 'HTTP/1.1 200 OK (34ms)' : 'READY'}
              </span>
            </div>

            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-[#060911] p-4 font-mono text-[11px] leading-relaxed text-cyan-200">
              <code>{payloadPreview}</code>
            </pre>
          </SpotlightCard>

          {/* Direct Copy Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              onClick={() => handleCopy('email', PORTFOLIO_DATA.profile.email)}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0b1019] p-4 text-left transition hover:border-cyan-400/50"
            >
              <div>
                <div className="font-mono text-[10px] uppercase text-slate-500">Direct Email</div>
                <div className="mt-0.5 font-mono text-xs text-slate-200">
                  {PORTFOLIO_DATA.profile.email}
                </div>
              </div>
              {copiedField === 'email' ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 text-slate-500" />
              )}
            </button>

            <button
              onClick={() => handleCopy('ssh', PORTFOLIO_DATA.profile.sshFingerprint)}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0b1019] p-4 text-left transition hover:border-emerald-400/50"
            >
              <div className="min-w-0 pr-2">
                <div className="font-mono text-[10px] uppercase text-slate-500 flex items-center gap-1">
                  <KeyRound className="h-3 w-3 text-emerald-400" />
                  <span>PGP / SSH Key</span>
                </div>
                <div className="mt-0.5 truncate font-mono text-xs text-slate-200">
                  {PORTFOLIO_DATA.profile.sshFingerprint}
                </div>
              </div>
              {copiedField === 'ssh' ? (
                <Check className="h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-slate-500" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
