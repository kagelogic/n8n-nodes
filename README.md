# Kagelogic n8n nodes

Official community nodes for connecting n8n workflows to the [Kagelogic API](https://api.kagelogic.com).

Each package wraps one Kagelogic service and calls only the public Gateway REST API at `https://api.kagelogic.com/v1/<service>`. The packages are thin declarative clients: no provider logic, no private platform code, and no runtime dependencies.

## Packages

| Package | Service | Operations |
| --- | --- | --- |
| [`@kagelogic/n8n-nodes-app-reviews`](packages/app-reviews) | App Reviews | Apple App Store reviews, Google Play reviews |
| [`@kagelogic/n8n-nodes-ongkir`](packages/ongkir) | Ongkir | Indonesian shipping areas, courier rates |

More services are added one at a time after the previous package passes local install, endpoint proof, community-node publication, npm reinstall, and endpoint re-check.

## Authentication

Each package ships its own uniquely named `<service> API` credential, containing your Kagelogic API key. n8n community packages cannot reuse credentials owned by another package, so create one credential per Kagelogic package with the same key.

The Kagelogic API uses prepaid credits. Each operation is a billable request, and a zero balance returns `402` with no automatic retry.

## Local development

```sh
npm install
npm run build
npm run lint
npm test
npm run check:patterns
```

To run the node in a local n8n instance:

```sh
cd packages/app-reviews
npm run dev
```

`n8n-node dev` starts n8n with the package loaded. From n8n 3.0 it uses Docker or Podman; the current stable n8n 2.50.x path may use a local n8n instance started with `N8N_DEV_RELOAD=true`.

## Publication

Packages are published to npm from GitHub Actions with provenance. Do not publish from a local machine.

## License

MIT. The license applies to the wrapper packages in this repository, not to the Kagelogic platform.
