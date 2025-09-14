import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { getPreference } from './storage';
import './main.css';

const DARK_KEY = 'pref:dark';
const HIGH_CONTRAST_KEY = 'pref:highContrast';

function applyClass(cls: string, enabled: boolean) {
  document.documentElement.classList.toggle(cls, enabled);
}

async function bootstrap() {
  // Load saved preferences (if any) before rendering
  const savedDark = await getPreference<boolean>(DARK_KEY);
  const savedHc = await getPreference<boolean>(HIGH_CONTRAST_KEY);

  if (savedDark !== null) {
    applyClass('ion-palette-dark', savedDark);
    try { localStorage.setItem(DARK_KEY, String(savedDark)); } catch {}
  }
  if (savedHc !== null) {
    applyClass('ion-palette-high-contrast', savedHc);
    try { localStorage.setItem(HIGH_CONTRAST_KEY, String(savedHc)); } catch {}
  }

  const container = document.getElementById('root');
  const root = createRoot(container!);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

bootstrap();