# Platformatory Client - React + TypeScript + Vite + Auth0

This is a React e-commerce client application with Auth0 authentication integration. The application includes product browsing, cart functionality, and secure API calls with JWT tokens.

## Features

- **Auth0 Authentication** - Secure login/logout with JWT tokens
- **Shopping Cart** - Add/remove items with backend synchronization
- **Product Catalog** - Browse and view product details
- **Protected Routes** - Authentication-required features
- **Responsive Design** - Mobile-first UI
- **Modern Stack** - React 19, TypeScript, Vite

## Auth0 Integration

This application uses Auth0 for authentication. All API calls are automatically authenticated with JWT tokens.

### Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Auth0:**
   - Create a `.env` file with your Auth0 Client ID:
     ```
     VITE_AUTH0_CLIENT_ID=your-auth0-client-id-here
     ```
   - See [AUTH0_SETUP.md](./AUTH0_SETUP.md) for detailed configuration

3. **Start development server:**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/          # React components
├── contexts/           # React contexts (Auth, Cart)
├── services/           # API services (authenticated & public)
├── config/             # Configuration files
└── pages/              # Page components
```

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
