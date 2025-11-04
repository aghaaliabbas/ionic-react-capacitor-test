import React, { useEffect, useState } from "react";
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonRefresher,
  IonRefresherContent,
  RefresherEventDetail,
  IonToast,
  IonBadge,
  IonButton,
  IonIcon,
} from "@ionic/react";
import { star, starOutline, locationOutline } from "ionicons/icons";
import { useAppSelector } from "../redux/store";
import { useAppDispatch } from "../utils/hooks/useAppDispatch";
import {
  fetchWeatherByCity,
  fetchWeatherByCoordinates,
} from "../redux/actions/weatherActions";
import {
  setError,
  addFavorite,
  removeFavorite,
} from "../redux/reducers/weatherReducer";
import { geolocationService } from "../services/geolocation.service";
import WeatherCard from "../components/common/WeatherCard";
import SearchBar from "../components/common/SearchBar";
import RecentSearches from "../components/common/RecentSearches";
import FavoritesList from "../components/common/FavoritesList";
import "./Current.scss";

const Current: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentWeather, loading, error, searchHistory, favorites, isOnline } =
    useAppSelector((state) => state.weather);
  const [showRecent, setShowRecent] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    // Try to get location on mount
    handleLocationClick();
  }, []);

  useEffect(() => {
    // Check if current location is favorite
    if (currentWeather) {
      const isFav =
        favorites?.some((f) => f.query === currentWeather.name) || false;
      setIsFavorite(isFav);
    }
  }, [currentWeather, favorites]);

  const handleSearch = (query: string) => {
    setShowRecent(false);
    dispatch(fetchWeatherByCity(query));
  };

  const handleLocationClick = async () => {
    try {
      const location = await geolocationService.getCurrentPosition();
      if (location) {
        dispatch(
          fetchWeatherByCoordinates(location.latitude, location.longitude)
        );
      } else {
        // Fallback to default city
        if (!currentWeather) {
          dispatch(fetchWeatherByCity("London"));
        }
      }
    } catch (error: any) {
      console.error("Location error:", error);
      // Show error to user
      dispatch(
        setError(
          error.message ||
            "Failed to get location. Please check your device settings."
        )
      );
      // Fallback to default city
      if (!currentWeather) {
        dispatch(fetchWeatherByCity("London"));
      }
    }
  };

  const handleRefresh = (event: CustomEvent<RefresherEventDetail>) => {
    if (currentWeather) {
      dispatch(fetchWeatherByCity(currentWeather.name) as any).then(() => {
        event.detail.complete();
      });
    } else {
      event.detail.complete();
    }
  };

  const handleToggleFavorite = () => {
    if (!currentWeather) return;

    const query = currentWeather.name;
    const displayName = `${currentWeather.name}, ${currentWeather.sys.country}`;

    if (isFavorite) {
      dispatch(removeFavorite(query));
      setIsFavorite(false);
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
      setIsFavorite(true);
    }
  };

  const handleSelectFromHistory = (query: string) => {
    setShowRecent(false);
    dispatch(fetchWeatherByCity(query));
  };

  const handleSelectFromFavorites = (query: string) => {
    dispatch(fetchWeatherByCity(query));
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            Current Weather
            {!isOnline && (
              <IonBadge color="warning" style={{ marginLeft: "8px" }}>
                Offline
              </IonBadge>
            )}
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Current Weather</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        <SearchBar
          onSearch={handleSearch}
          onLocationClick={handleLocationClick}
          loading={loading}
          placeholder="Search city or UK postcode..."
        />

        {!currentWeather && !loading && (
          <>
            <FavoritesList
              favorites={favorites}
              onSelect={handleSelectFromFavorites}
              onToggleFavorite={(fav) => {
                dispatch(removeFavorite(fav.query));
              }}
            />
            <RecentSearches
              searches={searchHistory}
              onSelect={handleSelectFromHistory}
            />
          </>
        )}

        <IonToast
          isOpen={!!error}
          message={error || ""}
          duration={3000}
          onDidDismiss={() => dispatch(setError(null))}
          color="danger"
        />

        {currentWeather && currentWeather.weather[0] && (
          <>
            <div className="weather-header">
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
            </div>
            <WeatherCard
              title={`${currentWeather.name}, ${currentWeather.sys.country}`}
              temperature={currentWeather.main.temp}
              weather={currentWeather.weather[0]}
              humidity={currentWeather.main.humidity}
              windSpeed={currentWeather.wind.speed}
            />
          </>
        )}

        {loading && !currentWeather && (
          <div className="loading-container">
            <p>Loading weather data...</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Current;
