# Kagelogic Stock Market

Read stock quotes, charts, company summaries, analyst views, financials, and news through the Kagelogic API

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only `https://api.kagelogic.com/v1/stock-market` with the user's Kagelogic API key.

## Operations

| Operation | Description |
| --- | --- |
| Search Stocks By Name Or Ticker | Search stocks by name or ticker |
| Read Compact Quotes For Up To Ten Symbols | Read compact quotes for up to ten symbols |
| Read Historical Price Candles | Read historical price candles |
| Read The Company Profile | Read the company profile |
| Read Analyst Targets, Ratings, And Developments | Read analyst targets, ratings, and developments |
| Read Earnings, Insider Holders, And Filings | Read earnings, insider holders, and filings |
| Read Recent Stock News | Read recent stock news |

## Authentication

1. Create a **Kagelogic Stock Market API** credential in n8n.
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

See [`examples/stock-market-workflow.json`](examples/stock-market-workflow.json).

## Documentation

https://api.kagelogic.com/api-docs/stock-market/

Use cases: Monitor watchlists and price moves; Build market research and reporting workflows; Combine quotes with company financials; Track stock news and analyst views.
