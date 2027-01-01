/**
 * @purpose Declarative n8n node for the Kagelogic Ongkir service.
 * @rationale Uses a package-owned Bearer credential and request routing only, so the package
 *   stays a thin public wrapper with no runtime dependencies or private platform code.
 * @invariants Only GET requests to the fixed Kagelogic Gateway base URL are made; the node
 *   never reads environment variables or files; all operations remain available as AI tools.
 */
import {
  NodeConnectionTypes,
  type INodeType,
  type INodeTypeDescription,
} from 'n8n-workflow';
import {
  areasProperties,
  operationProperty,
  outputProperties,
  ratesProperties,
} from './operations';

export class KagelogicOngkir implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Kagelogic Ongkir',
    name: 'kagelogicOngkir',
    icon: {
      light: 'file:../../icons/kagelogic-light.png',
      dark: 'file:../../icons/kagelogic-dark.png',
    },
    group: ['input'],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: 'Search Indonesian shipping areas and calculate courier rates through the Kagelogic API',
    defaults: {
      name: 'Kagelogic Ongkir',
    },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [
      {
        name: 'kagelogicOngkirApi',
        required: true,
      },
    ],
    requestDefaults: {
      baseURL: 'https://api.kagelogic.com/v1/ongkir',
      headers: {
        Accept: 'application/json',
      },
    },
    properties: [
      operationProperty,
      ...areasProperties,
      ...ratesProperties,
      ...outputProperties,
    ],
  };
}
