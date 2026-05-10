# Requirements — Tip Calculator

## What to build
A single-page web app that calculates a restaurant tip and total.

## Features
- Input field for the bill amount (numeric, accepts decimals)
- Buttons or slider for tip percentage: 10%, 15%, 18%, 20%, custom
- Input field for number of people splitting the bill
- Display: tip amount, total amount, per-person amount
- Recalculates live as any input changes
- "Reset" button that clears all inputs

## Tech
- Plain HTML, CSS, JavaScript — no framework
- Single file: `index.html`
- No build step — must work by opening the file in Chrome
- Must deploy to Vercel as a static site

## File structure
- `index.html` — the app
- `app.test.js` — unit tests for the calculation functions
- `package.json` — Jest config for running tests
- `vercel.json` — optional, only if needed

## Acceptance criteria
- Entering a bill amount and selecting 18% shows the correct tip (bill × 0.18)
- Changing the number of people updates the per-person amount
- The custom tip input accepts a number and uses it for the calculation
- Clicking Reset clears all fields and resets the display to $0.00
- No console errors on load or during interaction
- Layout is usable at 375px width (mobile)

## Out of scope
- No backend, no localStorage, no authentication
- No theming, dark mode, or animations
