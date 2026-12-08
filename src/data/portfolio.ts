export interface SkillItem {
  name: string;
  tag: string;
  level: number; // 0 - 100
  category: 'frontend' | 'backend' | 'devops' | 'security_ai';
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: 'Full-Stack' | 'DevOps / Infra' | 'AI / ML' | 'Cybersecurity';
  status: 'PROD' | 'OSS' | 'LAB';
  summary: string;
  description: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  architectureFlow: string[];
  codeLang: string;
  codeSnippet: string;
  repoUrl: string;
  liveUrl: string;
  accent: 'cyan' | 'emerald' | 'amber' | 'violet';
}

export interface ExperienceCommit {
  hash: string;
  branch: string;
  date: string;
  role: string;
  company: string;
  location: string;
  type: 'FULL-TIME' | 'FREELANCE' | 'INTERNSHIP';
  highlights: string[];
  diffAdded: number;
  diffRemoved: number;
  stack: string[];
}

/**
 * =========================================================================
 * CENTRALIZED PORTFOLIO DATA CONFIG
 * Edit objek `PORTFOLIO_DATA` di bawah ini untuk mengganti profil,
 * project, pengalaman, dan link Anda dengan cepat.
 * =========================================================================
 */
export const PORTFOLIO_DATA = {
  profile: {
    name: 'Apostel Mangara Simatupang',
    handle: 'apostel@arch-dev',
    domain: 'apostel.dev',
    headline: 'Engineering resilient systems, high-craft interfaces & automated cloud infra.',
    bio: 'Software & Systems Engineer yang fokus membangun web application berperforma tinggi, arsitektur microservices yang scalable, serta tooling developer modern dengan sentuhan keamanan siber.',
    location: 'Jakarta, Indonesia (UTC+7)',
    availability: 'OPEN_FOR_OPPORTUNITIES',
    roles: [
      'Full-Stack Systems Engineer',
      'Cloud & DevOps Architect',
      'Security-First Builder',
      'AI Workflow Developer',
    ],
    email: 'apostelsimatupang551@gmail.com',
    github: 'https://github.com/apostelsimatupang551-design',
    linkedin: 'https://linkedin.com/in/apostel-mangara-simatupang',
    discord: 'apostel.dev#0404',
    sshFingerprint: 'SHA256:9xK4mP2vQ8nL7wZ1bR5tY6uH3jF0cE',
  },

  telemetry: [
    { label: 'SYSTEM UPTIME', value: '99.98%', sub: 'last 365d SLA' },
    { label: 'GIT COMMITS', value: '2,418', sub: 'contributions / yr' },
    { label: 'P95 LATENCY', value: '38 ms', sub: 'edge API median' },
    { label: 'DEPLOYMENTS', value: '340+', sub: 'zero-downtime CI' },
  ],

  neofetch: {
    os: 'Arch Linux x86_64 (Kernel 6.12)',
    host: 'ThinkPad X1 Carbon / Cloud Lab',
    shell: 'zsh 5.9 + tmux + starship',
    editor: 'Neovim (LazyVim) + VS Code',
    wm: 'Hyprland (Wayland)',
    terminal: 'Ghostty + JetBrains Mono',
    languages: 'TypeScript, Go, Rust, Python, SQL',
    coffee: 'Arabica V60 — 3 cups/day',
  },

  skills: [
    // Frontend
    { name: 'React / Next.js', tag: 'v15 App Router', level: 96, category: 'frontend' },
    { name: 'TypeScript', tag: 'Strict Mode', level: 95, category: 'frontend' },
    { name: 'Tailwind CSS', tag: 'Design Systems', level: 94, category: 'frontend' },
    { name: 'Framer Motion', tag: '60fps Physics', level: 90, category: 'frontend' },
    { name: 'Three.js / WebGL', tag: 'Interactive 3D', level: 80, category: 'frontend' },

    // Backend & Systems
    { name: 'Go (Golang)', tag: 'gRPC / Fiber', level: 91, category: 'backend' },
    { name: 'Node.js / Bun', tag: 'High I/O APIs', level: 94, category: 'backend' },
    { name: 'PostgreSQL', tag: 'Partition & Tuning', level: 89, category: 'backend' },
    { name: 'Redis / Kafka', tag: 'PubSub & Streams', level: 86, category: 'backend' },
    { name: 'Rust', tag: 'CLI & WASM', level: 78, category: 'backend' },

    // DevOps & Cloud
    { name: 'Docker & K8s', tag: 'Helm / ArgoCD', level: 88, category: 'devops' },
    { name: 'Terraform', tag: 'IaC Multi-Env', level: 85, category: 'devops' },
    { name: 'GitHub Actions', tag: 'CI/CD Pipelines', level: 92, category: 'devops' },
    { name: 'Cloudflare / AWS', tag: 'Edge & VPC', level: 87, category: 'devops' },
    { name: 'Prometheus + Grafana', tag: 'Observability', level: 84, category: 'devops' },

    // Security & AI
    { name: 'LLM Agents & RAG', tag: 'Vector + Tooling', level: 89, category: 'security_ai' },
    { name: 'OAuth2 / OIDC / JWT', tag: 'Zero-Trust Auth', level: 90, category: 'security_ai' },
    { name: 'AppSec / OWASP', tag: 'SAST & Pentest', level: 83, category: 'security_ai' },
    { name: 'Python FastAPI', tag: 'ML Inference API', level: 88, category: 'security_ai' },
  ] as SkillItem[],

  projects: [
    {
      id: 'kube-pulse',
      title: 'KubePulse — Realtime Cluster Telemetry',
      slug: 'kubepulse',
      category: 'DevOps / Infra',
      status: 'PROD',
      summary:
        'Dashboard observabilitas Kubernetes berbasis eBPF dengan streaming metrik sub-detik, deteksi anomali pod otomatis, dan CLI analyzer.',
      description:
        'Dibangun untuk tim SRE agar dapat melacak spike memory, latency antar-pod, dan crashloop secara real-time tanpa overhead agent berat. Menggunakan Go collector + WebSocket binary stream ke UI React.',
      metrics: [
        { label: 'Throughput', value: '120k events/s' },
        { label: 'UI Frame', value: '60 FPS' },
        { label: 'Memory Overhead', value: '< 28 MB' },
      ],
      stack: ['Go', 'eBPF', 'React', 'WebSockets', 'ClickHouse', 'Docker'],
      architectureFlow: [
        'eBPF Kernel Probe',
        'Go Stream Collector',
        'ClickHouse TSDB',
        'WS Binary Gateway',
        'React Telemetry HUD',
      ],
      codeLang: 'go',
      codeSnippet: `// Stream kernel pod metrics over zero-alloc ring buffer
func (c *Collector) StreamPods(ctx context.Context, out chan<- PodMetric) error {
    ticker := time.NewTicker(250 * time.Millisecond)
    defer ticker.Stop()

    for {
        select {
        case <-ctx.Done():
            return ctx.Err()
        case <-ticker.C:
            snapshot := c.ebpfRing.ReadBatch(1024)
            out <- aggregateLatencyP95(snapshot)
        }
    }
}`,
      repoUrl: 'https://github.com/apostelsimatupang551-design/kubepulse',
      liveUrl: 'https://kubepulse.apostel.dev',
      accent: 'cyan',
    },
    {
      id: 'sentinel-waf',
      title: 'SentinelGate — Edge AI WAF & Rate Limiter',
      slug: 'sentinelgate',
      category: 'Cybersecurity',
      status: 'OSS',
      summary:
        'Reverse proxy & Web Application Firewall ringan berbasis Rust dengan sliding-window rate limiter terdistribusi dan deteksi payload SQLi/XSS.',
      description:
        'Menangani mitigasi L7 DDoS, bot fingerprinting, serta inspeksi header secara asinkron di edge node sebelum request menyentuh origin service.',
      metrics: [
        { label: 'Added Latency', value: '1.4 ms' },
        { label: 'Blocked Threats', value: '4.2M / mo' },
        { label: 'GitHub Stars', value: '1.8k ★' },
      ],
      stack: ['Rust', 'Tokio', 'Redis Lua', 'Cloudflare Workers', 'TypeScript'],
      architectureFlow: [
        'Incoming TLS Request',
        'Rust Signature Engine',
        'Redis Token Bucket',
        'Anomaly Classifier',
        'Upstream Origin',
      ],
      codeLang: 'rust',
      codeSnippet: `pub async fn inspect_request(req: &HttpRequest, limiter: &RedisLimiter) -> Verdict {
    if signature::matches_sqli_or_xss(req.uri(), req.body_preview()) {
        return Verdict::Drop { reason: "WAF_RULE_403", score: 0.99 };
    }
    match limiter.consume(&req.client_fingerprint(), 1).await {
        Ok(remaining) if remaining > 0 => Verdict::Allow,
        _ => Verdict::Throttle { retry_after_ms: 1500 },
    }
}`,
      repoUrl: 'https://github.com/apostelsimatupang551-design/sentinelgate',
      liveUrl: 'https://sentinel.apostel.dev',
      accent: 'emerald',
    },
    {
      id: 'neural-repo',
      title: 'RepoPilot — Multi-Agent Codebase Navigator',
      slug: 'repopilot',
      category: 'AI / ML',
      status: 'PROD',
      summary:
        'Asisten arsitektur kode berbasis AST + Vector Graph yang mampu memetakan dependency antar modul dan membuat PR review otomatis.',
      description:
        'Menggabungkan Tree-sitter AST chunking dengan hybrid BM25 + semantic embeddings untuk menjawab pertanyaan codebase berskala ratusan ribu baris dengan sitasi baris kode akurat.',
      metrics: [
        { label: 'Context Recall', value: '94.6%' },
        { label: 'Index Speed', value: '18k LOC/s' },
        { label: 'Active Devs', value: '3,400+' },
      ],
      stack: ['Next.js', 'Python', 'FastAPI', 'pgvector', 'Tree-sitter', 'Tailwind'],
      architectureFlow: [
        'Git Webhook',
        'Tree-sitter AST Parser',
        'pgvector Hybrid Index',
        'Agent Planner',
        'Interactive Diff UI',
      ],
      codeLang: 'typescript',
      codeSnippet: `export async function queryCodeGraph(repoId: string, prompt: string) {
  const [semantic, lexical] = await Promise.all([
    vectorStore.search(repoId, prompt, { topK: 12 }),
    astIndex.bm25(repoId, extractSymbols(prompt)),
  ]);
  return rerankWithGraphEdges(semantic, lexical, { maxTokens: 6000 });
}`,
      repoUrl: 'https://github.com/apostelsimatupang551-design/repopilot',
      liveUrl: 'https://repopilot.apostel.dev',
      accent: 'violet',
    },
    {
      id: 'nexus-pay',
      title: 'NexusLedger — Idempotent Payment Core',
      slug: 'nexusledger',
      category: 'Full-Stack',
      status: 'LAB',
      summary:
        'Sistem double-entry ledger real-time untuk micro-transactions dengan jaminan idempotency, webhook retry queue, dan audit trail kriptografis.',
      description:
        'Dirancang untuk mencegah race condition pada transaksi konkuren tinggi menggunakan PostgreSQL serializable isolation + outbox pattern.',
      metrics: [
        { label: 'Consistency', value: '100% ACID' },
        { label: 'Peak TPS', value: '2,800 TPS' },
        { label: 'Reconcile Drift', value: '0.00%' },
      ],
      stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Kafka', 'Next.js', 'Prisma'],
      architectureFlow: [
        'Idempotency Key',
        'Ledger Lock Manager',
        'Double-Entry Tx',
        'Transactional Outbox',
        'Webhook Dispatcher',
      ],
      codeLang: 'typescript',
      codeSnippet: `await db.transaction(async (tx) => {
  const existing = await tx.findByIdempotencyKey(cmd.idempotencyKey);
  if (existing) return existing;

  await tx.appendEntries([
    { accountId: cmd.from, delta: -cmd.amount },
    { accountId: cmd.to, delta: +cmd.amount },
  ]);
  await tx.enqueueOutbox('ledger.settled', cmd);
});`,
      repoUrl: 'https://github.com/apostelsimatupang551-design/nexusledger',
      liveUrl: 'https://ledger.apostel.dev',
      accent: 'amber',
    },
  ] as ProjectItem[],

  experiences: [
    {
      hash: 'a8f3d19',
      branch: 'HEAD -> main, tag: v3.2',
      date: '2024 — Present',
      role: 'Senior Full-Stack & Platform Engineer',
      company: 'AwanScale Cloud Labs',
      location: 'Jakarta (Hybrid)',
      type: 'FULL-TIME',
      highlights: [
        'Merancang ulang control plane deployment menggunakan Go + Kubernetes Operator, memangkas waktu provisioning dari 9 menit menjadi 42 detik.',
        'Membangun dashboard developer console Next.js + WebSockets dengan animasi 60fps untuk memantau 1.200+ container aktif.',
        'Menerapkan zero-trust RBAC & automated SAST/DAST gate di GitHub Actions, menurunkan temuan vulnerability kritis hingga 92%.',
      ],
      diffAdded: 4820,
      diffRemoved: 1390,
      stack: ['Go', 'TypeScript', 'Next.js', 'Kubernetes', 'Terraform'],
    },
    {
      hash: '7c21e04',
      branch: 'feat/edge-runtime',
      date: '2022 — 2024',
      role: 'Software Engineer (Full-Stack)',
      company: 'FinFlow Digital Nusantara',
      location: 'Jakarta, ID',
      type: 'FULL-TIME',
      highlights: [
        'Mengembangkan API gateway pembayaran & sistem rekonsiliasi transaksi harian untuk 180k+ merchant aktif.',
        'Mengoptimasi query PostgreSQL dan caching Redis multi-tier sehingga p95 API latency turun dari 290ms menjadi 48ms.',
        'Memimpin migrasi design system internal ke React + Tailwind + Framer Motion.',
      ],
      diffAdded: 3640,
      diffRemoved: 980,
      stack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    },
    {
      hash: '3b90c51',
      branch: 'origin/security-lab',
      date: '2021 — 2022',
      role: 'Backend & Security Engineer',
      company: 'CyberGuard Studio',
      location: 'Remote',
      type: 'FREELANCE',
      highlights: [
        'Membangun scanner kerentanan API otomatis berbasis Python & CLI reporting untuk audit klien enterprise.',
        'Mengimplementasikan autentikasi OAuth2 PKCE + hardware key WebAuthn pada portal internal.',
      ],
      diffAdded: 1940,
      diffRemoved: 410,
      stack: ['Python', 'FastAPI', 'Rust', 'WebAuthn', 'Linux'],
    },
  ] as ExperienceCommit[],

  certifications: [
    { code: 'CKA', title: 'Certified Kubernetes Administrator', issuer: 'CNCF', year: '2025' },
    { code: 'AWS-SAP', title: 'AWS Solutions Architect', issuer: 'Amazon Web Services', year: '2024' },
    { code: 'OSCP-PREP', title: 'Top 2% TryHackMe / HackTheBox', issuer: 'Security CTF', year: '2024' },
    { code: 'OSS', title: '20+ Merged PRs in Open Source', issuer: 'GitHub Community', year: '2025' },
  ],
};
