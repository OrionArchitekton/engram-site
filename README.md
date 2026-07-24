# engram-site

Vite/React microsite for the `Engram` project page at
`https://www.danmercede.com/works/engram/`.

## Role

This repo owns the marketing and presentation surface for `Engram` (a memory
engine for AI agents; an MCP server any agent can adopt as its long-term memory
backend; built for the Qwen Cloud Global AI Hackathon 2026, Track 1:
MemoryAgent): layout, copy, metadata, static assets, and Vercel routing and
cache config. The source project owns the TypeScript engine, tests, the MCP
server, and the memory board.

## Source Of Truth

- Product repo: github.com/OrionArchitekton/engram
- Site copy: `constants.ts`
- Metadata: `index.html`
- Routing and cache: `vercel.json`

## Local Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Boundaries

Keep claims grounded in the source project README, the passing test suite, and
verified behavior. Competition status is honest: submitted, judging in progress.
Never state a placement the announcement has not made. The live instance at
engram.orionbot.online is a temporary hackathon demo, slated for teardown after
judging; anchor proof on the repo and video, not that URL. Do not change the
Engram engine from this repo.
