import React, { useEffect } from "react";
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonRefresher,
  IonRefresherContent,
  RefresherEventDetail,
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/react";
import { useAppSelector } from "../redux/store";
import { useAppDispatch } from "../utils/hooks/useAppDispatch";
import { fetchWeatherByCity } from "../redux/actions/weatherActions";
import WeatherCard from "../components/common/WeatherCard";
import SearchBar from "../components/common/SearchBar";
import "./Forcast.scss";
import { useDispatch } from "react-redux";

const Forcast: React.FC = () => {
  const dispatch = useDispatch<any>();
  const { forecast, currentWeather, loading } = useAppSelector(
    (state) => state.weather
  );

  useEffect(() => {
    if (!currentWeather && !forecast) {
      dispatch(fetchWeatherByCity("London"));
    }
  }, [dispatch, currentWeather, forecast]);

  const handleSearch = (city: string) => {
    dispatch(fetchWeatherByCity(city));
  };

  const handleRefresh = (event: CustomEvent<RefresherEventDetail>) => {
    if (currentWeather) {
      dispatch(fetchWeatherByCity(currentWeather.name))
        .unwrap()
        .then(() => {
          event.detail.complete();
        })
        .catch(() => {
          event.detail.complete();
        });
    } else {
      event.detail.complete();
    }
  };

  const getDailyForecast = () => {
    if (!forecast || !forecast.list) return [];

    const dailyMap = new Map<string, (typeof forecast.list)[0]>();

    forecast.list?.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toDateString();

      const hour = date.getHours();
      if (!dailyMap.has(dateKey) || (hour >= 10 && hour <= 14)) {
        dailyMap.set(dateKey, item);
      }
    });

    return Array.from(dailyMap.values())?.slice(0, 5) || [];
  };

  const dailyForecast = getDailyForecast();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>5-Day Forecast</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">5-Day Forecast</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {currentWeather && (
          <div className="forecast-location-header">
            <h2>
              {currentWeather.name}, {currentWeather.sys.country}
            </h2>
            <p>5-Day Weather Forecast</p>
          </div>
        )}

        {forecast && dailyForecast?.length > 0 && (
          <IonGrid>
            <IonRow>
              {dailyForecast?.map((item, index) => (
                <IonCol size="12" sizeMd="6" sizeLg="4" key={index}>
                  <WeatherCard
                    showFavIcon={false}
                    title={index === 0 ? "Today" : `Day ${index + 1}`}
                    temperature={item.main.temp}
                    weather={item.weather[0]}
                    humidity={item.main.humidity}
                    windSpeed={item.wind.speed}
                    date={item.dt_txt}
                  />
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>
        )}

        {loading && !forecast && (
          <div className="loading-container">
            <p>Loading forecast data...</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Forcast;
