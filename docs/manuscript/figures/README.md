# Manuscript figures

Portable publication figure assets mirrored byte-for-byte from
`review/0.1.0-draft/figures/`. The manifest records exact SHA-256 digests and
sizes; `tests/manuscript-figures.test.ts` verifies the mirrored bytes against
both the manifest and the retained review packet, including PNG signatures.

| Asset | Bytes | SHA-256 prefix |
| --- | ---: | --- |
| `architecture.pdf` | 23488 | `950b49c394d10afe…` |
| `architecture.png` | 107865 | `4fbe6cb2226ed987…` |
| `architecture.svg` | 52005 | `7532988e73bbced8…` |
| `corpus-profile.pdf` | 27877 | `53b1c3f61d283e21…` |
| `corpus-profile.png` | 148543 | `ad6741172f2bc563…` |
| `corpus-profile.svg` | 80213 | `69f7296f7dd9fe77…` |
| `cover.png` | 3285319 | `abc9cb9b1a48968d…` |
| `evidence-boundaries.pdf` | 24001 | `9e69f3dfc79cb82a…` |
| `evidence-boundaries.png` | 109352 | `c0dc378d461e210f…` |
| `evidence-boundaries.svg` | 54756 | `6c0e1ca51c176f24…` |

The manuscript's numbered sections keep their existing `../output/figures/...`
links for the assembled render workspace; these tracked copies preserve the
published assets alongside the manuscript sources without generated output.
