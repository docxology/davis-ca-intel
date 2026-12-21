# Working on Davis interface documentation

- Keep this guide tied to the dependency in [the manifest](../../package.json)
  and [lockfile](../../bun.lock). Use the [pinned shared reference](https://github.com/docxology/region-intel/blob/51b18faeec1454e80a533795c6e3859eaeb5fc9b/docs/api-reference.md)
  for generic interfaces and the [Davis operations guide](../operations.md)
  for its regional workflow.
- Verify consumer contracts against [the importer](../../scripts/region.ts),
  [active configuration](../../region.json), and [candidate configuration](../../region.candidate.json).
  Run the consumer checks in the operations guide after changing a command or
  configuration contract.
- Cite the [accepted public seed](../../pages-data/README.md) for the published
  input shape and the [edition record](../edition.md) for source custody.
  Keep local export verification and hosted delivery evidence with their
  respective revisions.
