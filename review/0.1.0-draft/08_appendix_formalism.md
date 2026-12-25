# Appendix: Formal Contracts and Worked Records {#sec:appendix}

## Data statement

| Question | Davis record |
|---|---|
| Unit | Accepted article-page and section objects |
| Origin | eCode360 DA4922 municipal-code publication |
| Edition | Snapshot identified in the evidence receipt |
| Observation time | 2026-10-31T03:39:57.381Z |
| Intended use | Source-linked inspection, descriptive corpus structure and reproducible software study |
| Not represented | Resident population, complete city activity, legal adjudication or a model benchmark |
| Excluded public members | Credentials, raw acquisition HTML and private operational diagnostics |
| Numerical fallback | Complete article-sections.csv and corpus-profile.json |

This compact statement is informed by dataset documentation scholarship
[@gebru2021; @bender2018]. It supplements the source and claim ledger; it does
not claim compliance with every proposed datasheet question.

## Constructed arithmetic control

For a deliberately synthetic vector of article section counts
$[2,0,4]$, the profiler must return three article pages, six section records,
a median of two, a minimum of zero, a maximum of four and one zero-section
page. This example tests the transformation; none of these values is a Davis
observation. A duplicate article identifier must fail rather than silently
increase a denominator.

## Candidate bindings

~~~text
profile: davis-ca
municipality: DA4922
source edition: 2d74bf8205ecde96b88b4183d4d47169d83ee910e5d1ce125fd6c77bd31eca8b
shared runtime: 13e103664886206ef8fa6022b334ff835ea511ff
template revision: c18dae54a07fe6ac3a7b1a1a274251c169a12e7a
manuscript input: ad000c09a7ce225db83e2178228954a6c5102922d8587c7462a04c7002940e6a
~~~

The complete file-by-file commitments are in evidence.json and
review-receipt.json. template-render.json records the actual rendering API,
template identity and native versions. Three acceptance questions remain
separate: whether captured inputs match their declared edition; whether the
rendering methods produce a coherent artifact from those inputs; and whether
the research interpretation is suitable for its intended audience and use.
