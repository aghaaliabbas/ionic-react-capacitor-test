import React from "react";
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
} from "@ionic/react";
import { useNavigate } from "react-router-dom";
import { arrowBack, star, locationOutline } from "ionicons/icons";
import { useAppSelector } from "../redux/store";
import { useAppDispatch } from "../utils/hooks/useAppDispatch";
import { fetchWeatherByCity } from "../redux/actions/weatherActions";
import { removeFavorite } from "../redux/reducers/weatherReducer";
import { IFavorite } from "../models/ISearchHistory";
import "./AllFavorites.scss";

const AllFavorites: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { favorites } = useAppSelector((state) => state.weather);

  const handleSelect = (query: string) => {
    dispatch(fetchWeatherByCity(query));
    navigate("/current");
  };

  const handleRemoveFavorite = (favorite: IFavorite) => {
    dispatch(removeFavorite(favorite.query));
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButton
            slot="start"
            fill="clear"
            onClick={() => navigate("/current")}
          >
            <IonIcon icon={arrowBack} slot="icon-only" />
          </IonButton>
          <IonTitle>All Favorites</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">All Favorites</IonTitle>
          </IonToolbar>
        </IonHeader>

        {favorites && favorites.length > 0 ? (
          <IonList>
            {favorites.map((favorite) => (
              <IonItem
                key={favorite.id || favorite.query}
                button
                onClick={() => handleSelect(favorite.query)}
              >
                <IonIcon
                  icon={favorite.type === "postcode" ? locationOutline : star}
                  slot="start"
                  color="warning"
                />
                <IonLabel>
                  <h2>{favorite.displayName}</h2>
                  <p>{favorite.query}</p>
                </IonLabel>
                <IonButton
                  slot="end"
                  fill="clear"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFavorite(favorite);
                  }}
                >
                  <IonIcon icon={star} color="warning" />
                </IonButton>
              </IonItem>
            ))}
          </IonList>
        ) : (
          <div className="empty-state">
            <IonIcon icon={star} size="large" color="medium" />
            <p>
              No favorites yet. Add cities to your favorites for quick access.
            </p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default AllFavorites;
