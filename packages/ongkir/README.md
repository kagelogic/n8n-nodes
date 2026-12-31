# @kagelogic/n8n-nodes-ongkir

Search Indonesian shipping areas and calculate courier rates from [Kagelogic](https://kagelogic.com) inside n8n.

This package is a thin declarative wrapper around the public Kagelogic API. It calls only `https://api.kagelogic.com/v1/ongkir` and contains no provider logic, secrets, or runtime dependencies.

## Use cases

- **Shipping quotes**: calculate courier options for an Indonesian origin and destination.
- **Order fulfillment**: choose a courier service based on price and delivery duration.
- **Checkout automation**: quote shipping before confirming an order.
- **Logistics routing**: compare the fixed supported courier list in one request.
- **Area lookup**: resolve a city, district, subdistrict, or postal code to an area ID.

## Authentication

1. Create a **Kagelogic Ongkir API** credential in n8n.
2. Put your Kagelogic API key in the **API Key** field.
3. Each Kagelogic package owns its own credential type; create one credential per package with the same API key. n8n does not allow a community package to reuse another package's credential.

The credential dialog validates the key format only. Live authorization is checked on the first operation, so no credits are consumed when saving the credential.

The API uses prepaid credits. Each operation is a billable request; a zero balance returns `402` and the node does not retry automatically.

## Operations

### Get Areas

| Parameter | Required | Description |
| --- | --- | --- |
| Search Input | Yes | City, district, subdistrict, or postal code, for example `antapani` |

Output: one n8n item per matched area with `id`, `name`, `country_name`, `country_code`, the administrative division fields, and optional `postal_code`. An empty match returns zero items.

Use the returned `id` as `Origin Area ID` or `Destination Area ID` in Get Rates.

### Get Rates

| Parameter | Required | Description |
| --- | --- | --- |
| Origin Area ID | Yes | Area ID from a Get Areas response |
| Destination Area ID | Yes | Area ID from a Get Areas response |
| Items | No | JSON array of package items; leave empty to quote one 1000 g item of 1 x 1 x 1 cm |

`Items` accepts up to 100 items. Each item may include `weight` in grams and `height`, `length`, and `width` in centimeters. Fields default to 1000, 1, 1, and 1. Values are non-negative decimal strings or numbers.

Example:

```json
[{ "weight": "1000", "height": "1", "length": "1", "width": "1" }]
```

Output: one n8n item per pricing option. Each item contains the pricing fields (`courier_name`, `courier_code`, `courier_service_name`, `courier_service_code`, `price`, `shipping_fee`, `duration`, `shipment_duration_range`, `shipment_duration_unit`, `service_type`, `shipping_type`, availability flags, and `tax_lines`) plus the response context `success`, `object`, `message`, `code`, `origin`, `stops`, and `destination`. No pricing options returns zero items.

The service always uses its fixed supported Indonesian courier list. The list is not user-editable.

## Output

Choose **Raw** for the full payload, **Simplified** for up to ten scalar fields, or **Selected Fields** and provide a comma-separated top-level field list.

## Error behavior

The node surfaces the Kagelogic error code and message:

- `401` invalid or missing API key
- `402` insufficient credits; top up before retrying
- `403` email verification required or account/service inactive
- `422` validation error with a safe field message; an invalid `items` JSON string is reported here
- `429` rate limited; no automatic retry
- `502`/`504` upstream failure or timeout

Request IDs are included in the error message for support.

## Local development

From the repository root:

```sh
npm install
npm run build --workspace @kagelogic/n8n-nodes-ongkir
npm run lint --workspace @kagelogic/n8n-nodes-ongkir
npm test --workspace @kagelogic/n8n-nodes-ongkir
npm run check:patterns
```

To load the package in n8n:

```sh
cd packages/ongkir
npm run dev
```

## Example workflow

See [`examples/ongkir-workflow.json`](examples/ongkir-workflow.json).

## License

MIT
