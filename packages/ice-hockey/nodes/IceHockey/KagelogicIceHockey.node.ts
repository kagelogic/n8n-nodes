/**
 * @purpose Declarative n8n node for Kagelogic Ice Hockey.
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

export class KagelogicIceHockey implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Kagelogic Ice Hockey",
    name: "kagelogicIceHockey",
    icon: {
      light: 'file:../../icons/kagelogic-light.png',
      dark: 'file:../../icons/kagelogic-dark.png',
    },
    group: ['input'],
    version: 1,
    subtitle: "={{$parameter[\"resource\"] + \": \" + $parameter[\"operation\"]}}",
    description: "Read ice hockey matches, teams, competitions, and stats through the Kagelogic API",
    defaults: { name: "Kagelogic Ice Hockey" },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: "kagelogicIceHockeyApi", required: true }],
    requestDefaults: { baseURL: "https://api.kagelogic.com/v1/ice-hockey", headers: { Accept: 'application/json' } },
    properties: [resourceProperty, ...operationProperties, ...parameterProperties, ...outputProperties],
  };
}
