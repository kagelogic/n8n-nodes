# @kagelogic/n8n-nodes-app-reviews

Read Apple App Store and Google Play reviews from [Kagelogic](https://kagelogic.com) inside n8n.

This package is a thin declarative wrapper around the public Kagelogic API. It calls only `https://api.kagelogic.com/v1/app-reviews` and contains no provider logic, secrets, or runtime dependencies.

## Use cases

- **App review monitoring**: pull new Apple App Store and Google Play reviews into a workflow.
- **App Store Optimization (ASO)**: analyze review themes, ratings, and version feedback.
- **Customer feedback and app reputation**: route low-star reviews to support or alerting.
- **Competitor review research**: compare public reviews across apps and storefronts.
- **Review analytics**: export review data to a database, sheet, or AI agent.

## Authentication

1. Create a **Kagelogic App Reviews API** credential in n8n.
2. Put your Kagelogic API key in the **API Key** field.
3. Each Kagelogic package owns its own credential type; create one credential per package with the same API key. n8n does not allow a community package to reuse another package's credential.

The credential dialog validates the key format only. Live authorization is checked on the first operation, so no credits are consumed when saving the credential.

The API uses prepaid credits. Each operation is a billable request; a zero balance returns `402` and the node does not retry automatically.

## Operations

### Get App Store Reviews

| Parameter | Required | Description |
| --- | --- | --- |
| App ID | Yes | Numeric Apple App Store app ID, for example `1462715669` |
| Country | Yes | Two-letter storefront code, for example `us` or `id` |
| Sort | No | `RECENT`, `HELPFUL`, `FAVORABLE`, or `CRITICAL` |
| Page | No | Page 1–10; up to 20 reviews per page |

Output: one n8n item per review with `id`, `userName`, `userUrl`, `version`, `score`, `title`, `text`, `url`, and `updated`. An empty review list returns zero items.

### Get Play Store Reviews

| Parameter | Required | Description |
| --- | --- | --- |
| App ID | Yes | Google Play package ID, for example `com.example.app` |
| Sort | No | `NEWEST`, `RATING`, or `HELPFULNESS` |
| Language | No | Language code such as `en` or `en_US` |
| Country | No | Two-letter storefront code; default `us` |
| Number of Reviews | No | 1–150 |
| Rating | No | Filter by 1–5 stars; `Any` returns all ratings |
| Next Page Token | No | Copy `nextPaginationToken` from the previous response |

Output: one n8n item per review. When a next-page token exists, it is copied onto every emitted review as `nextPaginationToken`.

## Output

Choose **Raw** for the full payload, **Simplified** for up to ten scalar fields, or **Selected Fields** and provide a comma-separated top-level field list.

## Error behavior

The node surfaces the Kagelogic error code and message:

- `401` invalid or missing API key
- `402` insufficient credits; top up before retrying
- `403` email verification required or account/service inactive
- `422` validation error with a safe field message
- `429` rate limited; no automatic retry
- `502`/`504` upstream failure or timeout

Request IDs are included in the error message for support.

## Local development

From the repository root:

```sh
npm install
npm run build --workspace @kagelogic/n8n-nodes-app-reviews
npm run lint --workspace @kagelogic/n8n-nodes-app-reviews
npm test --workspace @kagelogic/n8n-nodes-app-reviews
npm run check:patterns
```

To load the package in n8n:

```sh
cd packages/app-reviews
npm run dev
```

## Example workflow

See [`examples/app-reviews-workflow.json`](examples/app-reviews-workflow.json).

## License

MIT
