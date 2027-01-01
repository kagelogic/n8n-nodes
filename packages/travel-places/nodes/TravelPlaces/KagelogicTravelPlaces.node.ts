/**
 * @purpose Declarative n8n node for Kagelogic Travel Places.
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

export class KagelogicTravelPlaces implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Kagelogic Travel Places",
    name: "kagelogicTravelPlaces",
    icon: {
      light: 'file:../../icons/kagelogic-light.png',
      dark: 'file:../../icons/kagelogic-dark.png',
    },
    group: ['input'],
    version: 1,
    subtitle: "={{$parameter[\"operation\"]}}",
    description: "Search travel places, listings, reviews, amenities, and media through the Kagelogic API",
    defaults: { name: "Kagelogic Travel Places" },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: "kagelogicTravelPlacesApi", required: true }],
    requestDefaults: { baseURL: "https://api.kagelogic.com/v1/travel-places", headers: { Accept: 'application/json' } },
    properties: [operationProperty, ...parameterProperties, ...outputProperties],
  };
}
