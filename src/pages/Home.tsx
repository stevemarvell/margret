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
            <IonMenuToggle>
              <IonButton color="dark" className="settings-button" aria-label="Open settings">
                <IonIcon className="settings-icon" ios={settingsOutline} md={settings}></IonIcon>
              </IonButton>
            </IonMenuToggle>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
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
