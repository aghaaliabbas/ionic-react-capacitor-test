import React from "react";
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonList,
  IonItem,
  IonLabel,
} from "@ionic/react";
import { useAppSelector } from "../redux/store";
import "./Details.scss";

const Details: React.FC = () => {
  const { currentWeather, forecast } = useAppSelector((state) => state.weather);

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Weather Details</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Weather Details</IonTitle>
          </IonToolbar>
        </IonHeader>

        {currentWeather && (
          <>
            <IonCard>
              <IonCardHeader>
                <IonCardTitle>Location Information</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <IonList>
                  <IonItem>
                    <IonLabel>
                      <h2>City</h2>
                      <p>{currentWeather.name}</p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Country</h2>
                      <p>{currentWeather.sys.country}</p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Coordinates</h2>
                      <p>
                        {currentWeather.coord.lat.toFixed(2)},{" "}
                        {currentWeather.coord.lon.toFixed(2)}
                      </p>
                    </IonLabel>
                  </IonItem>
                </IonList>
              </IonCardContent>
            </IonCard>

            <IonCard>
              <IonCardHeader>
                <IonCardTitle>Weather Conditions</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <IonList>
                  <IonItem>
                    <IonLabel>
                      <h2>Temperature</h2>
                      <p>{Math.round(currentWeather.main.temp)}°C</p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Feels Like</h2>
                      <p>{Math.round(currentWeather.main.feels_like)}°C</p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Min / Max</h2>
                      <p>
                        {Math.round(currentWeather.main.temp_min)}°C /{" "}
                        {Math.round(currentWeather.main.temp_max)}°C
                      </p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Humidity</h2>
                      <p>{currentWeather.main.humidity}%</p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Pressure</h2>
                      <p>{currentWeather.main.pressure} hPa</p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Wind Speed</h2>
                      <p>{currentWeather.wind.speed.toFixed(1)} m/s</p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Visibility</h2>
                      <p>{(currentWeather.visibility / 1000).toFixed(1)} km</p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Cloudiness</h2>
                      <p>{currentWeather.clouds.all}%</p>
                    </IonLabel>
                  </IonItem>
                </IonList>
              </IonCardContent>
            </IonCard>

            <IonCard>
              <IonCardHeader>
                <IonCardTitle>Sun Times</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <IonList>
                  <IonItem>
                    <IonLabel>
                      <h2>Sunrise</h2>
                      <p>{formatTime(currentWeather.sys.sunrise)}</p>
                    </IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonLabel>
                      <h2>Sunset</h2>
                      <p>{formatTime(currentWeather.sys.sunset)}</p>
                    </IonLabel>
                  </IonItem>
                </IonList>
              </IonCardContent>
            </IonCard>
          </>
        )}

        {!currentWeather && (
          <div className="no-data">
            <p>No weather data available. Search for a city in Tab 1.</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Details;
