# Safari (and more) on Windows — a tiny Playwright boilerplate

A minimal [Playwright](https://playwright.dev/) setup for spinning up a Safari (WebKit) browser instance on Windows — handy for a quick cross-browser check without leaving your desk.

The test script navigates to a login page, fills in credentials, and pauses for manual inspection. Treat it as a starting point and adapt it to whatever you actually need.

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- Playwright browsers:
  ```bash
  npx playwright install
  ```

## Installation

```bash
npm install
```

## Configuration

Copy `.env.dist` to `.env` at the project root and fill in your values:

```env
BASE_URL=https://localhost:4200/login
USERNAME=your_email
PASSWORD=your_password
```

## Running from the command line

| Command                | Browser                    |
|------------------------|----------------------------|
| `npm run test:safari`  | WebKit (Safari)            |
| `npm run test:chrome`  | Chromium _(untested)_      |
| `npm run test:firefox` | Firefox _(untested)_       |

Browsers open in **headed** mode. Playwright's pause panel appears after login so you can inspect the page or record additional steps.

## Running from a desktop shortcut (Windows)

Open the `./utils` folder and create a shortcut to `SafariTest.bat` — holding Alt while dragging it to the desktop works well. Rename it and swap the icon to taste.

