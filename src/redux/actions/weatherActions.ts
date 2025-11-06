import { createAsyncThunk } from "@reduxjs/toolkit";
import { generalServices } from "../../services/general.services";
import { RootState } from "../store";
import { isOnline } from "../../utils/helpers";
import { isUKPostcode } from "../../utils/helpers";
import { ICurrentWeather, IForecast } from "../../models/IWeather";
import { ISearchHistory } from "../../models/ISearchHistory";

interface WeatherResponse {
  currentWeather: ICurrentWeather;
  forecast: IForecast;
  query: string;
}

export const fetchWeatherByCity = createAsyncThunk<
  WeatherResponse,
  string,
  { state: RootState; rejectValue: string }
>(
  "weather/fetchWeatherByCity",
  async (query: string, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      let currentWeather: ICurrentWeather | null = null;
      let forecast: IForecast | null = null;

      const cachedItem = state.weather.searchHistory?.find(
        (item: ISearchHistory) => item.query === query
      );

      if (isOnline()) {
        try {
          [currentWeather, forecast] = await Promise.all([
            generalServices.getCurrentWeather(query),
            generalServices.getForecast(query),
          ]);
        } catch (apiError: any) {
          if (cachedItem?.weatherData && cachedItem?.forecastData) {
            currentWeather = JSON.parse(cachedItem.weatherData);
            forecast = JSON.parse(cachedItem.forecastData);
          } else {
            return rejectWithValue(
              apiError.message || "Failed to fetch weather data"
            );
          }
        }
      } else {
        if (cachedItem?.weatherData && cachedItem?.forecastData) {
          currentWeather = JSON.parse(cachedItem.weatherData);
          forecast = JSON.parse(cachedItem.forecastData);
        } else {
          return rejectWithValue(
            "No cached data available. Please connect to the internet."
          );
        }
      }

      if (currentWeather && forecast) {
        if (currentWeather.sys.country !== "GB" && currentWeather.sys.country !== "GA") {
          return rejectWithValue(
            "This app only supports UK locations. Please search for a UK city, town, or postcode."
          );
        }

        return {
          currentWeather,
          forecast,
          query,
        };
      }

      return rejectWithValue("Failed to fetch weather data");
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch weather data");
    }
  }
);

export const fetchWeatherByCoordinates = createAsyncThunk<
  WeatherResponse,
  { lat: number; lon: number },
  { rejectValue: string }
>(
  "weather/fetchWeatherByCoordinates",
  async ({ lat, lon }, { rejectWithValue }) => {
    try {
      if (!isOnline()) {
        return rejectWithValue(
          "Location-based weather requires an internet connection."
        );
      }

      const [currentWeather, forecast] = await Promise.all([
        generalServices.getWeatherByCoordinates(lat, lon),
        generalServices.getForecastByCoordinates(lat, lon),
      ]);

      return {
        currentWeather,
        forecast,
        query: currentWeather.name,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch weather data");
    }
  }
);

export const syncOfflineData = createAsyncThunk<
  {
    updated: number;
    syncedItems: Array<{
      query: string;
      currentWeather: ICurrentWeather;
      forecast: IForecast;
    }>;
  },
  void,
  { state: RootState; rejectValue: string }
>("weather/syncOfflineData", async (_, { getState, rejectWithValue }) => {
  if (!isOnline()) {
    return rejectWithValue("Device is offline");
  }

  try {
    const state = getState();
    const history = state.weather.searchHistory;
    const syncedItems: Array<{
      query: string;
      currentWeather: ICurrentWeather;
      forecast: IForecast;
    }> = [];

    for (const item of history || []) {
      try {
        const [currentWeather, forecast] = await Promise.all([
          generalServices.getCurrentWeather(item.query),
          generalServices.getForecast(item.query),
        ]);

        syncedItems.push({
          query: item.query,
          currentWeather,
          forecast,
        });
      } catch (error) {
        console.error(`Error syncing ${item.query}:`, error);
      }
    }

    return { updated: syncedItems.length, syncedItems };
  } catch (error: any) {
    return rejectWithValue(error.message || "Error syncing offline data");
  }
});
