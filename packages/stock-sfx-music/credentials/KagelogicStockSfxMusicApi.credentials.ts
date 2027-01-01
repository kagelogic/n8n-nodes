/**
 * @purpose Package-owned Bearer credential for Kagelogic Stock SFX & Music.
 * @rationale Community-node lint forbids reusing credentials owned by another package, so each
 *   Kagelogic package owns a uniquely named credential and injects the user's API key as a Bearer token.
 * @invariants The token is a password field, encrypted by n8n, never logged, and never embedded
 *   in node parameters.
 */
import type {
  IAuthenticateGeneric,
  Icon,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class KagelogicStockSfxMusicApi implements ICredentialType {
  name = "kagelogicStockSfxMusicApi";
  displayName = "Kagelogic Stock SFX & Music API";
  icon: Icon = {
    light: 'file:../icons/kagelogic-light.png',
    dark: 'file:../icons/kagelogic-dark.png',
  };
  documentationUrl = "https://api.kagelogic.com/api-docs/stock-sfx-music/";
  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
      description: 'Kagelogic API key from the dashboard',
    },
  ];
  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: { headers: { Authorization: '=Bearer {{$credentials.apiKey}}' } },
  };
  test: ICredentialTestRequest = {
    request: {
      "baseURL": "https://api.kagelogic.com/v1/stock-sfx-music",
      "method": "GET",
      "url": "/search-music",
      "qs": {
        "query": "dark",
        "limit": "1"
      }
    },
  };
}
