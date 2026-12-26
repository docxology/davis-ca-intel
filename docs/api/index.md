# API index — davis-ca-intel

Davis CA Intel is a Bun/TypeScript regional deployment. Its user-facing interface is the `scripts/region.ts` CLI exposed through `package.json` scripts.

| Surface | Location | Purpose |
| --- | --- | --- |
| Regional CLI | `scripts/region.ts` | Scrape/verify/export/manuscript/pages/query commands driven by `region.json` + `configs/` |
| Package scripts | `package.json` | `validate`, `release:check`, `manuscript:check`, `pages:export`, alerts and analytics entry points |
| Config and deployment | `region.json`, `configs/` | Regional identity and policy configuration |
| Consumer tests | `tests/consumer.test.ts` | Installed shared `region-intel` package and crossed-policy rejection |
| Standard tests | `tests/test_repository_standard.py` | Docs/manuscript standard contract |
