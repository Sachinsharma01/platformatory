import { expressjwt as jwt } from 'express-jwt';
import jwks from 'jwks-rsa';

// Auth0 configuration
const auth0Config = {
  domain: process.env.AUTH0_DOMAIN || '',
  audience: process.env.AUTH0_AUDIENCE || '',
  issuer: `https://${process.env.AUTH0_DOMAIN}/`,
};

// JWT verification middleware
export const auth0Middleware = jwt({
  secret: jwks.expressJwtSecret({
    cache: true,
    rateLimit: true,
    jwksRequestsPerMinute: 5,
    jwksUri: `https://${auth0Config.domain}/.well-known/jwks.json`
  }),
  audience: auth0Config.audience,
  issuer: auth0Config.issuer,
  algorithms: ['RS256']
}).unless({
  path: ['/health', '/api/auth/signup', '/api/auth/login']
});

// Auth0 configuration export
export default auth0Config;
