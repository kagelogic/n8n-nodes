# Kagelogic Basketball

Read basketball matches, teams, competitions, and stats through the Kagelogic API

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only `https://api.kagelogic.com/v1/basketball` with the user's Kagelogic API key.

## Operations

| Resource | Operation | Description |
| --- | --- | --- |
| Tournament | Get Basketball Competitions For A Date | Get Basketball competitions for a date |
| Match | Get Basketball Matches For A Date | Get Basketball matches for a date |
| Match | Get Previous/next Match Around A Date | Get previous/next match around a date |
| Season | Get A Season's Fixtures And Results | Get a season's fixtures and results |
| Live | Get A Season's Live Score Fixtures | Get a season's live-score fixtures |
| Match | Get Match Context And Venue | Get match context and venue |
| Match | Get Match Overview And History Links | Get match overview and history links |
| Match | Get Per Period Team Box Score | Get per-period team box score |
| Match | Get Team Stat Totals | Get team stat totals |
| Match | Get Team Stat Totals With Period Splits | Get team stat totals with period splits |
| Match | Get Full Match Timeline | Get full match timeline |
| Match | Get Recent Timeline Delta | Get recent timeline delta |
| Match | Get Match Lineups And Players | Get match lineups and players |
| Match | Get Match Situation Points | Get match situation points |
| Match | Get Both Teams' Form For A Match | Get both teams' form for a match |
| Match | Get Match Head To Head Relations | Get match head-to-head relations |
| Match | Get Standings Slice For A Match | Get standings slice for a match |
| Team | Get A Team's Last Matches | Get a team's last matches |
| Team | Get A Team's Extended Last Matches | Get a team's extended last matches |
| Team | Get A Team's Upcoming Matches | Get a team's upcoming matches |
| Team | Get A Team's Streaks And Form | Get a team's streaks and form |
| Team | Get A Team's Usual Lineup | Get a team's usual lineup |
| Team | Get Recent Meetings Between Two Teams | Get recent meetings between two teams |
| Team | Get Head To Head History Between Two Teams | Get head-to-head history between two teams |
| Season | Get Competition Standings | Get competition standings |
| Season | Get Season Teams And Structure | Get season teams and structure |
| Season | Get Season League Summary Metrics | Get season league summary metrics |
| Season | Get Season Scoring Profiles | Get season scoring profiles |
| Season | Get A Season's Most Recent Matches | Get a season's most recent matches |
| Season | Get A Season's Upcoming Matches | Get a season's upcoming matches |
| Season | Get Season Over/under Line Statistics | Get season over/under line statistics |
| Season | Get A Team's Season Fixtures | Get a team's season fixtures |
| Season | Get A Team's Scoring/conceding Profile | Get a team's scoring/conceding profile |
| Season | Get Weekly League Position History | Get weekly league position history |
| Season | Get Per Team Season Stat Totals | Get per-team season stat totals |
| Season | Get Season Venues | Get season venues |
| Tournament | Get Unique Tournament Info | Get unique tournament info |
| Tournament | Get Unique Tournament Seasons | Get unique tournament seasons |
| Tournament | Get Unique Tournament Season Winners | Get unique tournament season winners |

## Authentication

1. Create a **Kagelogic Basketball API** credential in n8n.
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

See [`examples/basketball-workflow.json`](examples/basketball-workflow.json).

## Documentation

https://api.kagelogic.com/api-docs/basketball/

Use cases: Build live basketball scoreboards; Track leagues and standings; Power match previews and team stats workflows; Monitor fixtures automatically.
