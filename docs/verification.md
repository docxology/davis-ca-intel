# Verification — davis-ca-intel

Run from a clean checkout with Bun installed:

```bash
bun install --frozen-lockfile
bun test tests/
bun run validate
python3 -m unittest tests/test_repository_standard.py -v
```

`package.json` `validate` runs typecheck, region validation, Bun tests, and manuscript check; `release:check` additionally runs manuscript validation-render. `.github/workflows/validate.yml` runs consumer acceptance with the pinned region-intel dependency and exported pages checks. The docxology standard checker verifies docs/manuscript/API/versioning/CI metadata.
