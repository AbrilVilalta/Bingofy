import { IonApp, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { homeOutline, addOutline, musicalNotesOutline } from 'ionicons/icons';
import { Navigate, Route } from 'react-router-dom';

import Add from './pages/Add';
import Bingo from './pages/Bingo';
import Home from './pages/Home';
import PlaylistDetail from './pages/PlaylistDetail';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';


setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route path="/home" element={<Home />} />
          <Route path="/afegir" element={<Add />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/playlist/:id" element={<PlaylistDetail />} />
          <Route path="/bingo" element={<Bingo />} />
        </IonRouterOutlet>
        <IonTabBar slot="bottom">
          <IonTabButton tab="home" href="/home">
            <IonIcon icon={homeOutline} />
            <IonLabel>Home</IonLabel>
          </IonTabButton>
          <IonTabButton tab="afegir" href="/afegir">
            <IonIcon icon={addOutline} />
            <IonLabel>Afegir</IonLabel>
          </IonTabButton>
          <IonTabButton tab="bingo" href="/bingo">
            <IonIcon icon={musicalNotesOutline} />
            <IonLabel>Bingo</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
