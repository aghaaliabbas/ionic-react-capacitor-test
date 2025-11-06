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
import { arrowBack, timeOutline, locationOutline } from "ionicons/icons";
import { useAppSelector } from "../redux/store";
import { useAppDispatch } from "../utils/hooks/useAppDispatch";
import { fetchWeatherByCity } from "../redux/actions/weatherActions";
import { removeFromSearchHistory } from "../redux/reducers/weatherReducer";
import { formatDate } from "../utils/helpers";
import "./AllRecentSearches.scss";

const AllRecentSearches: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { searchHistory } = useAppSelector((state) => state.weather);

  const handleSelect = (query: string) => {
    dispatch(fetchWeatherByCity(query));
    navigate("/current");
  };

  const handleRemove = (query: string) => {
    dispatch(removeFromSearchHistory(query));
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
          <IonTitle>All Recent Searches</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">All Recent Searches</IonTitle>
          </IonToolbar>
        </IonHeader>

        {searchHistory && searchHistory.length > 0 ? (
          <IonList>
            {searchHistory.map((search, index) => (
              <IonItem
                key={index}
                button
                onClick={() => handleSelect(search.query)}
              >
                <IonIcon
                  icon={
                    search.type === "postcode" ? locationOutline : timeOutline
                  }
                  slot="start"
                />
                <IonLabel>
                  <h2>{search.query}</h2>
                  <p>{formatDate(search.timestamp)}</p>
                </IonLabel>
                <IonButton
                  slot="end"
                  fill="clear"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(search.query);
                  }}
                >
                  Remove
                </IonButton>
              </IonItem>
            ))}
          </IonList>
        ) : (
          <div className="empty-state">
            <IonIcon icon={timeOutline} size="large" color="medium" />
            <p>No recent searches. Start searching for weather information.</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default AllRecentSearches;
