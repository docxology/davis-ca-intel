# Davis CA Intel

Civic information for Davis, California, configured as a regional consumer of a pinned [Region Intel](https://github.com/docxology/region-intel) release.

- [Documentation](docs/README.md) covers setup, configuration, and local verification.
- [Accepted municipal edition](docs/edition.md) records source scope and custody.
- [Methods manuscript](docs/manuscript/README.md) and the [review packet](review/README.md) describe and preserve the Davis case study.
- [Offline checks](docs/operations.md#local-checks-without-new-acquisition) use the tracked accepted seed.

## Tests and validation

Run the Bun consumer acceptance with `bun install --frozen-lockfile` and `bun test tests/` (or `npm test`); full local validation is `bun run validate`. See `docs/verification.md`.

## License and citation

This repository is licensed under CC-BY-SA-4.0 (see `LICENSE`); cite it using `CITATION.cff`.
