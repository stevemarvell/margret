import React from 'react';
import {
  setupIonicReact,
  IonApp,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSplitPane,
  IonPage,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonMenuToggle
} from '@ionic/react';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark and High Contrast Palettes
 * -----------------------------------------------------
 * For more information, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 * https://ionicframework.com/docs/theming/high-contrast-mode
 */

import '@ionic/react/css/palettes/dark.class.css';
import '@ionic/react/css/palettes/high-contrast.class.css';
import '@ionic/react/css/palettes/high-contrast-dark.class.css';

/* Theme variables */
import './theme/variables.css';

import ExploreContainer from './components/ExploreContainer';
import Settings from "./Settings";
import {menu, menuOutline, settings, settingsOutline} from 'ionicons/icons';
import PWABadge from "../PWABadge.tsx";

setupIonicReact();

export default function App() {
  return (
    <IonApp>
      {/* Split pane with left card and main ExploreContainer; settings remains untouched on the right */}
      <IonSplitPane when="lg" contentId="main">
        {/* Left-side panel with a card saying "hello" */}
        <IonMenu side="start" contentId="main" menuId="left-pane" id="left-pane-menu">
          <IonHeader>
            <IonToolbar>
              <IonTitle>Left Pane</IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <IonCard>
              <IonCardHeader>
                <IonCardTitle>hello</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                This is the left pane.
              </IonCardContent>
            </IonCard>
          </IonContent>
        </IonMenu>

        {/* Main content shows ExploreContainer */}
        <IonPage id="main">
          <IonHeader>
            <IonToolbar>
              <IonButtons slot="start">
                <IonMenuToggle menu="left-pane">
                  <IonButton className="menu-button" aria-label="Open menu" aria-controls="left-pane-menu">
                    <IonIcon ios={menuOutline} md={menu} aria-hidden="true" focusable="false"/>
                  </IonButton>
                </IonMenuToggle>
              </IonButtons>
              <IonTitle>Header</IonTitle>
              <IonButtons slot="end">
                <IonMenuToggle menu="settings">
                  <IonButton className="settings-button" aria-label="Open settings" aria-controls="settings-menu">
                    <IonIcon className="settings-icon" ios={settingsOutline} md={settings} aria-hidden="true"
                             focusable="false"/>
                  </IonButton>
                </IonMenuToggle>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent fullscreen role="main" id="main-content" tabIndex={-1} aria-label="Main content">
            <PWABadge/>
            <ExploreContainer/>
          </IonContent>
        </IonPage>
      </IonSplitPane>

      <IonMenu side="end" contentId="main" menuId="settings" id="settings-menu">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Settings</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <Settings/>
        </IonContent>
      </IonMenu>
    </IonApp>
  );
}