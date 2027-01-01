/**
 * @purpose Declarative n8n node for Kagelogic Text to Speech.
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

export class KagelogicTextToSpeech implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Kagelogic Text to Speech",
    name: "kagelogicTextToSpeech",
    icon: {
      light: 'file:../../icons/kagelogic-light.png',
      dark: 'file:../../icons/kagelogic-dark.png',
    },
    group: ['input'],
    version: 1,
    subtitle: "={{$parameter[\"operation\"]}}",
    description: "Generate MP3 voiceovers and list voices through the Kagelogic API",
    defaults: { name: "Kagelogic Text to Speech" },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: "kagelogicTextToSpeechApi", required: true }],
    requestDefaults: { baseURL: "https://api.kagelogic.com/v1/text-to-speech", headers: { Accept: 'application/json' } },
    properties: [operationProperty, ...parameterProperties, ...outputProperties],
  };
}
