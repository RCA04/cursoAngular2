import { AuthConfig } from 'angular-oauth2-oidc'

export  const auth  : AuthConfig = {
     issuer: 'https://accounts.google.com',
     redirectUri: window.location.origin,
     clientId: '393258926196-3f8lklv5l4ldjlt79fqbu8rsvei3fl39.apps.googleusercontent.com',
     scope: 'openid profile email',
     strictDiscoveryDocumentValidation: false
    }