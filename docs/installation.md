# Installation guide

This guide explains how to install and configure the CypressBDD framework.

## 1. Install prerequisites

Install:

- **Node.js 20 or newer**
- **npm**, included with Node.js
- A browser supported by Cypress, such as Chrome or Electron
- Git

Verify Node.js and npm:

```bash
node --version
npm --version
```

## 2. Get the project

Install Git using one of these commands:

macOS with Homebrew:

```bash
brew install git
```

Ubuntu/Debian:

```bash
sudo apt update
sudo apt install git
```

Windows:

Download Git from <https://git-scm.com/download/win>, or install it with
winget:

```powershell
winget install --id Git.Git
```

Verify and configure Git:

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Clone the project:

```bash
git clone https://github.com/trambak1912/CypressBDD.git
cd CypressBDD
```

If GitHub CLI is installed, it can also clone the project:

```bash
gh repo clone trambak1912/CypressBDD
cd CypressBDD
```

## GitHub CLI setup, optional

Install GitHub CLI if it is not already available:

macOS:

```bash
brew install gh
```

Ubuntu/Debian:

```bash
sudo apt update
sudo apt install gh
```

Windows:

```powershell
winget install --id GitHub.cli
```

Sign in:

```bash
gh auth login
gh auth status
```

## 3. Install dependencies

```bash
npm install
```

The dependencies are listed in `package.json`. For a clean, repeatable CI
installation, use:

```bash
npm ci
```

`npm ci` requires the committed `package-lock.json`.

## 4. Install Cypress

```bash
npx cypress install
npx cypress verify
```

The verify command confirms that the Cypress application can start.

## 5. Create the local environment file

macOS/Linux:

```bash
cp .env.example .env
```

PowerShell:

```powershell
Copy-Item .env.example .env
```

Command Prompt:

```bat
copy .env.example .env
```

The `.env` file contains test credential variables. Never commit it to Git.

## 6. Configure environment URLs

Edit the environment JSON files:

```text
config/environments/dev.json
config/environments/qa.json
config/environments/sit.json
config/environments/uat.json
```

Example:

```json
{
  "environment": "QA",
  "baseUrl": "https://qa.example.com",
  "apiBaseUrl": "https://qa-api.example.com"
}
```

- `baseUrl` is used for browser visits.
- `apiBaseUrl` is used for API requests.
- Replace example domains with real test environment domains.

## 7. Configure credentials

Update `.env` using environment-specific names:

```dotenv
DEV_USERNAME=test-user
DEV_PASSWORD=test-password

QA_USERNAME=test-user
QA_PASSWORD=test-password

SIT_USERNAME=test-user
SIT_PASSWORD=test-password

UAT_USERNAME=test-user
UAT_PASSWORD=test-password
```

Use test accounts only. Do not store real passwords or secrets in source files,
fixtures, screenshots, or logs.

## 8. Verify static setup

```bash
npm run typecheck
npm run lint
npm run format:check
```

All three commands should complete successfully.

Before adding or changing framework code, also review the architecture:

- [Framework architecture](./framework-architecture.md)
- [Execution and CI strategy](./ci-cd.md)
- [Test reporting](./reporting.md)

## 9. Run a test

Confirm that the application is running and that its URL is correct. Then run:

```bash
npm run cy:qa
```

Or open Cypress interactively:

```bash
npm run cy:qa:open
```
