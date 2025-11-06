import React from "react";
import {
  BrowserRouter,
  Routes as ReactRouterRoutes,
  Route,
  Navigate,
} from "react-router-dom";
import {
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from "@ionic/react";
import { ellipse, square, triangle } from "ionicons/icons";
import Current from "../pages/Current";
import Forcast from "../pages/Forcast";
import Details from "../pages/Details";
import AllFavorites from "../pages/AllFavorites";
import AllRecentSearches from "../pages/AllRecentSearches";

const Routes: React.FC = () => {
  return (
    <BrowserRouter>
      <IonTabs>
        <IonRouterOutlet>
          <ReactRouterRoutes>
            <Route path="/current" element={<Current />} />
            <Route path="/forcast" element={<Forcast />} />
            <Route path="/details" element={<Details />} />
            <Route path="/all-favorites" element={<AllFavorites />} />
            <Route
              path="/all-recent-searches"
              element={<AllRecentSearches />}
            />
            <Route path="/" element={<Navigate to="/current" replace />} />
          </ReactRouterRoutes>
        </IonRouterOutlet>
        <IonTabBar slot="bottom">
          <IonTabButton tab="current" href="/current">
            <IonIcon aria-hidden="true" icon={triangle} />
            <IonLabel>Current</IonLabel>
          </IonTabButton>
          <IonTabButton tab="forcast" href="/forcast">
            <IonIcon aria-hidden="true" icon={ellipse} />
            <IonLabel>Forecast</IonLabel>
          </IonTabButton>
          <IonTabButton tab="details" href="/details">
            <IonIcon aria-hidden="true" icon={square} />
            <IonLabel>Details</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </BrowserRouter>
  );
};

export default Routes;
