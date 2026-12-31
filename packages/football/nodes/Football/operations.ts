/**
 * @purpose Declarative operation, parameter, and response-shaping definitions for Kagelogic Football.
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

const getLiveEventsRouting = {
  request: { method: "GET" as const, url: "/live-events", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getEventsRouting = {
  request: { method: "GET" as const, url: "/events", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getConfigTreeRouting = {
  request: { method: "GET" as const, url: "/config-tree", preSend: [stripEmptyQuery] },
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

const getMatchFormRouting = {
  request: { method: "GET" as const, url: "/match-form", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchTableSliceRouting = {
  request: { method: "GET" as const, url: "/match-table-slice", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchMarketsRouting = {
  request: { method: "GET" as const, url: "/match-markets", preSend: [stripEmptyQuery] },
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

const getMatchSituationsRouting = {
  request: { method: "GET" as const, url: "/match-situations", preSend: [stripEmptyQuery] },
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

const getMatchDetailedStatsRouting = {
  request: { method: "GET" as const, url: "/match-detailed-stats", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchSquadsRouting = {
  request: { method: "GET" as const, url: "/match-squads", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMatchHead2headRouting = {
  request: { method: "GET" as const, url: "/match-head2head", preSend: [stripEmptyQuery] },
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

const getTeamVersusRecentRouting = {
  request: { method: "GET" as const, url: "/team-versus-recent", preSend: [stripEmptyQuery] },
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

const getH2hVersusRouting = {
  request: { method: "GET" as const, url: "/h2h-versus", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTablesRouting = {
  request: { method: "GET" as const, url: "/season-tables", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonFormTableRouting = {
  request: { method: "GET" as const, url: "/season-form-table", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTopCardsRouting = {
  request: { method: "GET" as const, url: "/season-top-cards", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTopGoalsRouting = {
  request: { method: "GET" as const, url: "/season-top-goals", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTopAssistsRouting = {
  request: { method: "GET" as const, url: "/season-top-assists", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTeamScoringConcedingRouting = {
  request: { method: "GET" as const, url: "/season-team-scoring-conceding", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonInjuriesRouting = {
  request: { method: "GET" as const, url: "/season-injuries", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTeamPositionHistoryRouting = {
  request: { method: "GET" as const, url: "/season-team-position-history", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonVenueStatsRouting = {
  request: { method: "GET" as const, url: "/season-venue-stats", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTeamFixturesRouting = {
  request: { method: "GET" as const, url: "/season-team-fixtures", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getRefereeSeasonStatsRouting = {
  request: { method: "GET" as const, url: "/referee-season-stats", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonOverUnderRouting = {
  request: { method: "GET" as const, url: "/season-over-under", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getUniqueTournamentInfoRouting = {
  request: { method: "GET" as const, url: "/unique-tournament-info", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonTeamsRouting = {
  request: { method: "GET" as const, url: "/season-teams", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonNextMatchesRouting = {
  request: { method: "GET" as const, url: "/season-next-matches", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getUniqueTournamentSeasonsRouting = {
  request: { method: "GET" as const, url: "/unique-tournament-seasons", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonVenuesRouting = {
  request: { method: "GET" as const, url: "/season-venues", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonFixturesRouting = {
  request: { method: "GET" as const, url: "/season-fixtures", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonLeagueSummaryRouting = {
  request: { method: "GET" as const, url: "/season-league-summary", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonGoalsRouting = {
  request: { method: "GET" as const, url: "/season-goals", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getCupBracketsRouting = {
  request: { method: "GET" as const, url: "/cup-brackets", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getLivescoreSeasonFixturesRouting = {
  request: { method: "GET" as const, url: "/livescore-season-fixtures", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonUniqueTeamStatsRouting = {
  request: { method: "GET" as const, url: "/season-unique-team-stats", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSeasonLastxRouting = {
  request: { method: "GET" as const, url: "/season-lastx", preSend: [stripEmptyQuery] },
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
  default: "getLiveEvents",
  options: [
  {
    name: "Get Live Football Events",
    value: "getLiveEvents",
    action: 'Get live football events',
    displayOptions: { show: { resource: ["live"] } },
    routing: getLiveEventsRouting,
  },
  {
    name: "Get Football Events For A Date",
    value: "getEvents",
    action: 'Get football events for a date',
    displayOptions: { show: { resource: ["live"] } },
    routing: getEventsRouting,
  },
  {
    name: "Get Live Score Season Fixtures",
    value: "getLivescoreSeasonFixtures",
    action: 'Get live score season fixtures',
    description: "Get live-score season fixtures",
    displayOptions: { show: { resource: ["live"] } },
    routing: getLivescoreSeasonFixturesRouting,
  },
  ],
},
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  displayOptions: { show: { resource: ["match"] } },
  default: "getMatchInfo",
  options: [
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
    name: "Get Match Team Form",
    value: "getMatchForm",
    action: 'Get match team form',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchFormRouting,
  },
  {
    name: "Get Match Standings Context",
    value: "getMatchTableSlice",
    action: 'Get match standings context',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchTableSliceRouting,
  },
  {
    name: "Get Match Betting Markets",
    value: "getMatchMarkets",
    action: 'Get match betting markets',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchMarketsRouting,
  },
  {
    name: "Get Full Match Timeline",
    value: "getMatchTimeline",
    action: 'Get full match timeline',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchTimelineRouting,
  },
  {
    name: "Get Match Timeline Delta",
    value: "getMatchTimelineDelta",
    action: 'Get match timeline delta',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchTimelineDeltaRouting,
  },
  {
    name: "Get Match Situation Points",
    value: "getMatchSituations",
    action: 'Get match situation points',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchSituationsRouting,
  },
  {
    name: "Get Match Team Stat Totals",
    value: "getMatchDetails",
    action: 'Get match team stat totals',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchDetailsRouting,
  },
  {
    name: "Get Match Stat Totals And Period Splits",
    value: "getMatchDetailsExtended",
    action: 'Get match stat totals and period splits',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchDetailsExtendedRouting,
  },
  {
    name: "Get Per Player Match Statistics",
    value: "getMatchDetailedStats",
    action: 'Get per player match statistics',
    description: "Get per-player match statistics",
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchDetailedStatsRouting,
  },
  {
    name: "Get Match Lineups And Substitutions",
    value: "getMatchSquads",
    action: 'Get match lineups and substitutions',
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchSquadsRouting,
  },
  {
    name: "Get Match Head To Head Context",
    value: "getMatchHead2head",
    action: 'Get match head to head context',
    description: "Get match head-to-head context",
    displayOptions: { show: { resource: ["match"] } },
    routing: getMatchHead2headRouting,
  },
  ],
},
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  displayOptions: { show: { resource: ["season"] } },
  default: "getSeasonTables",
  options: [
  {
    name: "Get Competition Standings Tables",
    value: "getSeasonTables",
    action: 'Get competition standings tables',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTablesRouting,
  },
  {
    name: "Get Competition Form Table",
    value: "getSeasonFormTable",
    action: 'Get competition form table',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonFormTableRouting,
  },
  {
    name: "Get Season Card Leaders",
    value: "getSeasonTopCards",
    action: 'Get season card leaders',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTopCardsRouting,
  },
  {
    name: "Get Season Top Goalscorers",
    value: "getSeasonTopGoals",
    action: 'Get season top goalscorers',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTopGoalsRouting,
  },
  {
    name: "Get Season Top Assist Providers",
    value: "getSeasonTopAssists",
    action: 'Get season top assist providers',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTopAssistsRouting,
  },
  {
    name: "Get Team Scoring And Conceding Profile",
    value: "getSeasonTeamScoringConceding",
    action: 'Get team scoring and conceding profile',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTeamScoringConcedingRouting,
  },
  {
    name: "Get Season Injuries And Suspensions",
    value: "getSeasonInjuries",
    action: 'Get season injuries and suspensions',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonInjuriesRouting,
  },
  {
    name: "Get Weekly League Position History",
    value: "getSeasonTeamPositionHistory",
    action: 'Get weekly league position history',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTeamPositionHistoryRouting,
  },
  {
    name: "Get Venue Statistics For A Season",
    value: "getSeasonVenueStats",
    action: 'Get venue statistics for a season',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonVenueStatsRouting,
  },
  {
    name: "Get A Team's Season Fixtures",
    value: "getSeasonTeamFixtures",
    action: 'Get a team s season fixtures',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTeamFixturesRouting,
  },
  {
    name: "Get Season Over/under Goal Statistics",
    value: "getSeasonOverUnder",
    action: 'Get season over under goal statistics',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonOverUnderRouting,
  },
  {
    name: "Get Teams And Structure For A Season",
    value: "getSeasonTeams",
    action: 'Get teams and structure for a season',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonTeamsRouting,
  },
  {
    name: "Get Upcoming Season Matches",
    value: "getSeasonNextMatches",
    action: 'Get upcoming season matches',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonNextMatchesRouting,
  },
  {
    name: "Get Season Venues",
    value: "getSeasonVenues",
    action: 'Get season venues',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonVenuesRouting,
  },
  {
    name: "Get All Season Fixtures",
    value: "getSeasonFixtures",
    action: 'Get all season fixtures',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonFixturesRouting,
  },
  {
    name: "Get League Summary Metrics",
    value: "getSeasonLeagueSummary",
    action: 'Get league summary metrics',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonLeagueSummaryRouting,
  },
  {
    name: "Get Season Goal Timing Statistics",
    value: "getSeasonGoals",
    action: 'Get season goal timing statistics',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonGoalsRouting,
  },
  {
    name: "Get Season Unique Team Stats",
    value: "getSeasonUniqueTeamStats",
    action: 'Get season unique team stats',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonUniqueTeamStatsRouting,
  },
  {
    name: "Get Recent Matches In A Season",
    value: "getSeasonLastx",
    action: 'Get recent matches in a season',
    displayOptions: { show: { resource: ["season"] } },
    routing: getSeasonLastxRouting,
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
    name: "Get A Team's Recent Matches",
    value: "getTeamLastx",
    action: 'Get a team s recent matches',
    displayOptions: { show: { resource: ["team"] } },
    routing: getTeamLastxRouting,
  },
  {
    name: "Get A Team's Extended Recent Matches",
    value: "getTeamLastxExtended",
    action: 'Get a team s extended recent matches',
    displayOptions: { show: { resource: ["team"] } },
    routing: getTeamLastxExtendedRouting,
  },
  {
    name: "Get Recent Meetings Between Two Teams",
    value: "getTeamVersusRecent",
    action: 'Get recent meetings between two teams',
    displayOptions: { show: { resource: ["team"] } },
    routing: getTeamVersusRecentRouting,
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
  default: "getConfigTree",
  options: [
  {
    name: "Get Football Competition Categories",
    value: "getConfigTree",
    action: 'Get football competition categories',
    displayOptions: { show: { resource: ["tournament"] } },
    routing: getConfigTreeRouting,
  },
  {
    name: "Get Referee Season Statistics",
    value: "getRefereeSeasonStats",
    action: 'Get referee season statistics',
    displayOptions: { show: { resource: ["tournament"] } },
    routing: getRefereeSeasonStatsRouting,
  },
  {
    name: "Get Tournament Metadata",
    value: "getUniqueTournamentInfo",
    action: 'Get tournament metadata',
    displayOptions: { show: { resource: ["tournament"] } },
    routing: getUniqueTournamentInfoRouting,
  },
  {
    name: "Get Seasons For A Tournament",
    value: "getUniqueTournamentSeasons",
    action: 'Get seasons for a tournament',
    displayOptions: { show: { resource: ["tournament"] } },
    routing: getUniqueTournamentSeasonsRouting,
  },
  {
    name: "Get Cup Bracket",
    value: "getCupBrackets",
    action: 'Get cup bracket',
    displayOptions: { show: { resource: ["tournament"] } },
    routing: getCupBracketsRouting,
  },
  {
    name: "Get Historical Tournament Winners",
    value: "getUniqueTournamentSeasonsWinners",
    action: 'Get historical tournament winners',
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
  placeholder: "e.g. 2026-12-24",
  description: "Calendar date in YYYY-MM-DD (UTC)",
  displayOptions: { show: { resource: ["live"], operation: ["getEvents"] } },
  routing: { send: { type: "query", property: "date" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "string",
  default: "",
  placeholder: "e.g. 72221496",
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["live"], operation: ["getEvents"] } },
  routing: { send: { type: "query", property: "matchId", value: "={{$value || undefined}}" } },
},
{
  displayName: "Team Name",
  name: "teamName",
  type: "string",
  default: "",
  placeholder: "e.g. Arsenal",
  description: "Optional case-insensitive team name substring filter (1-80 characters)",
  displayOptions: { show: { resource: ["live"], operation: ["getEvents"] } },
  routing: { send: { type: "query", property: "teamName", value: "={{$value || undefined}}" } },
},
{
  displayName: "Query",
  name: "query",
  type: "string",
  default: "",
  placeholder: "e.g. England",
  description: "Optional category/country/tournament search text",
  displayOptions: { show: { resource: ["tournament"], operation: ["getConfigTree"] } },
  routing: { send: { type: "query", property: "query", value: "={{$value || undefined}}" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchInfo"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchStats"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchForm"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchTableSlice"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchMarkets"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchTimeline"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchTimelineDelta"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchSituations"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchDetails"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchDetailsExtended"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchDetailedStats"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchSquads"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Match ID",
  name: "matchId",
  type: "number",
  required: true,
  default: 72221496,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["match"], operation: ["getMatchHead2head"] } },
  routing: { send: { type: "query", property: "matchId" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamLastx"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Count",
  name: "count",
  type: "number",
  default: 20,
  typeOptions: { minValue: 1, maxValue: 100 },
  description: "Number of recent matches to return (1-100)",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamLastx"] } },
  routing: { send: { type: "query", property: "count" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamLastxExtended"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamVersusRecent"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Opponent Uid",
  name: "opponentUid",
  type: "number",
  required: true,
  default: 35,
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
  typeOptions: { minValue: 1, maxValue: 20 },
  description: "Number of recent meetings to return (1-20)",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamVersusRecent"] } },
  routing: { send: { type: "query", property: "count" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamNextx"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "number",
  default: 50,
  typeOptions: { minValue: 1, maxValue: 50 },
  description: 'Max number of results to return',
  displayOptions: { show: { resource: ["team"], operation: ["getTeamNextx"] } },
  routing: { send: { type: "query", property: "limit" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamStreaks"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamUsualLineup"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["team"], operation: ["getTeamUsualLineup"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uid1",
  name: "teamUid1",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["team"], operation: ["getH2hVersus"] } },
  routing: { send: { type: "query", property: "teamUid1" } },
},
{
  displayName: "Team Uid2",
  name: "teamUid2",
  type: "number",
  required: true,
  default: 35,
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
  placeholder: "e.g. 72221496",
  description: "Match ID from get_events, get_live_events, or get_season_fixtures (field matchId)",
  displayOptions: { show: { resource: ["team"], operation: ["getH2hVersus"] } },
  routing: { send: { type: "query", property: "matchId", value: "={{$value || undefined}}" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTables"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonFormTable"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTopCards"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "string",
  default: "",
  placeholder: "e.g. 42",
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTopCards"] } },
  routing: { send: { type: "query", property: "teamUid", value: "={{$value || undefined}}" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTopGoals"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTopGoals"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTopAssists"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamScoringConceding"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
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
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonInjuries"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamPositionHistory"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uids",
  name: "teamUids",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 35/42",
  description: 'Slash-separated 1-20 unique team IDs, e.g. 35/42. Get each teamUid from get_season_teams[].teamUid.',
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamPositionHistory"] } },
  routing: { send: { type: "query", property: "teamUids" } },
},
{
  displayName: "Venue ID",
  name: "venueId",
  type: "number",
  required: true,
  default: 624,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Venue/stadium ID from get_season_venues venues[].venueId or get_match_info venue.venueId",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonVenueStats"] } },
  routing: { send: { type: "query", property: "venueId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonVenueStats"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamFixtures"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Team Uid",
  name: "teamUid",
  type: "number",
  required: true,
  default: 42,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique team ID from team.teamUid returned by get_events, get_season_teams, or get_team_lastx",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeamFixtures"] } },
  routing: { send: { type: "query", property: "teamUid" } },
},
{
  displayName: "Referee ID",
  name: "refereeId",
  type: "number",
  required: true,
  default: 138289,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Referee ID from get_match_info referee.refereeId; use a referee active in the requested season",
  displayOptions: { show: { resource: ["tournament"], operation: ["getRefereeSeasonStats"] } },
  routing: { send: { type: "query", property: "refereeId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["tournament"], operation: ["getRefereeSeasonStats"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonOverUnder"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Unique Tournament ID",
  name: "uniqueTournamentId",
  type: "number",
  required: true,
  default: 17,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique tournament ID from get_config_tree categories[].uniqueTournaments[].uniqueTournamentId or tournament.uniqueTournamentId",
  displayOptions: { show: { resource: ["tournament"], operation: ["getUniqueTournamentInfo"] } },
  routing: { send: { type: "query", property: "uniqueTournamentId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonTeams"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonNextMatches"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Sport Day",
  name: "sportDay",
  type: "number",
  default: 1,
  typeOptions: { minValue: 1, maxValue: 31 },
  description: "Upcoming day window (1-31, default 1)",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonNextMatches"] } },
  routing: { send: { type: "query", property: "sportDay" } },
},
{
  displayName: "Unique Tournament ID",
  name: "uniqueTournamentId",
  type: "number",
  required: true,
  default: 17,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique tournament ID from get_config_tree categories[].uniqueTournaments[].uniqueTournamentId or tournament.uniqueTournamentId",
  displayOptions: { show: { resource: ["tournament"], operation: ["getUniqueTournamentSeasons"] } },
  routing: { send: { type: "query", property: "uniqueTournamentId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonVenues"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonFixtures"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonLeagueSummary"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonGoals"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Cup ID",
  name: "cupId",
  type: "number",
  required: true,
  default: 93303,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Cup bracket ID from get_season_teams cups[].cupId or get_season_fixtures cups[].cupId",
  displayOptions: { show: { resource: ["tournament"], operation: ["getCupBrackets"] } },
  routing: { send: { type: "query", property: "cupId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["live"], operation: ["getLivescoreSeasonFixtures"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
  displayOptions: { show: { resource: ["season"], operation: ["getSeasonUniqueTeamStats"] } },
  routing: { send: { type: "query", property: "seasonId" } },
},
{
  displayName: "Season ID",
  name: "seasonId",
  type: "number",
  required: true,
  default: 140756,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Season ID from get_config_tree, get_unique_tournament_seasons, or season.seasonId in season responses",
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
  displayName: "Unique Tournament ID",
  name: "uniqueTournamentId",
  type: "number",
  required: true,
  default: 17,
  typeOptions: { minValue: 1, maxValue: 2147483647 },
  description: "Unique tournament ID from get_config_tree categories[].uniqueTournaments[].uniqueTournamentId or tournament.uniqueTournamentId",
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
