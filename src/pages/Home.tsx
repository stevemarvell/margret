import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonMenuToggle
} from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';
import { settings, settingsOutline } from 'ionicons/icons';

const Home: React.FC = () => {
  return (
    <IonPage id="main">
      <IonHeader>
        <IonToolbar>
          <IonTitle>Header</IonTitle>
          <IonButtons slot="end">
            <IonMenuToggle menu="settings">
              <IonButton className="settings-button" aria-label="Open settings" aria-controls="settings-menu">
                <IonIcon className="settings-icon" ios={settingsOutline} md={settings} aria-hidden="true" focusable="false"></IonIcon>
              </IonButton>
            </IonMenuToggle>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen role="main" tabIndex={-1} aria-label="Main content">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <ExploreContainer />
      </IonContent>
    </IonPage>
  );
};

export default Home;
