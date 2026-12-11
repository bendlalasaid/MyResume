export const links = {
  github: 'https://github.com/bendlalasaid',
  x: 'https://x.com/Benzaid_Said_',
  email: 'mailto:hello@bendlala.com',
  website: 'https://bendlala.com',
  resume: '/Said_Bendlala_Resume.pdf',
  habitat: 'https://www.linkedin.com/company/habitat-ai-inc/',
  turso: 'https://github.com/tursodatabase/turso',
  turso6559: 'https://github.com/tursodatabase/turso/pull/6559',
  turso6583: 'https://github.com/tursodatabase/turso/pull/6583',
  turso6662: 'https://github.com/tursodatabase/turso/pull/6662',
  tursoChallenge: 'https://algora.io/challenges/turso',
  insforge: 'https://github.com/InsForge/InsForge',
  insforge948: 'https://github.com/InsForge/InsForge/pull/948',
  insforge984: 'https://github.com/InsForge/InsForge/pull/984',
  insforge871: 'https://github.com/InsForge/InsForge/pull/871',
  insforgeKotlin8: 'https://github.com/InsForge/insforge-kotlin/pull/8',
  insforgePost: 'https://insforge.dev/blog/insforge-pr-hackathon',
  holler: 'https://holer-sifaw23s-projects.vercel.app/',
} as const;

export const summary =
  'Full-stack engineer. AI-native development, model evaluation, open source.';

export const location = 'Remote (GMT+1)';

export type AiItem = {
  title: string;
  text: string;
};

export const aiWorkflow: AiItem[] = [
  {
    title: 'Daily workflow',
    text: 'OpenCode is my main coding agent for exploration, debugging, implementation, refactoring, and tests. I also use Codex, DeepSeek, GLM, and local models.',
  },
  {
    title: 'Tool choice',
    text: 'I prefer OpenCode over Codex because I can switch models and providers inside one workflow, instead of being tied to one ecosystem.',
  },
  {
    title: 'Model choice',
    text: 'DeepSeek and GLM are close on coding quality; GLM has been better for some security-focused work. I choose by task, not by leaderboard.',
  },
  {
    title: 'How I test',
    text: 'I compare models on real repo tasks: reasoning, code quality, accuracy, consistency, speed, and cost. I trust real failures more than benchmarks.',
  },
];

export const localAI: string[] = [
  'Run local language models on an NVIDIA RTX 5090.',
  'Use Magnitude, an open-source inference engine, to run larger open-weight models through expert streaming and RAM/SSD offloading.',
  'Integrate local models into OpenCode for AI-assisted development and everyday workflows.',
  'Test DeepSeek, GLM, Inkling, Qwen, and other open-weight models across reasoning quality, coding performance, generation speed, memory usage, and hardware limits.',
  'Use local models for everyday development, research, search, and routine tasks; reserve hosted models for harder work. This cut paid API usage and saved hundreds of dollars.',
];

export type WorkPoint = {
  label: string;
  href: string;
  text: string;
};

export type WorkNote = {
  label: string;
  href: string;
  before?: string;
  after?: string;
};

export type WorkItem = {
  title: string;
  href?: string;
  period: string;
  description?: string;
  points?: WorkPoint[];
  note?: WorkNote;
  stack?: string;
};

export const workItems: WorkItem[] = [
  {
    title: 'Habitat Inc.',
    href: links.habitat,
    period: 'Nov 2025 to Jul 2026',
    description:
      'Software engineering task author. Wrote coding tasks from merged PRs across 8+ codebases, including rust-analyzer, Airflow, and TiDB. Each task had a spec, golden patch, and hidden tests. Ran frontier models on the tasks, read failures, and tuned scope and hints to 0–50% pass rates.',
    stack: 'Python, TypeScript, Go, Rust, C++.',
  },
  {
    title: 'Turso',
    href: links.turso,
    period: 'open source, 2026',
    description: 'Three merged pull requests in the Rust SQLite engine.',
    points: [
      {
        label: 'PR #6583',
        href: links.turso6583,
        text: 'Fixed WAL savepoint rollback corruption after a cache spill.',
      },
      {
        label: 'PR #6559',
        href: links.turso6559,
        text: 'Added simulator checks for table contents after a `REOPEN_DATABASE` fault.',
      },
      {
        label: 'PR #6662',
        href: links.turso6662,
        text: 'Fixed SQLite compatibility for date and time whitespace and extreme `substr()` values.',
      },
    ],
    note: {
      label: 'Turso Challenge',
      href: links.tursoChallenge,
      after: ': 7th place, $200 bounty.',
    },
  },
  {
    title: 'InsForge',
    href: links.insforge,
    period: 'open source, Mar 2026',
    description:
      'Four merged pull requests across the dashboard and Kotlin SDK.',
    points: [
      {
        label: 'PR #948',
        href: links.insforge948,
        text: 'Added upload, download, edit, and delete to edge functions.',
      },
      {
        label: 'PR #984',
        href: links.insforge984,
        text: 'Added configurable API rate limits.',
      },
      {
        label: 'PR #871',
        href: links.insforge871,
        text: 'Added secret reveal and copy controls.',
      },
      {
        label: 'PR #8',
        href: links.insforgeKotlin8,
        text: 'Fixed realtime connection races and stale listeners in the Kotlin SDK.',
      },
    ],
    note: {
      label: '3rd on the InsForge PR Hackathon leaderboard',
      href: links.insforgePost,
      after: '.',
    },
  },
  {
    title: 'Holler',
    href: links.holler,
    period: '2024',
    description:
      'Pre-launch marketing site and waitlist for a creator platform offering paid 3-minute video calls with fans.',
    stack: 'React, TypeScript, Vite, Tailwind CSS, Motion.',
  },
  {
    title: 'Verent Protocol',
    period: '2022 to 2025',
    description:
      'Founder. Built a peer-to-peer hardware rental platform on Solana: React/Next.js frontend, Node/FastAPI services, PostgreSQL, and Anchor programs. Owned architecture, frontend, backend, and on-chain code, with a focus on account safety and upgrade paths.',
    stack: 'React, Next.js, Node.js, FastAPI, PostgreSQL, Anchor.',
  },
  {
    title: 'Freelance',
    period: '2019 to 2022',
    description:
      'Built production web apps for e-commerce, SaaS, and fintech clients in React, Node.js, and PostgreSQL. Also built Dune dashboards for DePIN and Solana metrics: 28,400+ queries run, 12 dashboards shipped.',
    stack: 'React, Node.js, PostgreSQL.',
  },
];
