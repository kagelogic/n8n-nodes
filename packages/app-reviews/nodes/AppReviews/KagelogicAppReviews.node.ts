/**
 * @purpose Declarative n8n node for the Kagelogic App Reviews service.
 * @rationale Uses a package-owned Bearer credential and request routing only, so the package
 *   stays a thin public wrapper with no runtime dependencies or private platform code.
 * @invariants Only GET requests to the fixed Kagelogic Gateway base URL are made; the node
 *   never reads environment variables or files; all operations remain available as AI tools.
 */
import {
  NodeConnectionTypes,
  type ICredentialTestFunction,
  type INodeType,
  type INodeTypeDescription,
} from 'n8n-workflow';
import {
  appStoreProperties,
  operationProperty,
  outputProperties,
  playStoreProperties,
} from './operations';

const KAGELOGIC_API_KEY_REGEX = /^sk_[0-9a-f]{32}_[0-9a-f]{32}\.[A-Za-z0-9_-]{43}$/;

// Format-only test: a live REST call would consume credits on every credential save.
// The first operation is the authoritative live authorization check.
const validateKagelogicApiKey: ICredentialTestFunction = async (credential) => {
  const apiKey = credential.data?.apiKey;
  if (typeof apiKey !== 'string' || !KAGELOGIC_API_KEY_REGEX.test(apiKey.trim())) {
    return {
      status: 'Error',
      message: 'Kagelogic API key format is invalid. Copy the key from the dashboard.',
    };
  }
  return {
    status: 'OK',
    message: 'Kagelogic API key format is valid. Live authorization is checked on the first operation.',
  };
};

export class KagelogicAppReviews implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Kagelogic App Reviews',
    name: 'kagelogicAppReviews',
    icon: {
      light: 'file:../../icons/kagelogic-light.png',
      dark: 'file:../../icons/kagelogic-dark.png',
    },
    group: ['input'],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: 'Read Apple App Store and Google Play reviews through the Kagelogic API',
    defaults: {
      name: 'Kagelogic App Reviews',
    },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [
      {
        name: 'kagelogicAppReviewsApi',
        required: true,
        testedBy: 'validateKagelogicApiKey',
      },
    ],
    requestDefaults: {
      baseURL: 'https://api.kagelogic.com/v1/app-reviews',
      headers: {
        Accept: 'application/json',
      },
    },
    properties: [
      operationProperty,
      ...appStoreProperties,
      ...playStoreProperties,
      ...outputProperties,
    ],
  };

  methods = {
    credentialTest: {
      validateKagelogicApiKey,
    },
  };
}
