import React from "react";
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
} from "@ionic/react";
import { IWeather } from "../../models/IWeather";
import "./WeatherCard.scss";

interface WeatherCardProps {
  title: string;
  temperature: number;
  weather: IWeather;
  humidity?: number;
  windSpeed?: number;
  date?: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({
  title,
  temperature,
  weather,
  humidity,
  windSpeed,
  date,
}) => {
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

  return (
    <IonCard className="weather-card">
      <IonCardHeader>
        <IonCardTitle>{title}</IonCardTitle>
        {date && <p className="date">{formatDate(date)}</p>}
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

