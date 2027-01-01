/**
 * @purpose Package-owned Bearer credential for the Kagelogic App Reviews node.
 * @rationale n8n community-node lint forbids referencing credentials owned by another package
 *   (`no-credential-reuse`), so each Kagelogic package owns a uniquely named credential and
 *   injects the user's API key as a Bearer token. The name is unique per package to avoid
 *   cross-package credential-type collisions.
 * @invariants The token is a password field, is encrypted by n8n, and is never logged or
 *   embedded in node parameters; the credential only adds the Authorization header.
 */
import type {
  IAuthenticateGeneric,
  Icon,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class KagelogicAppReviewsApi implements ICredentialType {
  name = 'kagelogicAppReviewsApi';

  displayName = 'Kagelogic App Reviews API';

  icon: Icon = {
    light: 'file:../icons/kagelogic-light.png',
    dark: 'file:../icons/kagelogic-dark.png',
  };

  documentationUrl = 'https://api.kagelogic.com/api-docs/app-reviews/';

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
    properties: {
      headers: {
        Authorization: '=Bearer {{$credentials.apiKey}}',
      },
    },
  };

  test: ICredentialTestRequest = {
    request: {
      baseURL: 'https://api.kagelogic.com/v1/app-reviews',
      method: 'GET',
      url: '/get_app_store_reviews',
      qs: {
        id: '551587254',
        country: 'id',
        sort: 'RECENT',
        page: '1',
      },
    },
  };
}
