# Safari (and more) browser-testing

Automated browser tests using [Playwright](https://playwright.dev/). The script navigates to a login page, fills in the credentials, and opens the pause inspector for manual exploration.

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- Playwright browsers installed:
  ```bash
  npx playwright install
  ```

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file at the project root:

```env
BASE_URL=https://localhost:4200/login
USERNAME=your_email
PASSWORD=your_password
```

> The `.env` file should not be committed — add it to `.gitignore`.

## Running tests

| Command               | Browser             |
|-----------------------|---------------------|
| `npm run test:chrome` | Chromium            |
| `npm run test:firefox`| Firefox             |
| `npm run test:safari` | WebKit (Safari)     |

Tests run in **headed** mode (visible browser). Playwright automatically opens a pause panel (`page.pause()`) after login for manual inspection or recording of additional actions.

## Project structure

```
.
├── .env                   # Environment variables (not committed)
├── playwright.config.ts   # Playwright configuration
├── tests/
│   └── browser.test.ts    # Main test script
└── package.json
```

## To-do

- Update this ReadMe
- Enhance and document the utils .bat scripts
