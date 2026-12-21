# Davis interfaces

Davis owns the consumer configuration, Bun commands, and accepted municipal
snapshot. The pinned [region-intel reference](https://github.com/docxology/region-intel/blob/51b18faeec1454e80a533795c6e3859eaeb5fc9b/docs/api-reference.md)
describes the installed TypeScript interfaces and shared services.

| Interface | Davis contract |
| --- | --- |
| Bun commands | [`package.json`](../../package.json) lists the consumer commands. The [importer](../../scripts/region.ts) calls `runRegionalCli({ root, args })` with the Davis checkout root and removes standalone `--` separators. The [operations guide](../operations.md) describes supported local workflows. |
| Deployment input | [`region.json`](../../region.json) selects the Davis civic profile, regional policy, monitor roster, sources, and output and seed directories under `region-deployment/v1`. `REGION_DEPLOYMENT` selects an alternate deployment file. The [candidate configuration](../../region.candidate.json) keeps acquisition in a separate output directory and uses the same Davis profile. |
| Installed package | The [package lock](../../bun.lock) and [manifest](../../package.json) bind the exact region-intel revision. The [consumer test](../../tests/consumer.test.ts) checks `loadDeployment` against the installed package, including rejection when the regional policy belongs to a different profile. |
| Local dashboard | `bun run gui` starts the configured regional dashboard. Use the pinned [alternate-region command routing](https://github.com/docxology/region-intel/blob/51b18faeec1454e80a533795c6e3859eaeb5fc9b/docs/deployments.md#command-routing) alongside the [shared HTTP reference](https://github.com/docxology/region-intel/blob/51b18faeec1454e80a533795c6e3859eaeb5fc9b/docs/generated/http.md) to identify capabilities supported by the Davis profile. |
| Static publication | The verified [public seed](../../pages-data/README.md) supplies municipal code and publication receipts to `pages:export`; `pages:validate` checks the local export. [Edition provenance](../edition.md) records the accepted snapshot. [Hosted delivery](../operations.md#hosted-delivery) has separate evidence. |
| Manuscript | The [manuscript guide](../manuscript.md) describes Davis-owned sources, retained evidence, and the shared manuscript build interface. |

Start with `bun run validate` to verify the consumer against its installed
package. Follow the [source policy](../sources.md) for the configured regional
sources, and verify current collection and deployment separately.
