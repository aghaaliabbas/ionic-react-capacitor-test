import { Dispatch } from "@reduxjs/toolkit";
import { generalServices } from "../../services/general.services";
import {
  setLoading,
  setError,
  setCurrentWeather,
  setForecast,
  addToSearchHistory,
  setLastSync,
  setOnlineStatus,
} from "../reducers/weatherReducer";
import { RootState, AppDispatch } from "../store";
import { isOnline } from "../../utils/helpers";
import { isUKPostcode } from "../../utils/helpers";
import { ICurrentWeather, IForecast } from "../../models/IWeather";
import { ISearchHistory } from "../../models/ISearchHistory";

export const fetchWeatherByCity =
  (query: string) =>
  async (dispatch: AppDispatch, getState: () => RootState) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      dispatch(setOnlineStatus(isOnline()));

      const state = getState();
      let currentWeather: ICurrentWeather | null = null;
      let forecast: IForecast | null = null;

      // Check if we have cached data in Redux state
      const cachedItem = state.weather.searchHistory?.find(
        (item: ISearchHistory) => item.query === query
      );

      // Try to fetch from API if online
      if (isOnline()) {
        try {
          [currentWeather, forecast] = await Promise.all([
            generalServices.getCurrentWeather(query),
            generalServices.getForecast(query),
          ]);

          dispatch(setLastSync(Date.now()));
        } catch (apiError: any) {
          // If API fails, try to load from cached Redux state
          if (cachedItem?.weatherData && cachedItem?.forecastData) {
            currentWeather = JSON.parse(cachedItem.weatherData);
            forecast = JSON.parse(cachedItem.forecastData);
          } else {
            throw apiError;
          }
        }
      } else {
        // Offline: load from cached Redux state
        if (cachedItem?.weatherData && cachedItem?.forecastData) {
          currentWeather = JSON.parse(cachedItem.weatherData);
          forecast = JSON.parse(cachedItem.forecastData);
        } else {
          throw new Error(
            "No cached data available. Please connect to the internet."
          );
        }
      }

      if (currentWeather && forecast) {
        dispatch(setCurrentWeather(currentWeather));
        dispatch(setForecast(forecast));

        // Add to search history in Redux (will be persisted)
        dispatch(
          addToSearchHistory({
            query,
            type: isUKPostcode(query) ? "postcode" : "city",
            timestamp: Date.now(),
            weatherData: JSON.stringify(currentWeather),
            forecastData: JSON.stringify(forecast),
          })
        );
      }
    } catch (error: any) {
      dispatch(setError(error.message || "Failed to fetch weather data"));
    }
  };

export const fetchWeatherByCoordinates =
  (lat: number, lon: number) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      dispatch(setOnlineStatus(isOnline()));

      if (!isOnline()) {
        throw new Error(
          "Location-based weather requires an internet connection."
        );
      }

      const [currentWeather, forecast] = await Promise.all([
        generalServices.getWeatherByCoordinates(lat, lon),
        generalServices.getForecastByCoordinates(lat, lon),
      ]);

      dispatch(setCurrentWeather(currentWeather));
      dispatch(setForecast(forecast));
      dispatch(setLastSync(Date.now()));

      // Add to search history in Redux
      dispatch(
        addToSearchHistory({
          query: currentWeather.name,
          type: "city",
          timestamp: Date.now(),
          weatherData: JSON.stringify(currentWeather),
          forecastData: JSON.stringify(forecast),
        })
      );
    } catch (error: any) {
      dispatch(setError(error.message || "Failed to fetch weather data"));
    }
  };

export const syncOfflineData =
  () => async (dispatch: AppDispatch, getState: () => RootState) => {
    if (!isOnline()) return;

    try {
      dispatch(setOnlineStatus(true));
      const state = getState();
      // Load all cached queries from Redux state and refresh them
      const history = state.weather.searchHistory;

      for (const item of history || []) {
        try {
          const [currentWeather, forecast] = await Promise.all([
            generalServices.getCurrentWeather(item.query),
            generalServices.getForecast(item.query),
          ]);

          // Update the cached data in Redux
          dispatch(
            addToSearchHistory({
              query: item.query,
              type: item.type,
              timestamp: Date.now(),
              weatherData: JSON.stringify(currentWeather),
              forecastData: JSON.stringify(forecast),
            })
          );
        } catch (error) {
          console.error(`Error syncing ${item.query}:`, error);
        }
      }

      dispatch(setLastSync(Date.now()));
    } catch (error) {
      console.error("Error syncing offline data:", error);
    }
  };
