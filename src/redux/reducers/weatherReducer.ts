import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  IWeatherState,
  ICurrentWeather,
  IForecast,
} from "../../models/IWeather";
import { ISearchHistory, IFavorite } from "../../models/ISearchHistory";
import {
  fetchWeatherByCity,
  fetchWeatherByCoordinates,
  syncOfflineData,
} from "../actions/weatherActions";
import { isUKPostcode } from "../../utils/helpers";
import { isOnline } from "../../utils/helpers";

interface ExtendedWeatherState extends IWeatherState {
  searchHistory: ISearchHistory[];
  favorites: IFavorite[];
  isOnline: boolean;
  lastSync: number | null;
}

const initialState: ExtendedWeatherState = {
  currentWeather: null,
  forecast: null,
  loading: false,
  error: null,
  currentLocation: "",
  searchLocation: "",
  searchHistory: [],
  favorites: [],
  isOnline: true,
  lastSync: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setSearchLocation: (state, action: PayloadAction<string>) => {
      state.searchLocation = action.payload;
    },
    clearWeather: (state) => {
      state.currentWeather = null;
      state.forecast = null;
      state.error = null;
    },
    setSearchHistory: (state, action: PayloadAction<ISearchHistory[]>) => {
      state.searchHistory = action.payload;
    },
    addToSearchHistory: (state, action: PayloadAction<ISearchHistory>) => {
      state.searchHistory =
        state.searchHistory?.filter(
          (item) => item.query !== action.payload.query
        ) || [];
      state.searchHistory?.unshift(action.payload);
      const fiveDaysAgo = Date.now() - 5 * 24 * 60 * 60 * 1000;
      state.searchHistory =
        state.searchHistory?.filter((item) => item.timestamp >= fiveDaysAgo) ||
        [];
    },
    removeFromSearchHistory: (state, action: PayloadAction<string>) => {
      state.searchHistory =
        state.searchHistory?.filter((item) => item.query !== action.payload) ||
        [];
    },
    setFavorites: (state, action: PayloadAction<IFavorite[]>) => {
      state.favorites = action.payload;
    },
    addFavorite: (state, action: PayloadAction<IFavorite>) => {
      const existingIndex =
        state.favorites?.findIndex((f) => f.query === action.payload.query) ??
        -1;
      if (existingIndex >= 0) {
        state.favorites[existingIndex] = action.payload;
      } else {
        state.favorites?.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites =
        state.favorites?.filter((f) => f.query !== action.payload) || [];
    },
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },
    setLastSync: (state, action: PayloadAction<number>) => {
      state.lastSync = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherByCity.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.isOnline = isOnline();
      })
      .addCase(fetchWeatherByCity.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentWeather = action.payload.currentWeather;
        state.forecast = action.payload.forecast;
        state.currentLocation = action.payload.currentWeather.name;
        state.lastSync = Date.now();

        const searchItem: ISearchHistory = {
          query: action.payload.query,
          type: isUKPostcode(action.payload.query) ? "postcode" : "city",
          timestamp: Date.now(),
          weatherData: JSON.stringify(action.payload.currentWeather),
          forecastData: JSON.stringify(action.payload.forecast),
        };

        state.searchHistory =
          state.searchHistory?.filter(
            (item) => item.query !== searchItem.query
          ) || [];
        state.searchHistory?.unshift(searchItem);
        const fiveDaysAgo = Date.now() - 5 * 24 * 60 * 60 * 1000;
        state.searchHistory =
          state.searchHistory?.filter(
            (item) => item.timestamp >= fiveDaysAgo
          ) || [];
      })
      .addCase(fetchWeatherByCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch weather data";
      });

    builder
      .addCase(fetchWeatherByCoordinates.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.isOnline = isOnline();
      })
      .addCase(fetchWeatherByCoordinates.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentWeather = action.payload.currentWeather;
        state.forecast = action.payload.forecast;
        state.currentLocation = action.payload.currentWeather.name;
        state.lastSync = Date.now();

        const searchItem: ISearchHistory = {
          query: action.payload.query,
          type: "city",
          timestamp: Date.now(),
          weatherData: JSON.stringify(action.payload.currentWeather),
          forecastData: JSON.stringify(action.payload.forecast),
        };

        state.searchHistory =
          state.searchHistory?.filter(
            (item) => item.query !== searchItem.query
          ) || [];
        state.searchHistory?.unshift(searchItem);
        const fiveDaysAgo = Date.now() - 5 * 24 * 60 * 60 * 1000;
        state.searchHistory =
          state.searchHistory?.filter(
            (item) => item.timestamp >= fiveDaysAgo
          ) || [];
      })
      .addCase(fetchWeatherByCoordinates.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch weather data";
      });

    builder
      .addCase(syncOfflineData.pending, (state) => {
        state.isOnline = true;
      })
      .addCase(syncOfflineData.fulfilled, (state, action) => {
        state.lastSync = Date.now();

        action.payload.syncedItems.forEach((item) => {
          const searchItem: ISearchHistory = {
            query: item.query,
            type: isUKPostcode(item.query) ? "postcode" : "city",
            timestamp: Date.now(),
            weatherData: JSON.stringify(item.currentWeather),
            forecastData: JSON.stringify(item.forecast),
          };

          state.searchHistory =
            state.searchHistory?.filter(
              (historyItem) => historyItem.query !== searchItem.query
            ) || [];
          state.searchHistory?.unshift(searchItem);
        });

        const fiveDaysAgo = Date.now() - 5 * 24 * 60 * 60 * 1000;
        state.searchHistory =
          state.searchHistory?.filter(
            (item) => item.timestamp >= fiveDaysAgo
          ) || [];

        console.log(`Synced ${action.payload.updated} items`);
      })
      .addCase(syncOfflineData.rejected, (state, action) => {
        console.error("Sync error:", action.payload);
      });
  },
});

export const {
  setError,
  setSearchLocation,
  clearWeather,
  setSearchHistory,
  addToSearchHistory,
  removeFromSearchHistory,
  setFavorites,
  addFavorite,
  removeFavorite,
  setOnlineStatus,
  setLastSync,
} = weatherSlice.actions;

export default weatherSlice.reducer;
