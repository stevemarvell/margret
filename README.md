# Margret

An Ionic React app scaffolded for mobile-first, responsive UI with accessibility (WCAG 2.0 AA) considerations. Includes unit tests (Vitest + Testing Library) and BDD tests using @cucumber/cucumber.

## Features

- Mobile-first and responsive UI via Ionic components and CSS utilities
- Accessibility:
  - Skip-to-content link (visible on focus) in `index.html`
  - Visible focus indicators for keyboard users
  - ARIA labels and roles on interactive elements
  - Optional High Contrast and Dark Mode palettes and a Settings panel to control them
  - Respects `prefers-reduced-motion`
- Testing:
  - Unit tests with Vitest (`src/App.test.tsx`)
  - BDD tests with @cucumber/cucumber + JSDOM (`features/*`)
- Linting with ESLint

## Getting Started

### Prerequisites
- Node.js 18+

### Install
```
npm install
```

### Run (development)
```
npm run dev
```

### Build
```
npm run build
```

## Testing

- Unit tests (Vitest):
```
npm run test.unit
```

- BDD tests (@cucumber/cucumber):
```
npm run test.bdd
```

- Cypress E2E (optional):
```
npm run test.e2e
```

## Accessibility Notes (WCAG 2.0 AA)

- Keyboard navigation supported and visible focus styles added in `src/main.css`.
- Skip link available at the very top of the page to jump to `#main-content`.
- Icon-only buttons have `aria-label` attributes.
- High contrast and dark mode palettes available. System preferences are respected and can be overridden from the Settings panel.
- Reduced motion preferences respected via `prefers-reduced-motion`.

## Project Structure Highlights

- `src/App.tsx` — main layout using Ionic split pane and menus
- `src/Settings.tsx` — appearance settings including dark and high-contrast toggles
- `src/main.tsx` — app bootstrap; ensures theme classes apply before render; imports `src/main.css`
- `src/main.css` — global a11y styles (focus indicators, skip link, reduced motion)
- `features/` — Cucumber features and step definitions

## Guideline Mapping

- Mobile-first: Ionic components and responsive split panes/menus
- Responsive: Ionic utilities and layout scale across breakpoints
- WCAG 2.0 AA: See Accessibility Notes and code annotations
- Unit tested: `npm run test.unit`
- @cucumber/cucumber tested: `npm run test.bdd`
- README: this file

## License

MIT
