# Methods and repository structure

The Bun/TypeScript deployment runs `scripts/region.ts` through package.json scripts (`validate`, `manuscript:check`, `pages:export`, `publication:check`, alerts, analytics, query/chat, etc.) against configuration in `configs/` and `region.json`. `tests/consumer.test.ts` exercises the installed shared package and crossed-policy rejection. The authored manuscript sources, claim ledger, figures, preamble, configuration, and bibliography live under `docs/manuscript/`; CI workflows validate consumer acceptance, manuscript rendering, and pages export.
