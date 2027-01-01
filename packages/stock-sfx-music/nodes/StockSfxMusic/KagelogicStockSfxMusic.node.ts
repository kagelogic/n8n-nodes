/**
 * @purpose Declarative n8n node for Kagelogic Stock SFX & Music.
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

export class KagelogicStockSfxMusic implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Kagelogic Stock SFX & Music",
    name: "kagelogicStockSfxMusic",
    icon: {
      light: 'file:../../icons/kagelogic-light.png',
      dark: 'file:../../icons/kagelogic-dark.png',
    },
    group: ['input'],
    version: 1,
    subtitle: "={{$parameter[\"operation\"]}}",
    description: "Search royalty-free stock music and sound effects through the Kagelogic API",
    defaults: { name: "Kagelogic Stock SFX & Music" },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: "kagelogicStockSfxMusicApi", required: true }],
    requestDefaults: { baseURL: "https://api.kagelogic.com/v1/stock-sfx-music", headers: { Accept: 'application/json' } },
    properties: [operationProperty, ...parameterProperties, ...outputProperties],
  };
}
