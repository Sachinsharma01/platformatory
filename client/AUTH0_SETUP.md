# Auth0 Setup Instructions

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
VITE_AUTH0_CLIENT_ID=your-auth0-client-id-here
```

Note: Since this project uses Vite, environment variables should be prefixed with `VITE_` instead of `REACT_APP_`.

## Auth0 Dashboard Configuration

1. Go to your Auth0 Dashboard
2. Navigate to Applications > Your App > Settings
3. Copy the Client ID and add it to your `.env` file
4. Update the following settings in your Auth0 application:

### Allowed Callback URLs
```
http://localhost:5173
http://localhost:3000
```

### Allowed Logout URLs
```
http://localhost:5173
http://localhost:3000
```

### Allowed Web Origins
```
http://localhost:5173
http://localhost:3000
```

## API Configuration

The application is configured to use the following Auth0 settings:
- Domain: `dev-68uoz3f5kpnl14i3.us.auth0.com`
- Audience: `https://dev-68uoz3f5kpnl14i3.us.auth0.com/api/v2/`

## Features Implemented

1. ✅ Auth0 React SDK integration
2. ✅ Login/Logout functionality
3. ✅ User profile display with avatar
4. ✅ Protected routes
5. ✅ Authenticated API calls with JWT tokens
6. ✅ Cart integration with authentication

## Usage

1. Install dependencies: `npm install`
2. Set up your `.env` file with the Auth0 Client ID
3. Start the development server: `npm run dev`
4. Click "Login" to authenticate with Auth0
5. All API calls will now include the JWT token in the Authorization header
