# Kagelogic Airbnb Stays

Search Airbnb stays, photos, availability, reviews, and policies through the Kagelogic API

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only `https://api.kagelogic.com/v1/airbnb` with the user's Kagelogic API key.

## Operations

| Operation | Description |
| --- | --- |
| Search Vacation Rental Stays | Search vacation-rental stays |
| Read Vacation Rental Listing Details | Read vacation-rental listing details |
| Read A Listing's Availability Calendar | Read a listing's availability calendar |
| Read A Listing's Reviews | Read a listing's reviews |
| List A Listing's Photos | List a listing's photos |
| Read A Listing's Policies | Read a listing's policies |

## Authentication

1. Create a **Kagelogic Airbnb Stays API** credential in n8n.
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

See [`examples/airbnb-workflow.json`](examples/airbnb-workflow.json).

## Documentation

https://api.kagelogic.com/api-docs/airbnb/

Use cases: Research stays for a destination; Compare listings, photos, and reviews; Monitor availability and pricing signals; Build travel research and trip-planning workflows.
