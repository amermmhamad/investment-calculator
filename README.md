# Investment Calculator (React + Vite)

A simple React app that calculates yearly investment growth based on user inputs.

![investment-calculator](public/screenshot.png)

## Quick Start

```bash
npm install
npm run dev
```

Open the printed local URL to view the app.

## Scripts

- `npm run dev`: Start Vite dev server
- `npm run build`: Production build
- `npm run preview`: Preview production build locally
- `npm run lint`: Run ESLint
- `npm run format`: Format code with Prettier
- `npm run format:check`: Check formatting without writing

## Project Structure

```
/ (project root)
├─ index.html
├─ package.json
├─ src/
│  ├─ App.jsx
│  ├─ index.jsx
│  ├─ index.css
│  ├─ components/
│  │  ├─ UserInput.jsx
│  │  └─ Results.jsx
│  └─ util/
│     └─ investment.js
└─ public/
```

## How It Works

- `UserInput.jsx`: Controlled inputs for `initialInvestment`, `annualInvestment`, `expectedReturns`, and `duration`. On change, calls the parent with `(inputIdentifier, newValue)`.
- `App.jsx`: Holds `userInput` state and updates fields. Coerces input values to numbers using `+newValue`.
- `util/investment.js`: `calculateInvestmentResults({ initialInvestment, annualInvestment, expectedReturns, duration })` returns an array of yearly results with `interest` and `valueEndOfYear`.
- `Results.jsx`: Calls `calculateInvestmentResults(input)` and renders results (or logs during development).

## Tech Stack

- React 19
- Vite
- ESLint
