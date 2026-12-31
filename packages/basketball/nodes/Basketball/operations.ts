/**
 * @purpose Declarative operation, parameter, and response-shaping definitions for Kagelogic Basketball.
 * @rationale Generated from the public OpenAPI model so every product endpoint is represented exactly
 *   once; no execute method, provider call, environment access, or runtime dependency is used.
 * @invariants Requests go only to the fixed Kagelogic Gateway base URL; optional blank query values
 *   are stripped; JSON responses are unwrapped from { data, meta }; the audio route returns binary.
 */
import type {
  IExecuteSingleFunctions,
  IHttpRequestOptions,
  IN8nHttpFullResponse,
  INodeExecutionData,
  INodeProperties,
} from 'n8n-workflow';
import { shapeResponse } from './mapping';

export async function stripEmptyQuery(
  this: IExecuteSingleFunctions,
  requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
  const query = requestOptions.qs as Record<string, unknown> | undefined;
  if (query !== undefined) {
    for (const key of Object.keys(query)) {
      const value = query[key];
      if (value === '' || value === undefined || value === null) {
        delete query[key];
      }
    }
  }
  return requestOptions;
}

export async function extractAudioToken(
  this: IExecuteSingleFunctions,
  requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
  const link = String(this.getNodeParameter('audioLink', 0) ?? '').trim();
  const token = link.split('/').filter(Boolean).pop() ?? '';
  if (!token) throw new Error('Audio link is required. Use the link returned by Generate Speech.');
  requestOptions.qs = { ...(requestOptions.qs as Record<string, unknown> | undefined), token };
  return requestOptions;
}

export async function shapeResponseAction(
  this: IExecuteSingleFunctions,
  _items: INodeExecutionData[],
  response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
  const mode = String(this.getNodeParameter('outputMode', 0) ?? 'raw');
  const selectedFields = String(this.getNodeParameter('selectedFields', 0) ?? '');
  return shapeResponse(response.body, mode, selectedFields).map((json) => ({ json }));
}

const getBasketballLeaguesRouting = {
  request: { method: "GET" as const, url: "/leagues", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchesRouting = {
  request: { method: "GET" as const, url: "/matches", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchNavigationRouting = {
  request: { method: "GET" as const, url: "/match-navigation", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonFixturesRouting = {
  request: { method: "GET" as const, url: "/season-fixtures", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getLivescoreFixturesRouting = {
  request: { method: "GET" as const, url: "/livescore-fixtures", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchInfoRouting = {
  request: { method: "GET" as const, url: "/match-info", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchStatsRouting = {
  request: { method: "GET" as const, url: "/match-stats", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchDetailedStatsRouting = {
  request: { method: "GET" as const, url: "/match-detailed-stats", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchDetailsRouting = {
  request: { method: "GET" as const, url: "/match-details", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchDetailsExtendedRouting = {
  request: { method: "GET" as const, url: "/match-details-extended", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchTimelineRouting = {
  request: { method: "GET" as const, url: "/match-timeline", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchTimelineDeltaRouting = {
  request: { method: "GET" as const, url: "/match-timeline-delta", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchSquadsRouting = {
  request: { method: "GET" as const, url: "/match-squads", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchSituationsRouting = {
  request: { method: "GET" as const, url: "/match-situations", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchFormRouting = {
  request: { method: "GET" as const, url: "/match-form", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchHead2headRouting = {
  request: { method: "GET" as const, url: "/match-head2head", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchTableSliceRouting = {
  request: { method: "GET" as const, url: "/match-table-slice", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getTeamLastxRouting = {
  request: { method: "GET" as const, url: "/team-lastx", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getTeamLastxExtendedRouting = {
  request: { method: "GET" as const, url: "/team-lastx-extended", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getTeamNextxRouting = {
  request: { method: "GET" as const, url: "/team-nextx", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getTeamStreaksRouting = {
  request: { method: "GET" as const, url: "/team-streaks", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getTeamUsualLineupRouting = {
  request: { method: "GET" as const, url: "/team-usual-lineup", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getTeamVersusRecentRouting = {
  request: { method: "GET" as const, url: "/team-versus-recent", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getH2hVersusRouting = {
  request: { method: "GET" as const, url: "/h2h-versus", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTablesRouting = {
  request: { method: "GET" as const, url: "/season-tables", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTeamsRouting = {
  request: { method: "GET" as const, url: "/season-teams", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonLeagueSummaryRouting = {
  request: { method: "GET" as const, url: "/season-league-summary", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonScoringRouting = {
  request: { method: "GET" as const, url: "/season-scoring", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonLastxRouting = {
  request: { method: "GET" as const, url: "/season-lastx", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonNextMatchesRouting = {
  request: { method: "GET" as const, url: "/season-next-matches", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonOverUnderRouting = {
  request: { method: "GET" as const, url: "/season-over-under", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTeamFixturesRouting = {
  request: { method: "GET" as const, url: "/season-team-fixtures", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTeamScoringConcedingRouting = {
  request: { method: "GET" as const, url: "/season-team-scoring-conceding", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTeamPositionHistoryRouting = {
  request: { method: "GET" as const, url: "/season-team-position-history", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonUniqueTeamStatsRouting = {
  request: { method: "GET" as const, url: "/season-unique-team-stats", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonVenuesRouting = {
  request: { method: "GET" as const, url: "/season-venues", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getUniqueTournamentInfoRouting = {
  request: { method: "GET" as const, url: "/unique-tournament-info", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getUniqueTournamentSeasonsRouting = {
  request: { method: "GET" as const, url: "/unique-tournament-seasons", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getUniqueTournamentSeasonsWinnersRouting = {
  request: { method: "GET" as const, url: "/unique-tournament-seasons-winners", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

export const resourceProperty: INodeProperties = {
  displayName: 'Resource',
  name: 'resource',
  type: 'options',
  noDataExpression: true,
  options: [
    { name: "Live", value: "live" },
    { name: "Match", value: "match" },
    { name: "Season", value: "season" },
    { name: "Team", value: "team" },
    { name: "Tournament", value: "tournament" },
  ],
  default: "live",
};

export const operationProperties: INodeProperties[] = [
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  displayOptions: { show: { resource: ["live"] } },
  default: "getLivescoreFixtures",
  options: [
  {
    name: "Get A Season's Live Score Fixtures",
    value: "getLivescoreFixtures",
    action: 'Get a season s live score fixtures',
    description: "Get a season's live-score fixtures",
    displayOptions: { show: { resource: ["live"] } },
    routing: getLivescoreFixturesRouting,
  },
  ],
},
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  displayOptions: { show: { resource: ["match"] } },
  default: "getMatches",
  options: [
  {
    name: "Get Basketball Matches For A Date",
    value: "getMatches",
    action: 'Get basketball matches for a date',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchesRouting,
  },
  {
    name: "Get Previous/next Match Around A Date",
    value: "getMatchNavigation",
    action: 'Get previous next match around a date',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchNavigationRouting,
  },
  {
    name: "Get Match Context And Venue",
    value: "getMatchInfo",
    action: 'Get match context and venue',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchInfoRouting,
  },
  {
    name: "Get Match Overview And History Links",
    value: "getMatchStats",
    action: 'Get match overview and history links',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchStatsRouting,
  },
  {
    name: "Get Per Period Team Box Score",
    value: "getMatchDetailedStats",
    action: 'Get per period team box score',
    description: "Get per-period team box score",
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchDetailedStatsRouting,
  },
  {
    name: "Get Team Stat Totals",
    value: "getMatchDetails",
    action: 'Get team stat totals',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchDetailsRouting,
  },
  {
    name: "Get Team Stat Totals With Period Splits",
    value: "getMatchDetailsExtended",
    action: 'Get team stat totals with period splits',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchDetailsExtendedRouting,
  },
  {
    name: "Get Full Match Timeline",
    value: "getMatchTimeline",
    action: 'Get full match timeline',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchTimelineRouting,
  },
  {
    name: "Get Recent Timeline Delta",
    value: "getMatchTimelineDelta",
    action: 'Get recent timeline delta',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchTimelineDeltaRouting,
  },
  {
    name: "Get Match Lineups And Players",
    value: "getMatchSquads",
    action: 'Get match lineups and players',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchSquadsRouting,
  },
  {
    name: "Get Match Situation Points",
    value: "getMatchSituations",
    action: 'Get match situation points',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchSituationsRouting,
  },
  {
    name: "Get Both Teams' Form For A Match",
    value: "getMatchForm",
    action: 'Get both teams form for a match',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchFormRouting,
  },
  {
    name: "Get Match Head To Head Relations",
    value: "getMatchHead2head",
    action: 'Get match head to head relations',
    description: "Get match head-to-head relations",
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchHead2headRouting,
  },
  {
    name: "Get Standings Slice For A Match",
    value: "getMatchTableSlice",
    action: 'Get standings slice for a match',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchTableSliceRouting,
  },
  ],
},
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  displayOptions: { show: { resource: ["season"] } },
  default: "getSeasonFixtures",
  options: [
  {
    name: "Get A Season's Fixtures And Results",
    value: "getSeasonFixtures",
    action: 'Get a season s fixtures and results',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonFixturesRouting,
  },
  {
    name: "Get Competition Standings",
    value: "getSeasonTables",
    action: 'Get competition standings',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTablesRouting,
  },
  {
    name: "Get Season Teams And Structure",
    value: "getSeasonTeams",
    action: 'Get season teams and structure',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTeamsRouting,
  },
  {
    name: "Get Season League Summary Metrics",
    value: "getSeasonLeagueSummary",
    action: 'Get season league summary metrics',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonLeagueSummaryRouting,
  },
  {
    name: "Get Season Scoring Profiles",
    value: "getSeasonScoring",
    action: 'Get season scoring profiles',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonScoringRouting,
  },
  {
    name: "Get A Season's Most Recent Matches",
    value: "getSeasonLastx",
    action: 'Get a season s most recent matches',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonLastxRouting,
  },
  {
    name: "Get A Season's Upcoming Matches",
    value: "getSeasonNextMatches",
    action: 'Get a season s upcoming matches',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonNextMatchesRouting,
  },
  {
    name: "Get Season Over/under Line Statistics",
    value: "getSeasonOverUnder",
    action: 'Get season over under line statistics',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonOverUnderRouting,
  },
  {
    name: "Get A Team's Season Fixtures",
    value: "getSeasonTeamFixtures",
    action: 'Get a team s season fixtures',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTeamFixturesRouting,
  },
  {
    name: "Get A Team's Scoring/conceding Profile",
    value: "getSeasonTeamScoringConceding",
    action: 'Get a team s scoring conceding profile',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTeamScoringConcedingRouting,
  },
  {
    name: "Get Weekly League Position History",
    value: "getSeasonTeamPositionHistory",
    action: 'Get weekly league position history',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTeamPositionHistoryRouting,
  },
  {
    name: "Get Per Team Season Stat Totals",
    value: "getSeasonUniqueTeamStats",
    action: 'Get per team season stat totals',
    description: "Get per-team season stat totals",
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonUniqueTeamStatsRouting,
  },
  {
    name: "Get Season Venues",
    value: "getSeasonVenues",
    action: 'Get season venues',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonVenuesRouting,
  },
  ],
},
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  displayOptions: { show: { resource: ["team"] } },
  default: "getTeamLastx",
  options: [
  {
    name: "Get A Team's Last Matches",
    value: "getTeamLastx",
    action: 'Get a team s last matches',
    displayOptions: { show: { resource: ["team"] } },
    routing: getTeamLastxRouting,
  },
  {
    name: "Get A Team's Extended Last Matches",
    value: "getTeamLastxExtended",
    action: 'Get a team s extended last matches',
    displayOptions: { show: { resource: ["team"] } },
    routing: getTeamLastxExtendedRouting,
  },
  {
    name: "Get A Team's Upcoming Matches",
    value: "getTeamNextx",
    action: 'Get a team s upcoming matches',
    displayOptions: { show: { resource: ["team"] } },
    routing: getTeamNextxRouting,
  },
  {
    name: "Get A Team's Streaks And Form",
    value: "getTeamStreaks",
    action: 'Get a team s streaks and form',
    displayOptions: { show: { resource: ["team"] } },
    routing: getTeamStreaksRouting,
  },
  {
    name: "Get A Team's Usual Lineup",
    value: "getTeamUsualLineup",
    action: 'Get a team s usual lineup',
    displayOptions: { show: { resource: ["team"] } },
    routing: getTeamUsualLineupRouting,
  },
  {
    name: "Get Recent Meetings Between Two Teams",
    value: "getTeamVersusRecent",
    action: 'Get recent meetings between two teams',
    displayOptions: { show: { resource: ["team"] } },
    routing: getTeamVersusRecentRouting,
  },
  {
    name: "Get Head To Head History Between Two Teams",
    value: "getH2hVersus",
    action: 'Get head to head history between two teams',
    description: "Get head-to-head history between two teams",
    displayOptions: { show: { resource: ["team"] } },
    routing: getH2hVersusRouting,
  },
  ],
},
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  displayOptions: { show: { resource: ["tournament"] } },
  default: "getBasketballLeagues",
  options: [
  {
    name: "Get Basketball Competitions For A Date",
    value: "getBasketballLeagues",
    action: 'Get basketball competitions for a date',
    displayOptions: { show: { resource: ["tournament"] } },
    routing: getBasketballLeaguesRouting,
  },
  {
    name: "Get Unique Tournament Info",
    value: "getUniqueTournamentInfo",
    action: 'Get unique tournament info',
    displayOptions: { show: { resource: ["tournament"] } },
    routing: getUniqueTournamentInfoRouting,
  },
  {
    name: "Get Unique Tournament Seasons",
    value: "getUniqueTournamentSeasons",
    action: 'Get unique tournament seasons',
    displayOptions: { show: { resource: ["tournament"] } },
    routing: getUniqueTournamentSeasonsRouting,
  },
  {
    name: "Get Unique Tournament Season Winners",
    value: "getUniqueTournamentSeasonsWinners",
    action: 'Get unique tournament season winners',
    displayOptions: { show: { resource: ["tournament"] } },
    routing: getUniqueTournamentSeasonsWinnersRouting,
  },
  ],
}
];

export const parameterProperties: INodeProperties[] = [
{
  displayName: "Date",
  name: "date",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 2026-12-27",
  description: "Calendar date in YYYY-MM-DD (UTC)",
  displayOptions: { show: { resource: ["tournament"], operation: ["getBasketballLeagues"] } },
  routing: { send: { type: "query", property: "date" } },
},
{
  displayName: "Date",
  name: "date",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 2026-12-27",
  description: "Calendar date in YYYY-MM-DD (UTC)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatches"] } },
  routing: { send: { type: "query", property: "date" } },
},
{
  displayName: "Date",
  name: "date",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 2026-12-27",
  description: "Calendar date in YYYY-MM-DD (UTC)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchNavigation"] } },
  routing: { send: { type: "query", property: "date" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonFixtures"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["live"], operation: ["getLivescoreFixtures"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchInfo"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchStats"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchDetailedStats"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchDetails"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchDetailsExtended"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchTimeline"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchTimelineDelta"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchSquads"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchSituations"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchForm"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchHead2head"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 73720066,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchTableSlice"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 3429,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_matches, get_season_teams or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamLastx"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Count",
  name: "count",
  type: "number",
  default: 10,
  typeOptions: { minValue: 1, maxValue: 30 },
  description: "Number of recent matches (1-30)",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamLastx"] } },
  routing: { send: { type: "query", property: "count" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 3429,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_matches, get_season_teams or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamLastxExtended"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 3429,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_matches, get_season_teams or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamNextx"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "number",
  default: 50,
  typeOptions: { minValue: 1, maxValue: 30 },
  description: 'Max number of results to return',
  displayOptions: { show: { resource: ["team"], operation: ["getTeamNextx"] } },
  routing: { send: { type: "query", property: "limit" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 3429,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_matches, get_season_teams or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamStreaks"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 3429,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_matches, get_season_teams or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamUsualLineup"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamUsualLineup"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 3429,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_matches, get_season_teams or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamVersusRecent"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Opponent Uid",
  name: "opponentUid",
  type: "number",
  required: true,
  default: 3437,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID of the opponent from team.teamUid (for example from get_season_teams)",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamVersusRecent"] } },
  routing: { send: { type: "query", property: "opponentUid" } },
},
{
  displayName: "Count",
  name: "count",
  type: "number",
  default: 5,
  typeOptions: { minValue: 1, maxValue: 30 },
  description: "Number of recent meetings (1-30)",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamVersusRecent"] } },
  routing: { send: { type: "query", property: "count" } },
},
{
  displayName: "Team Uid1",
  name: "teamUid1",
  type: "number",
  required: true,
  default: 3429,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_matches, get_season_teams or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getH2hVersus"] } },
  routing: { send: { type: "query", property: "teamUid1" } },
},
{
  displayName: "Team Uid2",
  name: "teamUid2",
  type: "number",
  required: true,
  default: 3437,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID of the opponent from team.teamUid (for example from get_season_teams)",
  displayOptions: { show: { resource: ["team"], operation: ["getH2hVersus"] } },
  routing: { send: { type: "query", property: "teamUid2" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "string",
  default: "",
  placeholder: "e.g. 73720066",
  description: "Match ID from get_matches, get_season_fixtures or get_livescore_fixtures (field matchId)",
  displayOptions: { show: { resource: ["team"], operation: ["getH2hVersus"] } },
  routing: { send: { type: "query", property: "matchId", value: "={{$value || undefined}}" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTables"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeams"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonLeagueSummary"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonScoring"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonLastx"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "number",
  default: 50,
  typeOptions: { minValue: 1, maxValue: 100 },
  description: 'Max number of results to return',
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonLastx"] } },
  routing: { send: { type: "query", property: "limit" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonNextMatches"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Sport Day",
  name: "sportDay",
  type: "number",
  default: 1,
  typeOptions: { minValue: 1, maxValue: 30 },
  description: "Upcoming day window (default 1)",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonNextMatches"] } },
  routing: { send: { type: "query", property: "sportDay" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonOverUnder"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamFixtures"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 3429,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_matches, get_season_teams or get_team_lastx",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamFixtures"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamScoringConceding"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 3429,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_matches, get_season_teams or get_team_lastx",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamScoringConceding"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "number",
  default: 50,
  typeOptions: { minValue: -1, maxValue: 100 },
  description: 'Max number of results to return',
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamScoringConceding"] } },
  routing: { send: { type: "query", property: "limit" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamPositionHistory"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uids",
  name: "teamUids",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 3429/3437",
  description: 'Slash-separated 1-20 unique team IDs, e.g. 3429/3437. Get each teamUid from get_season_teams[].teamUid.',
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamPositionHistory"] } },
  routing: { send: { type: "query", property: "teamUids" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonUniqueTeamStats"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 142074,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_basketball_leagues, get_unique_tournament_seasons or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonVenues"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Unique Tournament ID",
  name: "uniqueTournamentId",
  type: "number",
  required: true,
  default: 132,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique tournament ID from get_basketball_leagues tournaments[].uniqueTournamentId or tournament.uniqueTournamentId",
  displayOptions: { show: { resource: ["tournament"], operation: ["getUniqueTournamentInfo"] } },
  routing: { send: { type: "query", property: "uniqueTournamentId" } },
},
{
  displayName: "Unique Tournament ID",
  name: "uniqueTournamentId",
  type: "number",
  required: true,
  default: 132,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique tournament ID from get_basketball_leagues tournaments[].uniqueTournamentId or tournament.uniqueTournamentId",
  displayOptions: { show: { resource: ["tournament"], operation: ["getUniqueTournamentSeasons"] } },
  routing: { send: { type: "query", property: "uniqueTournamentId" } },
},
{
  displayName: "Unique Tournament ID",
  name: "uniqueTournamentId",
  type: "number",
  required: true,
  default: 132,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique tournament ID from get_basketball_leagues tournaments[].uniqueTournamentId or tournament.uniqueTournamentId",
  displayOptions: { show: { resource: ["tournament"], operation: ["getUniqueTournamentSeasonsWinners"] } },
  routing: { send: { type: "query", property: "uniqueTournamentId" } },
}
];

export const outputProperties: INodeProperties[] = [
  {
    displayName: 'Output',
    name: 'outputMode',
    type: 'options',
    options: [
      { name: 'Raw', value: 'raw' },
      { name: 'Selected Fields', value: 'selected' },
      { name: 'Simplified', value: 'simplified' },
    ],
    default: 'raw',
    description: 'Whether to return the raw response, a simplified subset, or selected top-level fields',
  },
  {
    displayName: 'Selected Fields',
    name: 'selectedFields',
    type: 'string',
    default: '',
    displayOptions: { show: { outputMode: ['selected'] } },
    description: 'Comma-separated top-level field names to return, for example ID,name,price',
  },
];
