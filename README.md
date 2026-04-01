# Cypress Playground

![Demo](demo.gif)


An interactive learning playground for exploring **Cypress 15.x** features hands-on. A single-page mini-app with animations, timers, API calls, and 8 spec files demonstrating modern Cypress capabilities.

**38 tests. 8 specs. All passing.**

## Screenshots

### Landing Page
![Landing Page](docs/screenshots/01-landing-page.png)

### Logged In State
![Logged In](docs/screenshots/02-logged-in.png)

### Todo List with Items
![Todos Added](docs/screenshots/03-todos-added.png)

### Completed Todo
![Todo Completed](docs/screenshots/04-todo-completed.png)

### Search with Debounce
![Search Results](docs/screenshots/05-search-results.png)

### Dark Mode
![Dark Mode](docs/screenshots/06-dark-mode.png)

### API Data Loaded (Intercepted)
![API Data](docs/screenshots/07-api-data-loaded.png)

### Toast Notifications
![Toast Notification](docs/screenshots/08-toast-notification.png)

## Quick Start

```bash
npm install
npm run start    # starts server + opens Cypress GUI
```

Or run them separately:

```bash
npm run serve    # start app on http://localhost:3000
npm run cy:open  # open Cypress interactive runner
npm run cy:run   # run all tests headless with video
```

## Stack

- **Plain HTML/CSS/JS** — no frameworks, a single `index.html`
- **Cypress 15.x** — E2E test runner
- **cypress-axe** — accessibility auditing
- **`npx serve`** — zero-config local server

## The Test App

A single-page app with 8 interactive sections:

| Section | Purpose |
|---|---|
| **Animated Counter** | `setInterval`-based, perfect for `cy.clock()` / `cy.tick()` |
| **Todo List** | Add/remove/complete items, DOM manipulation |
| **Search with Debounce** | 300ms debounce, shows auto-wait |
| **Login Form** | Mock auth, demonstrates `cy.session()` |
| **API Data Loader** | Fetches from JSONPlaceholder, perfect for `cy.intercept()` |
| **Toast Notifications** | Appear/disappear with CSS transitions |
| **Dark Mode Toggle** | Visual state change, accessibility checks |
| **Image Gallery** | Lazy-loaded with `IntersectionObserver` |

## Spec Files

### `01-time-travel.cy.js` — DOM Snapshots & Time Travel
Interact with multiple sections — hover commands in the GUI to see the DOM at each moment. **The killer Cypress feature: visual debugging without console.log.**

### `02-auto-waiting.cy.js` — Automatic Retry & Assertions
Debounced search, toast notifications, lazy images — zero `sleep()` calls. **Cypress retries until timeout.**

### `03-network.cy.js` — `cy.intercept()` Network Control
Mock data, slow responses, 500 errors, modify responses on-the-fly. **Full network control visible in the command log.**

### `04-clock.cy.js` — `cy.clock()` & `cy.tick()` Time Manipulation
Freeze time, advance the counter by exact milliseconds, test debounce without waiting. **Control time itself.**

### `05-stubs-spies.cy.js` — `cy.stub()` & `cy.spy()`
Spy on `console.log`, stub `window.confirm`, stub `localStorage`. **Visual spy/stub tracking with call counts.**

### `06-session.cy.js` — `cy.session()` Auth Caching
Login once, cache, reuse across tests. **Modern auth pattern — login once, reuse everywhere.**

### `07-accessibility.cy.js` — `cypress-axe` A11y Auditing
WCAG 2 AA audits, keyboard navigation, dark mode contrast checks. **Automated a11y in your test suite.**

### `08-visual-workflow.cy.js` — Full Workflow Demo
Complete journey: login, todos, search, dark mode, API data, screenshots at each step. **The "movie" of your test.**

## What to Try in the GUI

1. **Time Travel**: Run any spec, then hover over commands in the left panel to see DOM snapshots
2. **Pin Commands**: Click a command to pin it and inspect the DOM at that moment
3. **Network Tab**: Run `03-network` and watch intercepted requests in the log
4. **Cypress Studio**: Click "Add Commands to Test" to record new interactions
5. **Screenshots & Video**: After `npm run cy:run`, check `cypress/screenshots/` and `cypress/videos/`

## Project Structure

```
cypress-playground/
  index.html                  # The interactive mini-app
  cypress.config.js           # Cypress configuration
  package.json                # Scripts and dependencies
  cypress/
    support/
      commands.js             # Custom cy.login() command with cy.session()
      e2e.js                  # Imports cypress-axe + commands
    e2e/
      01-time-travel.cy.js    # DOM snapshots
      02-auto-waiting.cy.js   # Auto-retry
      03-network.cy.js        # cy.intercept()
      04-clock.cy.js          # cy.clock() / cy.tick()
      05-stubs-spies.cy.js    # cy.stub() / cy.spy()
      06-session.cy.js        # cy.session()
      07-accessibility.cy.js  # cypress-axe
      08-visual-workflow.cy.js # Full workflow + screenshots
  docs/
    screenshots/              # App screenshots from test runs
```
