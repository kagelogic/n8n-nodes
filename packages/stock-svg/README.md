# Kagelogic Stock SVG

Search SVG icons and collections through the Kagelogic API

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only `https://api.kagelogic.com/v1/stock-svg` with the user's Kagelogic API key.

## Operations

| Operation | Description |
| --- | --- |
| Search SVG Icons | Search SVG icons |
| List SVG Icon Collections | List SVG icon collections |
| List Icons In A Collection | List icons in a collection |
| Get SVG Icon Metadata | Get SVG icon metadata |
| Get Sanitized SVG Markup | Get sanitized SVG markup |

## Authentication

1. Create a **Kagelogic Stock SVG API** credential in n8n.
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

See [`examples/stock-svg-workflow.json`](examples/stock-svg-workflow.json).

## Documentation

https://api.kagelogic.com/api-docs/stock-svg/

Use cases: Find consistent icon sets for product UIs; Automate design asset discovery; Build branded icon catalogs; Search icons by keyword and collection.
