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

## PWABadge (what it does and where to put it)

PWABadge is a tiny React component that wires into vite-plugin-pwa’s service worker runtime via `useRegisterSW`.
It does three things:
- Shows a non-intrusive toast when the app is ready for offline use (after the service worker finishes installing).
- Shows a toast when a new version of the app is available, with a Reload button that calls `updateServiceWorker(true)` to activate the new SW and refresh the page.
- Periodically (hourly by default) checks the registered service worker URL and calls `registration.update()` to fetch updates proactively.

Where to put it:
- Render it near the root of your app so the toast can appear on any screen. In this project it’s placed inside `src/App.tsx` within the main `<IonContent>`:
  
  ```tsx
  import PWABadge from "../PWABadge";
  
  // ...
  <IonContent>
    <PWABadge />
    {/* rest of your content */}
  </IonContent>
  ```

Styling and accessibility:
- The component uses an ARIA `role="alert"` and readable button labels.
- Styles live in `PWABadge.css`; it positions the toast at the bottom-right on larger screens while remaining unobtrusive on mobile.

## PWA Manifest

This project uses vite-plugin-pwa to generate and inject the web app manifest (manifest.webmanifest) and icons.
- During development the plugin is enabled, so you should see a <link rel="manifest"> in the page head and be able to fetch /manifest.webmanifest.
- On production builds, the manifest and icons are generated automatically from vite.config.ts and public/favicon.svg via @vite-pwa/assets-generator.

If you don’t see a manifest:
- Ensure you run the dev server after installing deps: npm run dev
- Check that your browser devtools Network tab shows manifest.webmanifest (it is injected; index.html does not hardcode a link to manifest.json).
- For SW features, build and preview: npm run build && npm run preview

## License

MIT
