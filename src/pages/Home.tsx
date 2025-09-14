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
            <IonButton color="dark">
              <IonMenuToggle>
                <IonIcon ios={settingsOutline} md={settings}></IonIcon>
              </IonMenuToggle>
            </IonButton>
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
