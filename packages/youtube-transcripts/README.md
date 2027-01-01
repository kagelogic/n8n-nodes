# Kagelogic YouTube Transcripts

Fetch YouTube transcripts and available caption languages through the Kagelogic API

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only `https://api.kagelogic.com/v1/youtube-transcripts` with the user's Kagelogic API key.

## Operations

| Operation | Description |
| --- | --- |
| List Available You Tube Transcript Languages | List available YouTube transcript languages |
| Fetch Or Translate You Tube Transcript Snippets | Fetch or translate YouTube transcript snippets |

## Authentication

1. Create a **Kagelogic YouTube Transcripts API** credential in n8n.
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

See [`examples/youtube-transcripts-workflow.json`](examples/youtube-transcripts-workflow.json).

## Documentation

https://api.kagelogic.com/api-docs/youtube-transcripts/

Use cases: Repurpose YouTube videos into blog posts and summaries; Index video content for search and analysis; Build multilingual caption workflows; Monitor competitor or creator content at scale.
