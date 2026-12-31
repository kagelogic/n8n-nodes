# Kagelogic n8n nodes

Official community nodes for connecting n8n workflows to the [Kagelogic API](https://api.kagelogic.com).

Each package wraps one Kagelogic service and calls only the public Gateway REST API at `https://api.kagelogic.com/v1/<service>`. The packages are thin declarative clients: no provider logic, no private platform code, and no runtime dependencies.

## Packages

| Package | Service | Operations |
| --- | --- | --- |
| [`@kagelogic/n8n-nodes-app-reviews`](packages/app-reviews) | App Reviews | 2 |
| [`@kagelogic/n8n-nodes-ongkir`](packages/ongkir) | Ongkir | 2 |
| [`@kagelogic/n8n-nodes-youtube-transcripts`](packages/youtube-transcripts) | YouTube Transcripts | 2 |
| [`@kagelogic/n8n-nodes-stock-photos-videos`](packages/stock-photos-videos) | Stock Photos & Videos | 3 |
| [`@kagelogic/n8n-nodes-stock-sfx-music`](packages/stock-sfx-music) | Stock SFX & Music | 3 |
| [`@kagelogic/n8n-nodes-text-to-speech`](packages/text-to-speech) | Text to Speech | 4 |
| [`@kagelogic/n8n-nodes-stock-svg`](packages/stock-svg) | Stock SVG | 5 |
| [`@kagelogic/n8n-nodes-airbnb`](packages/airbnb) | Airbnb Stays | 6 |
| [`@kagelogic/n8n-nodes-stock-market`](packages/stock-market) | Stock Market | 7 |
| [`@kagelogic/n8n-nodes-travel-places`](packages/travel-places) | Travel Places | 7 |
| [`@kagelogic/n8n-nodes-tennis`](packages/tennis) | Tennis | 36 |
| [`@kagelogic/n8n-nodes-baseball`](packages/baseball) | Baseball | 38 |
| [`@kagelogic/n8n-nodes-handball`](packages/handball) | Handball | 38 |
| [`@kagelogic/n8n-nodes-ice-hockey`](packages/ice-hockey) | Ice Hockey | 38 |
| [`@kagelogic/n8n-nodes-volleyball`](packages/volleyball) | Volleyball | 38 |
| [`@kagelogic/n8n-nodes-basketball`](packages/basketball) | Basketball | 39 |
| [`@kagelogic/n8n-nodes-football`](packages/football) | Football | 48 |

All 17 Kagelogic services and all 316 product endpoints are represented. Large sport nodes group operations by resource.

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

## Generation and live proof

A new service is generated from its public OpenAPI contract and the service metadata in
`scripts/services.json`:

```sh
npm run extract -- <slug>
npm run generate
```

`extract` writes `models/<slug>.json`; `generate` writes the package. The live runner uses the
health-derived inputs in `fixture/health.json`:

```sh
node scripts/e2e-live.mjs --slug=<slug>
```

It reads the API key from `E2E_API_KEY_FILE` or `/tmp/opencode/prod_api_key` and never prints the key
or response bodies. Run the package build/lint/test, `check:patterns`, the npm 11 community scan, and a
local n8n load before publishing.

## Publication

Packages are published to npm from GitHub Actions with provenance. Do not publish from a local machine.
A brand-new package needs a one-time short-lived `NPM_TOKEN` bootstrap because npm trusted publishing
requires the package to exist; after the first publish configure `npm trust` and delete the secret.
Push release tags one at a time, or dispatch `publish.yml` with the tag.

## License

MIT. The license applies to the wrapper packages in this repository, not to the Kagelogic platform.
