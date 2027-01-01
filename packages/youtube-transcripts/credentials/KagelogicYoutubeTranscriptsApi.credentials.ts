/**
 * @purpose Package-owned Bearer credential for Kagelogic YouTube Transcripts.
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

export class KagelogicYoutubeTranscriptsApi implements ICredentialType {
  name = "kagelogicYoutubeTranscriptsApi";
  displayName = "Kagelogic YouTube Transcripts API";
  icon: Icon = {
    light: 'file:../icons/kagelogic-light.png',
    dark: 'file:../icons/kagelogic-dark.png',
  };
  documentationUrl = "https://api.kagelogic.com/api-docs/youtube-transcripts/";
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
      "baseURL": "https://api.kagelogic.com/v1/youtube-transcripts",
      "method": "GET",
      "url": "/transcript-languages",
      "qs": {
        "videoId": "feu5PQvoCiA"
      }
    },
  };
}
