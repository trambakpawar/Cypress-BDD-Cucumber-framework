# Installation

## Prerequisites

- Node.js 20 or newer and npm
- The application under test running or reachable at the configured URL

## Install

```bash
npm install
npx cypress install
```

`npm install` resolves the framework dependencies and creates `package-lock.json`.
Use `npm ci` for repeatable installs in CI after the lock file has been committed.

## Configure the target environment

Edit `config/environments/dev.json`, `qa.json`, `sit.json`, or `uat.json`. Each
file provides `baseUrl` and `apiBaseUrl`. Run the matching `npm run test:e2e:*`
command. The default URLs target a local application on port 3000.

Copy `.env.example` to `.env` for local overrides such as `CYPRESS_baseUrl`,
`CYPRESS_username`, and `CYPRESS_password`. The config loads `.env` locally.
Keep credentials out of source control; pass secrets through your CI secret
store and Cypress `CYPRESS_*` environment variables instead of committing them
to fixtures.
