# Kagelogic Stock Photos & Videos

Search royalty-free stock photos and videos and resolve download links through the Kagelogic API

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only `https://api.kagelogic.com/v1/stock-photos-videos` with the user's Kagelogic API key.

## Operations

| Operation | Description |
| --- | --- |
| Search Stock Photos | Search stock photos |
| Search Stock Videos | Search stock videos |
| Get Stock Media Detail And Download Link | Get stock media detail and download link |

## Authentication

1. Create a **Kagelogic Stock Photos & Videos API** credential in n8n.
2. Paste the Kagelogic API key into the password field.
3. The credential test makes one live request to verify the key and consumes the service weight once.

Each package owns its own credential type. Reuse the same Kagelogic API key across packages, but create one credential per package.

## Output

The node unwraps the Gateway `{ data, meta }` envelope. Choose **Raw** for the full payload, **Simplified** for up to ten scalar fields, or **Selected Fields** and provide a comma-separated top-level field list.

## Errors

- `401`: credential missing or invalid.
- `402`: insufficient prepaid credits.
- `403`: verify the account email or check the service status.
- `422`: validation error with safe field details.
- `429`: rate limited; the node never retries automatically.
- `502/504`: upstream failure or timeout.

## Example

See [`examples/stock-photos-videos-workflow.json`](examples/stock-photos-videos-workflow.json).

## Documentation

https://api.kagelogic.com/api-docs/stock-photos-videos/

Use cases: Find hero images for landing pages and campaigns; Source b-roll for automated video workflows; Build creative asset search and download pipelines; Resolve media details before publishing content.
