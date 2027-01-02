# Accepted Davis municipal edition

The public seed contains 290 article pages and 2541 sections from
[eCode360 DA4922](https://ecode360.com/DA4922). Verification was recorded at
`2026-10-31T03:39:57.381Z`. All retained articles passed local hash, extraction-custody
and TOC-membership checks. The current TOC and deterministic live sample passed;
these checks do not establish instantaneous currentness of every upstream page.
Empty source-marked reserved/repealed sections remain in the denominator.

| Binding | Value |
| --- | --- |
| Shared package | `github:docxology/region-intel#cde5048bc9316ed6d1baf8e7e64f3d06c9e86385` |
| Public edition | `2d74bf8205ecde96b88b4183d4d47169d83ee910e5d1ce125fd6c77bd31eca8b` |
| Manifest SHA-256 | `2c0742031c0f5574937e3fd1370ba837957ed6a221a9dea1ade1dc989a720ceb` |
| TOC SHA-256 | `78ef729464ca1e0c3bd66c41720b9c8d27e8384f40a97282795134e9b33798c0` |
| Article-set SHA-256 | `3624a4d795c46e9e7693000f730fe1ed374e98c228fcc60158f3abc2bbc43ebe` |

The shared-package row identifies the runtime accepted with this recorded
publication. Later documentation-only shared commits do not silently upgrade
the consumer or refresh source currency. Inspect `package.json` and `bun.lock`
for the actual installed runtime; [the docs index](README.md) links its source.

See the tracked [verification report](../pages-data/verification-report.json)
and [exact public input receipt](../pages-data/publication-input.json). The
receipt retains the shared `crescent-city-publication-input/v1` schema name and
exported code search retains `crescent-city-code-search/v1`; these legacy
identifiers are a deliberate compatibility contract with the pinned shared
readers, not a Davis identity binding. The
[source review](sources.md#legacy-schema-identifier-compatibility) records the
full exception. Raw HTML, acquisition checkpoints and recovery receipts remain
local and ignored.
The public corpus projection is searchable on the static site. Local GUI BM25
search uses the separately acquired and promoted raw corpus. Optional model-backed
RAG needs its configured model/vector services and separate acceptance.

## Verify a public article

Look up an article by its `guid`. The [manifest](../pages-data/manifest.json)
records the digest of the raw HTML in `sha256`. The original verifier checked
those bytes at acquisition time. Its `sha256Match` flag records that check.
Raw HTML is absent from the public seed, so a fresh checkout cannot repeat it.

Five pairs of article IDs share a recorded raw HTML digest. For example,
28.01 has 22 sections and 28.03 has none. Grouping by `sha256` would collapse
these two records. To verify the public content, use `exportedArticleSha256`
in [the export](../pages-data/davis-ca-code.json). It covers the article ID,
title, number, URL, source digest and ordered section fields. It identifies
an export, so it does not establish that the text alone is unique.

Run `bun test tests/public-seed.test.ts` after the frozen install. This
uses the pinned shared exporter to recompute the 290 article digests, check
each ID and section count against the manifest and compare the complete set
with `binding.articleSetSha256` in the [verification report](../pages-data/verification-report.json).
All 290 export digests in this edition are distinct. This offline check
does not retrieve or date a new edition.
