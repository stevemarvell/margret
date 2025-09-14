import React, { useEffect, useState } from 'react';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonRange,
  IonText,
  IonTitle,
  IonToggle,
  IonToolbar,
} from '@ionic/react';
import type { ToggleCustomEvent } from '@ionic/react';
import { settings, settingsOutline, sunny, sunnyOutline } from 'ionicons/icons';

import './Settings.css';
import { getPreference, setPreference, removePreference } from './storage';

function Example() {
  const [darkPaletteToggle, setDarkPaletteToggle] = useState(false);
  const [highContrastPaletteToggle, setHighContrastPaletteToggle] = useState(false);
  const [useSystemPrefs, setUseSystemPrefs] = useState(true);

  const DARK_KEY = 'pref:dark';
  const HIGH_CONTRAST_KEY = 'pref:highContrast';

  // Listen for the toggle check/uncheck to toggle the palettes and persist
  const darkPaletteToggleChange = (event: ToggleCustomEvent) => {
    const checked = event.detail.checked;
    initializeDarkPalette(checked);
    setPreference<boolean>(DARK_KEY, checked);
    try {
      localStorage.setItem(DARK_KEY, String(checked));
    } catch {}
  };

  const highContrastPaletteToggleChange = (event: ToggleCustomEvent) => {
    const checked = event.detail.checked;
    initializeHighContrastPalette(checked);
    setPreference<boolean>(HIGH_CONTRAST_KEY, checked);
    try {
      localStorage.setItem(HIGH_CONTRAST_KEY, String(checked));
    } catch {}
  };

  const systemPrefsToggleChange = async (event: ToggleCustomEvent) => {
    const useSystem = event.detail.checked;
    setUseSystemPrefs(useSystem);

    if (useSystem) {
      // Clear saved preferences and apply system values
      await Promise.all([
        removePreference(DARK_KEY),
        removePreference(HIGH_CONTRAST_KEY),
      ]);
      try {
        localStorage.removeItem(DARK_KEY);
      } catch {}
      try {
        localStorage.removeItem(HIGH_CONTRAST_KEY);
      } catch {}

      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
      const prefersHighContrast = window.matchMedia('(prefers-contrast: more)');
      initializeDarkPalette(prefersDark.matches);
      initializeHighContrastPalette(prefersHighContrast.matches);
    } else {
      // Switching to custom preferences: keep current UI state and persist
      const isDark = document.documentElement.classList.contains('ion-palette-dark');
      const isHc = document.documentElement.classList.contains('ion-palette-high-contrast');
      initializeDarkPalette(isDark);
      initializeHighContrastPalette(isHc);
      await Promise.all([
        setPreference<boolean>(DARK_KEY, isDark),
        setPreference<boolean>(HIGH_CONTRAST_KEY, isHc),
      ]);
      try { localStorage.setItem(DARK_KEY, String(isDark)); } catch {}
      try { localStorage.setItem(HIGH_CONTRAST_KEY, String(isHc)); } catch {}
    }
  };

  // Add or remove the "ion-palette-dark" class on the html element
  const toggleDarkPalette = (shouldAdd: boolean) => {
    document.documentElement.classList.toggle('ion-palette-dark', shouldAdd);
  };

  // Add or remove the "ion-palette-high-contrast" class on the html element
  const toggleHighContrastPalette = (shouldAdd: boolean) => {
    document.documentElement.classList.toggle('ion-palette-high-contrast', shouldAdd);
  };

  // Check/uncheck the toggle and update the palette
  const initializeDarkPalette = (isDark: boolean) => {
    setDarkPaletteToggle(isDark);
    toggleDarkPalette(isDark);
  };

  const initializeHighContrastPalette = (isHighContrast: boolean) => {
    setHighContrastPaletteToggle(isHighContrast);
    toggleHighContrastPalette(isHighContrast);
  };

  useEffect(() => {
    // Use matchMedia to check the user preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const prefersHighContrast = window.matchMedia('(prefers-contrast: more)');

    const applySystemDefaults = () => {
      initializeDarkPalette(prefersDark.matches);
      initializeHighContrastPalette(prefersHighContrast.matches);
    };

    // Initialize from localStorage if available (preloaded), otherwise fall back to system defaults
    let initDark: boolean | null = null;
    let initHc: boolean | null = null;
    try {
      const lsDark = localStorage.getItem(DARK_KEY);
      if (lsDark === 'true' || lsDark === 'false') initDark = lsDark === 'true';
      const lsHc = localStorage.getItem(HIGH_CONTRAST_KEY);
      if (lsHc === 'true' || lsHc === 'false') initHc = lsHc === 'true';
    } catch {}

    initializeDarkPalette(initDark !== null ? initDark : prefersDark.matches);
    initializeHighContrastPalette(initHc !== null ? initHc : prefersHighContrast.matches);

    // Then override with any saved preferences from persistent storage
    (async () => {
      const savedDark = await getPreference<boolean>(DARK_KEY);
      const savedHighContrast = await getPreference<boolean>(HIGH_CONTRAST_KEY);

      // If any saved preference exists, we are NOT using system prefs
      if (savedDark !== null || savedHighContrast !== null) {
        setUseSystemPrefs(false);
      } else {
        setUseSystemPrefs(true);
        // Ensure current UI reflects system defaults
        applySystemDefaults();
      }

      if (savedDark !== null) {
        initializeDarkPalette(savedDark);
        try { localStorage.setItem(DARK_KEY, String(savedDark)); } catch {}
      }
      if (savedHighContrast !== null) {
        initializeHighContrastPalette(savedHighContrast);
        try { localStorage.setItem(HIGH_CONTRAST_KEY, String(savedHighContrast)); } catch {}
      }
    })();

    const setDarkPaletteFromMediaQuery = (mediaQuery: MediaQueryListEvent) => {
      if (useSystemPrefs) initializeDarkPalette(mediaQuery.matches);
    };

    const setHighContrastPaletteFromMediaQuery = (mediaQuery: MediaQueryListEvent) => {
      if (useSystemPrefs) initializeHighContrastPalette(mediaQuery.matches);
    };

    // Listen for changes to the media queries
    prefersDark.addEventListener('change', setDarkPaletteFromMediaQuery);
    prefersHighContrast.addEventListener('change', setHighContrastPaletteFromMediaQuery);

    return () => {
      prefersDark.removeEventListener('change', setDarkPaletteFromMediaQuery);
      prefersHighContrast.removeEventListener('change', setHighContrastPaletteFromMediaQuery);
    };
  }, [useSystemPrefs]);

  return (
    <>
      <IonContent color="light">
        <IonListHeader>Appearance</IonListHeader>
        <IonList inset={true}>
          <IonItem>
            <IonToggle checked={useSystemPrefs} onIonChange={systemPrefsToggleChange} justify="space-between">
              Use System Preferences
            </IonToggle>
          </IonItem>
          <IonItem>
            <IonToggle checked={darkPaletteToggle} onIonChange={darkPaletteToggleChange} justify="space-between" disabled={useSystemPrefs}>
              Dark Mode
            </IonToggle>
          </IonItem>
          <IonItem>
            <IonToggle
              checked={highContrastPaletteToggle}
              onIonChange={highContrastPaletteToggleChange}
              justify="space-between"
              disabled={useSystemPrefs}
            >
              High Contrast Mode
            </IonToggle>
          </IonItem>
        </IonList>

        <IonList inset={true}>
          <IonItem button={true}>Text Size</IonItem>
          <IonItem>
            <IonToggle justify="space-between">Bold Text</IonToggle>
          </IonItem>
        </IonList>

        <IonListHeader>Brightness</IonListHeader>
        <IonList inset={true}>
          <IonItem>
            <IonRange value={40}>
              <IonIcon icon={sunnyOutline} slot="start"></IonIcon>
              <IonIcon icon={sunny} slot="end"></IonIcon>
            </IonRange>
          </IonItem>
          <IonItem>
            <IonToggle justify="space-between" checked>
              True Tone
            </IonToggle>
          </IonItem>
        </IonList>

        <IonList inset={true}>
          <IonItem button={true}>
            <IonLabel>Night Shift</IonLabel>
            <IonText slot="end" color="medium">
              9:00 PM to 8:00 AM
            </IonText>
          </IonItem>
        </IonList>
      </IonContent>
    </>
  );
}
export default Example;