/**
 * @purpose Declarative n8n node for Kagelogic Stock Market.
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
  operationProperty,
  parameterProperties,
  outputProperties,
} from './operations';

export class KagelogicStockMarket implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Kagelogic Stock Market",
    name: "kagelogicStockMarket",
    icon: {
      light: 'file:../../icons/kagelogic-light.png',
      dark: 'file:../../icons/kagelogic-dark.png',
    },
    group: ['input'],
    version: 1,
    subtitle: "={{$parameter[\"operation\"]}}",
    description: "Read stock quotes, charts, company summaries, analyst views, financials, and news through the Kagelogic API",
    defaults: { name: "Kagelogic Stock Market" },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: "kagelogicStockMarketApi", required: true }],
    requestDefaults: { baseURL: "https://api.kagelogic.com/v1/stock-market", headers: { Accept: 'application/json' } },
    properties: [operationProperty, ...parameterProperties, ...outputProperties],
  };
}
