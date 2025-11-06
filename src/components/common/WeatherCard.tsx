import React, { useState } from "react";
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
} from "@ionic/react";
import { IWeather } from "../../models/IWeather";
import "./WeatherCard.scss";
import { useAppSelector } from "../../redux/store";
import useAppDispatch from "../../utils/hooks/useAppDispatch";
import {
  addFavorite,
  removeFavorite,
} from "../../redux/reducers/weatherReducer";
import { star, starOutline, locationOutline } from "ionicons/icons";

interface WeatherCardProps {
  title: string;
  temperature: number;
  weather: IWeather;
  humidity?: number;
  windSpeed?: number;
  date?: string;
  showFavIcon?: boolean;
}

const WeatherCard: React.FC<WeatherCardProps> = ({
  title,
  temperature,
  weather,
  humidity,
  windSpeed,
  date,
  showFavIcon = false,
}) => {
  const { currentWeather, favorites } = useAppSelector(
    (state) => state.weather
  );
  const dispatch = useAppDispatch();

  const getWeatherIcon = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const handleToggleFavorite = () => {
    if (!currentWeather) return;

    const query = currentWeather.name;
    const isFav = favorites?.some((f) => f.query === query) || false;
    const displayName = `${currentWeather.name}, ${currentWeather.sys.country}`;

    if (isFav) {
      dispatch(removeFavorite(query));
    } else {
      dispatch(
        addFavorite({
          query,
          type: "city",
          displayName,
          timestamp: Date.now(),
          weatherData: JSON.stringify(currentWeather),
        })
      );
    }
  };

  const isFavorite = currentWeather
    ? favorites?.some((f) => f.query === currentWeather.name) || false
    : false;

  return (
    <IonCard className="weather-card">
      <IonCardHeader>
        <div className="heading">
          <IonCardTitle>{title}</IonCardTitle>
          {date && <p className="date">{formatDate(date)}</p>}
        </div>
        {showFavIcon && currentWeather && (
          <IonButton
            fill="clear"
            onClick={handleToggleFavorite}
            className="favorite-button"
          >
            <IonIcon
              icon={isFavorite ? star : starOutline}
              color={isFavorite ? "warning" : "medium"}
            />
          </IonButton>
        )}
      </IonCardHeader>
      <IonCardContent>
        <div className="weather-main">
          <div className="temperature">{Math?.round(temperature)}°C</div>
          <div className="weather-info">
            <img
              src={getWeatherIcon(weather.icon)}
              alt={weather.description}
              className="weather-icon"
            />
            <p className="description">{weather?.description}</p>
          </div>
        </div>
        {(humidity || windSpeed) && (
          <div className="weather-details">
            {humidity && (
              <div className="detail-item">
                <IonIcon name="water-outline" />
                <span>Humidity: {humidity}%</span>
              </div>
            )}
            {windSpeed && (
              <div className="detail-item">
                <IonIcon name="leaf-outline" />
                <span>Wind: {windSpeed?.toFixed(1)} m/s</span>
              </div>
            )}
          </div>
        )}
      </IonCardContent>
    </IonCard>
  );
};

export default WeatherCard;
