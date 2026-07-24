# AGENTS.md - engram-site

## Repo Role

`engram-site` is the Vite/React microsite for the `Engram` project page at
danmercede.com/works/engram/. It owns presentation, metadata, static assets,
and cache config for the site surface.

## Boundaries

- Owns site copy, layout, Open Graph metadata, Vercel config, and static assets.
- Does not own the Engram TypeScript implementation, tests, MCP server, or
  memory board behavior (github.com/OrionArchitekton/engram).
- Keep product claims grounded in the source project README, the passing test
  suite, and verified behavior. Competition status is honest: submitted to the
  Qwen Cloud Global AI Hackathon 2026 (Track 1: MemoryAgent), judging in
  progress; never state a placement here first.
- The live instance at engram.orionbot.online is a temporary hackathon demo
  slated for teardown after judging. Anchor proof on the repo and video; surface
  the live URL only as a tertiary, clearly-temporary link.

## Authority Order

1. `/home/orion/src/orion-estate/platform/orion-estate-audit/AGENTS.md`
2. Source project: the `engram` repo README.md and docs/
3. This repo's `README.md`, `constants.ts`, `index.html`, and `vercel.json`
4. Vite build output and package scripts

## Validation

```bash
npm install
npm run build
```

For docs-only changes, run `git diff --check` at minimum.
