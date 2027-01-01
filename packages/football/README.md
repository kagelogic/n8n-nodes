# Kagelogic Football

Read football matches, teams, seasons, tournaments, and live events through the Kagelogic API

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only `https://api.kagelogic.com/v1/football` with the user's Kagelogic API key.

## Operations

| Resource | Operation | Description |
| --- | --- | --- |
| Live | Get Live Football Events | Get live football events |
| Live | Get Football Events For A Date | Get football events for a date |
| Tournament | Get Football Competition Categories | Get football competition categories |
| Match | Get Match Context And Venue | Get match context and venue |
| Match | Get Match Overview And History Links | Get match overview and history links |
| Match | Get Match Team Form | Get match team form |
| Match | Get Match Standings Context | Get match standings context |
| Match | Get Match Betting Markets | Get match betting markets |
| Match | Get Full Match Timeline | Get full match timeline |
| Match | Get Match Timeline Delta | Get match timeline delta |
| Match | Get Match Situation Points | Get match situation points |
| Match | Get Match Team Stat Totals | Get match team stat totals |
| Match | Get Match Stat Totals And Period Splits | Get match stat totals and period splits |
| Match | Get Per Player Match Statistics | Get per-player match statistics |
| Match | Get Match Lineups And Substitutions | Get match lineups and substitutions |
| Match | Get Match Head To Head Context | Get match head-to-head context |
| Team | Get A Team's Recent Matches | Get a team's recent matches |
| Team | Get A Team's Extended Recent Matches | Get a team's extended recent matches |
| Team | Get Recent Meetings Between Two Teams | Get recent meetings between two teams |
| Team | Get A Team's Upcoming Matches | Get a team's upcoming matches |
| Team | Get A Team's Streaks And Form | Get a team's streaks and form |
| Team | Get A Team's Usual Lineup | Get a team's usual lineup |
| Team | Get Head To Head History Between Two Teams | Get head-to-head history between two teams |
| Season | Get Competition Standings Tables | Get competition standings tables |
| Season | Get Competition Form Table | Get competition form table |
| Season | Get Season Card Leaders | Get season card leaders |
| Season | Get Season Top Goalscorers | Get season top goalscorers |
| Season | Get Season Top Assist Providers | Get season top assist providers |
| Season | Get Team Scoring And Conceding Profile | Get team scoring and conceding profile |
| Season | Get Season Injuries And Suspensions | Get season injuries and suspensions |
| Season | Get Weekly League Position History | Get weekly league position history |
| Season | Get Venue Statistics For A Season | Get venue statistics for a season |
| Season | Get A Team's Season Fixtures | Get a team's season fixtures |
| Tournament | Get Referee Season Statistics | Get referee season statistics |
| Season | Get Season Over/under Goal Statistics | Get season over/under goal statistics |
| Tournament | Get Tournament Metadata | Get tournament metadata |
| Season | Get Teams And Structure For A Season | Get teams and structure for a season |
| Season | Get Upcoming Season Matches | Get upcoming season matches |
| Tournament | Get Seasons For A Tournament | Get seasons for a tournament |
| Season | Get Season Venues | Get season venues |
| Season | Get All Season Fixtures | Get all season fixtures |
| Season | Get League Summary Metrics | Get league summary metrics |
| Season | Get Season Goal Timing Statistics | Get season goal timing statistics |
| Tournament | Get Cup Bracket | Get cup bracket |
| Live | Get Live Score Season Fixtures | Get live-score season fixtures |
| Season | Get Season Unique Team Stats | Get season unique team stats |
| Season | Get Recent Matches In A Season | Get recent matches in a season |
| Tournament | Get Historical Tournament Winners | Get historical tournament winners |

## Authentication

1. Create a **Kagelogic Football API** credential in n8n.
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

See [`examples/football-workflow.json`](examples/football-workflow.json).

## Documentation

https://api.kagelogic.com/api-docs/football/

Use cases: Build live football scoreboards; Track leagues, seasons, and standings; Power match previews and team stats workflows; Monitor fixtures and live events automatically.
