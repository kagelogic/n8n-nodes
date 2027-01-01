# Kagelogic Stock SFX & Music

Search royalty-free stock music and sound effects through the Kagelogic API

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only `https://api.kagelogic.com/v1/stock-sfx-music` with the user's Kagelogic API key.

## Operations

| Operation | Description |
| --- | --- |
| Search Stock Music | Search stock music |
| Search Stock Sound Effects | Search stock sound effects |
| Get Stock Audio Detail And Media | Get stock audio detail and media |

## Authentication

1. Create a **Kagelogic Stock SFX & Music API** credential in n8n.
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

See [`examples/stock-sfx-music-workflow.json`](examples/stock-sfx-music-workflow.json).

## Documentation

https://api.kagelogic.com/api-docs/stock-sfx-music/

Use cases: Find background music for videos and podcasts; Add sound effects to automated video edits; Build creative asset discovery workflows; Search a music catalog by mood, genre, or duration.
