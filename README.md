# Safari (and more) browser testing

This is a boilerplate based on  [Playwright](https://playwright.dev/) and a small solution for developers
willing to test their web-aplication in a Safari browser instance on Windows.

The script navigates to a login page, fills in the credentials, and submits the form.
Consider this scenario as a boilerplate to be adapted to your use-case.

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

## Running the browser from the command line

| Command                | Browser                 |
|------------------------|-------------------------|
| `npm run test:safari`  | WebKit (Safari)         |
| `npm run test:chrome`  | Chromium (Untested yet) |
| `npm run test:firefox` | Firefox (Untested yet)  |

Tests run in **headed** mode (visible browser). Playwright automatically opens a pause panel (`page.pause()`) after login for manual inspection or recording of
additional actions.

## Running the browser from a desktop icon on Windows

- Navigate the files manager to the project root and open the ``./scripts`` folder.
- Add a shortcut to the file ``SafariTest.bat`` - for instance by pressing alt+dragging it to the desktop for instance
- Rename and change the shortcut icon to your liking... 🪄

## Project structure

```
.
├── .env                   # Environment variables (not committed)
├── playwright.config.ts   # Playwright configuration
├── tests/
│   └── browser.test.ts    # Main test script
└── package.json
```

