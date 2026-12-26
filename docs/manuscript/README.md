# Davis 0.1 review manuscript

This is a Davis-specific software case study with its own claim ledger and
accepted municipal evidence. Numbered sources are authored here; shared methods
come from the frozen region-intel dependency. Version 0.1.0 is a manuscript
review target, separate from the application's package version and any release.

Run `bun run manuscript:check`, `bun run manuscript:render` and
`bun run manuscript:validate-render`. The ignored `output/manuscript-review/`
contains the native PDF/HTML, hydrated sources and exact evidence/render receipts.
Do not edit generated members. Read the readiness record and inspect the native
PDF before presenting a revision for review. No DOI, tag or release is created by
rendering. Final authorship/declarations, rights and publication remain separate.

The author identifier was checked against the public [ORCID record](https://orcid.org/0000-0001-6232-9096).
Native composition uses the shared A4/25 mm, 11 pt template preamble. Final
authorship and declarations remain separate publication decisions.

Numbered sections are template project inputs. Figure paths beginning with
../output/figures refer to the assembled template build workspace. For the
complete rendered view and portable figure files, use the
[review edition](../../review/README.md) and its declared assets.

For the independent [pinned Template documentation check](../manuscript.md#pinned-template-offline-check), `config.yaml` and `preamble.md` define the direct Template projection. The established regional workflow continues to consume `config.json`. The two files are intentionally kept for their two consumers; `tests/consumer.test.ts` enforces that their title, version, and author metadata stay in sync, so edits must update both together.
