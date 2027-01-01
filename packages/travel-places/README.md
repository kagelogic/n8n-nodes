# Kagelogic Travel Places

Search travel places, listings, reviews, amenities, and media through the Kagelogic API

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only `https://api.kagelogic.com/v1/travel-places` with the user's Kagelogic API key.

## Operations

| Operation | Description |
| --- | --- |
| Autocomplete Places And Locations | Autocomplete places and locations |
| Search Places In A Location | Search places in a location |
| Get Place Details | Get place details |
| Get Place Media Gallery | Get place media gallery |
| Get Place Reviews | Get place reviews |
| Get Place Amenities | Get place amenities |
| Get Place Full About | Get place full about |

## Authentication

1. Create a **Kagelogic Travel Places API** credential in n8n.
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

See [`examples/travel-places-workflow.json`](examples/travel-places-workflow.json).

## Documentation

https://api.kagelogic.com/api-docs/travel-places/

Use cases: Build destination research workflows; Find restaurants, hotels, and attractions; Compare places by reviews and amenities; Power trip-planning automations.
