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
import { personCircle, personCircleOutline, sunny, sunnyOutline } from 'ionicons/icons';

import './Settings.css';
import { getPreference, setPreference } from './storage';

function Example() {
  const [darkPaletteToggle, setDarkPaletteToggle] = useState(false);
  const [highContrastPaletteToggle, setHighContrastPaletteToggle] = useState(false);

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
      if (savedDark !== null) {
        initializeDarkPalette(savedDark);
        try { localStorage.setItem(DARK_KEY, String(savedDark)); } catch {}
      }
      const savedHighContrast = await getPreference<boolean>(HIGH_CONTRAST_KEY);
      if (savedHighContrast !== null) {
        initializeHighContrastPalette(savedHighContrast);
        try { localStorage.setItem(HIGH_CONTRAST_KEY, String(savedHighContrast)); } catch {}
      }
    })();

    const setDarkPaletteFromMediaQuery = (mediaQuery: MediaQueryListEvent) => {
      initializeDarkPalette(mediaQuery.matches);
    };

    const setHighContrastPaletteFromMediaQuery = (mediaQuery: MediaQueryListEvent) => {
      initializeHighContrastPalette(mediaQuery.matches);
    };

    // Listen for changes to the media queries
    prefersDark.addEventListener('change', setDarkPaletteFromMediaQuery);
    prefersHighContrast.addEventListener('change', setHighContrastPaletteFromMediaQuery);

    return () => {
      prefersDark.removeEventListener('change', setDarkPaletteFromMediaQuery);
      prefersHighContrast.removeEventListener('change', setHighContrastPaletteFromMediaQuery);
    };
  }, []);

  return (
    <>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton default-href="#"></IonBackButton>
          </IonButtons>
          <IonTitle>Display</IonTitle>
          <IonButtons slot="end">
            <IonButton color="dark">
              <IonIcon slot="icon-only" ios={personCircleOutline} md={personCircle}></IonIcon>
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent color="light">
        <IonListHeader>Appearance</IonListHeader>
        <IonList inset={true}>
          <IonItem>
            <IonToggle checked={darkPaletteToggle} onIonChange={darkPaletteToggleChange} justify="space-between">
              Dark Mode
            </IonToggle>
          </IonItem>
          <IonItem>
            <IonToggle
              checked={highContrastPaletteToggle}
              onIonChange={highContrastPaletteToggleChange}
              justify="space-between"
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