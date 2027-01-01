/**
 * @purpose Declarative n8n node for Kagelogic Football.
 * @rationale Uses a package-owned Bearer credential and request routing only, so the package
 *   stays a thin public wrapper with no runtime dependencies or private platform code.
 * @invariants Only requests to the fixed Kagelogic Gateway base URL are made; the node never
 *   reads environment variables or files; every operation remains available as an AI tool.
 */
import {
  NodeConnectionTypes,
  type INodeType,
  type INodeTypeDescription,
} from 'n8n-workflow';
import {
  operationProperties,
  resourceProperty,
  parameterProperties,
  outputProperties,
} from './operations';

export class KagelogicFootball implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Kagelogic Football",
    name: "kagelogicFootball",
    icon: {
      light: 'file:../../icons/kagelogic-light.png',
      dark: 'file:../../icons/kagelogic-dark.png',
    },
    group: ['input'],
    version: 1,
    subtitle: "={{$parameter[\"resource\"] + \": \" + $parameter[\"operation\"]}}",
    description: "Read football matches, teams, seasons, tournaments, and live events through the Kagelogic API",
    defaults: { name: "Kagelogic Football" },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: "kagelogicFootballApi", required: true }],
    requestDefaults: { baseURL: "https://api.kagelogic.com/v1/football", headers: { Accept: 'application/json' } },
    properties: [resourceProperty, ...operationProperties, ...parameterProperties, ...outputProperties],
  };
}
