# Retained manuscript staging example

[stage_review.py](stage_review.py) prepares a local Template reader from
the canonical manuscript sources and the
[retained review receipt](../../review/0.1.0-draft/review-receipt.json).
It checks input hashes and compares each hydrated section with its
archived counterpart before staging the reader. It writes the manuscript,
figures and review evidence under the checkout's ignored output directory.

Use Python 3.11 or newer in a fresh checkout with no existing staged
manuscript or figures. Follow the
[pinned offline reader instructions](../manuscript.md#pinned-template-offline-check)
for the separate Template render and validation.
