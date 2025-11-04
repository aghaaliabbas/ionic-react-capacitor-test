import React from "react";
import { Redirect, Route } from "react-router-dom";
import {
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { ellipse, square, triangle } from "ionicons/icons";
import Current from "../pages/Current";
import Forcast from "../pages/Forcast";
import Details from "../pages/Details";

const Routes: React.FC = () => {
  return (
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/current" component={Current} />
          <Route exact path="/forcast" component={Forcast} />
          <Route path="/details" component={Details} />
          <Route exact path="/">
            <Redirect to="/current" />
          </Route>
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
    </IonReactRouter>
  );
};

export default Routes;
