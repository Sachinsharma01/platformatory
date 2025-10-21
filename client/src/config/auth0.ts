export const auth0Config = {
  domain: "dev-68uoz3f5kpnl14i3.us.auth0.com",
  clientId: import.meta.env.VITE_AUTH0_CLIENT_ID || "RLyGT76lgha3JJbf8tO5LaXoSOJIB7xH", // You'll need to get this from Auth0 dashboard
  audience: "https://dev-68uoz3f5kpnl14i3.us.auth0.com/api/v2/",
  redirectUri: window.location.origin,
  scope: "openid profile email",
  cacheLocation: "localstorage" as const,
  useRefreshTokens: true,
};
