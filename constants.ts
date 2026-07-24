import { ProductData } from './types';

const GITHUB = 'https://github.com/OrionArchitekton/engram';
const VIDEO = 'https://youtu.be/MWBz4cQEByc';
// Temporary hackathon demo instance. EPHEMERAL: slated for teardown after Qwen
// judging (~2026-08-07). The page anchors proof on the repo and video, never on
// this URL; it is surfaced only as a tertiary, clearly-temporary link.
const LIVE = 'https://engram.orionbot.online';

/**
 * Single source of truth for the Engram microsite.
 *
 * All claims are GROUNDED in the real project repo (README.md, mcp/, engine/,
 * lib/, and the passing test suite) as of 2026-07-24. Engram is an MCP server:
 * a memory backend any MCP-capable agent can adopt. Built for the Qwen Cloud
 * Global AI Hackathon 2026 (Track 1: MemoryAgent).
 *
 * Competition status is HONEST: submitted, judging in progress. Never state a
 * placement or win here; the announcement has not made one. The "67 unit tests"
 * claim is verified by running the suite locally (6 files, 67 passed, zero
 * network). No latency, accuracy, adoption, or benchmark numbers are invented.
 */
export const PRODUCT_DATA: ProductData = {
  name: 'Engram',
  tagline:
    'A memory engine for AI agents: typed memories, budget-bounded recall, timely forgetting, and contradiction adjudication.',
  credibility:
    'Open source (MIT) · TypeScript · 67 unit tests across 6 files, all green · Qwen Cloud Global AI Hackathon 2026 (Track 1: MemoryAgent), judging in progress.',
  canonical: 'https://www.danmercede.com/works/engram/',
  metaDescription:
    'A memory engine for AI agents: typed memories, budget-bounded recall under a hard token budget, timely forgetting, and contradiction adjudication. An MCP server any agent can adopt as its long-term memory backend. MIT.',

  problem: {
    heading: 'The problem',
    body:
      'Agents forget everything between sessions, or paper over it by stuffing the whole chat history into context. Cost then grows without bound, stale facts linger, and contradictory facts coexist silently. Engram treats memory as an engineering problem in the three parts most memory demos skip: selection (what is worth recalling this turn under a hard token budget), forgetting (what should stop being recalled, and when), and truth maintenance (what happens when new information conflicts with old).',
  },

  whatItDoes: {
    heading: 'What Engram does',
    body:
      'Engram stores typed memories (preference, fact, skill, episode), each with its own decay half-life, and an LLM scores importance at write time so low scorers are observed but never stored. Recall ranks active memories by a blend of embedding similarity, retention, importance, and access frequency, then greedily packs them under a hard token budget. Forgetting is Ebbinghaus-style: below a retention floor a memory is marked decayed, excluded from recall but never deleted, so the audit trail survives. When new information conflicts with old, the nearest active memories are adjudicated with strict JSON and fail-safe parsing that never supersedes on a parse error. A live memory board surfaces every engine decision, and the same engine is exposed over the Model Context Protocol as a memory backend any agent can adopt.',
  },

  cta: {
    primaryLabel: 'View on GitHub',
    primaryUrl: GITHUB,
    secondaryLabel: 'Watch the demo',
    secondaryUrl: VIDEO,
  },

  quickstart: {
    heading: 'Quickstart',
    intro:
      'Engram is an MCP server: point any MCP-capable agent at it and get a long-term memory backend instead of dumping raw history into context. Node with pnpm; the unit tests run with no network and no API key.',
    blocks: [
      {
        title: 'Clone and install',
        command: [
          'git clone https://github.com/OrionArchitekton/engram',
          'cd engram',
          'pnpm install',
        ].join('\n'),
      },
      {
        title: 'Add your Qwen Cloud key',
        note: 'Copy the example env and set your DashScope key.',
        command: 'cp .env.example .env.local',
      },
      {
        title: 'Run the memory board',
        note: 'Watch every engine decision live: recalled, stored, not stored, superseded, decayed.',
        command: 'pnpm dev   # http://localhost:3000',
      },
      {
        title: 'Adopt it as a memory backend',
        note: 'Run the MCP server over stdio and point any MCP-capable agent at it.',
        command: 'pnpm mcp',
      },
      {
        title: 'Run the unit tests',
        note: '67 tests, no network, no API key.',
        command: 'pnpm test',
      },
    ],
  },

  // Operative surfaces verified against the repo package.json scripts, mcp/, and tests/.
  commands: [
    {
      name: 'pnpm dev',
      description:
        'The memory board: write memories, run recall under a budget, and watch every engine decision (recalled, stored, not stored with score, superseded, decayed).',
    },
    {
      name: 'pnpm mcp',
      description:
        'Runs the MCP server over stdio, exposing engram_remember, engram_recall, and engram_list so any MCP-capable agent can adopt Engram as its long-term memory backend.',
    },
    {
      name: 'pnpm test',
      description:
        '67 unit tests across 6 files: the Qwen client, retrieval, consolidation, the store, the MCP tools, and contradiction handling, with zero network calls.',
    },
    {
      name: 'engram_remember / engram_recall / engram_list',
      description:
        'The three MCP tools an adopting agent calls: write a typed memory, recall the best memories packed under a hard token budget, and list what is currently retained.',
    },
  ],

  demo: {
    heading: 'How it works',
    intro:
      'Every write, recall, forget, and conflict is an engine decision you can see. The model scores and adjudicates; deterministic rules pack the budget and gate the outcome.',
    lines: [
      { kind: 'comment', text: '# 1. Write a memory. An LLM scores importance at write time' },
      { kind: 'command', text: 'remember("I prefer dark mode", type=preference)' },
      { kind: 'output', text: 'Stored · type preference · importance above the floor', tone: 'muted' },
      { kind: 'output', text: '' },
      { kind: 'comment', text: '# 2. Low-importance chatter is observed but never stored' },
      { kind: 'output', text: 'Not stored · importance below the floor', tone: 'muted' },
      { kind: 'output', text: '' },
      { kind: 'comment', text: '# 3. Recall packs the best memories under a hard token budget' },
      { kind: 'output', text: 'Recall · ranked by similarity, retention, importance, access', tone: 'muted' },
      { kind: 'output', text: 'Packed under the 800-token budget · budget never exceeded', tone: 'ok' },
      { kind: 'output', text: '' },
      { kind: 'comment', text: '# 4. Old memories decay. Below the floor they stop being recalled' },
      { kind: 'output', text: 'Decayed · excluded from recall, never deleted', tone: 'muted' },
      { kind: 'output', text: '' },
      { kind: 'comment', text: '# 5. A new fact that conflicts with an old one is adjudicated' },
      { kind: 'output', text: 'Contradiction · prior memory superseded, pointer kept', tone: 'ok' },
    ],
  },

  differentiators: {
    heading: 'Why it is different',
    points: [
      {
        title: 'Memory as an engineering problem',
        body:
          'Most memory demos stop at storing and fetching text. Engram takes on the three parts they skip: selection under a hard budget, timely forgetting, and truth maintenance when facts conflict. Those are the parts that decide whether an agent stays cheap, current, and consistent over time.',
      },
      {
        title: 'Budget-bounded recall',
        body:
          'Active memories are ranked by a blend of embedding similarity, retention, importance, and access frequency, then greedily packed under a hard token budget. The packer provably never exceeds the budget, which is property-tested rather than asserted, so recall cost has a ceiling instead of growing with history.',
      },
      {
        title: 'Timely forgetting, never deletion',
        body:
          'Retention decays Ebbinghaus-style. Below a floor a memory is marked decayed and drops out of recall, but it is never deleted, so the audit trail of what the agent once knew survives. Forgetting here means stops being recalled, not lost.',
      },
      {
        title: 'Contradiction adjudication, fail-safe',
        body:
          'When new information conflicts with old, the nearest active memories are adjudicated with strict JSON at temperature zero. The parser is fail-safe: on a parse error it never supersedes an existing memory. Conflicts resolve to a superseded marker with a pointer to the replacement, not a silent overwrite.',
      },
      {
        title: 'Adopt it as a memory backend over MCP',
        body:
          'The same engine is exposed over the Model Context Protocol. Any MCP-capable agent points at the Engram server and gets engram_remember, engram_recall, and engram_list, with budget-bounded recall, decay, and contradiction handling included, instead of dumping raw history into its context window.',
      },
    ],
  },

  links: [
    { label: 'GitHub repository', url: GITHUB, primary: true },
    { label: 'Demo video', url: VIDEO, primary: true },
    { label: 'Try the demo instance (temporary)', url: LIVE },
    { label: 'Dan Mercede', url: 'https://www.danmercede.com' },
  ],

  footerNote:
    'MIT licensed. Built by Dan Mercede. Submitted to the Qwen Cloud Global AI Hackathon 2026 (Track 1: MemoryAgent); judging in progress.',
};
