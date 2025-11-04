import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  IWeatherState,
  ICurrentWeather,
  IForecast,
} from "../../models/IWeather";
import { ISearchHistory, IFavorite } from "../../models/ISearchHistory";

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
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setCurrentWeather: (state, action: PayloadAction<ICurrentWeather>) => {
      state.currentWeather = action.payload;
      state.currentLocation = action.payload.name;
      state.loading = false;
      state.error = null;
    },
    setForecast: (state, action: PayloadAction<IForecast>) => {
      state.forecast = action.payload;
      state.loading = false;
      state.error = null;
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
      // Remove existing entry with same query if exists
      state.searchHistory =
        state.searchHistory?.filter(
          (item) => item.query !== action.payload.query
        ) || [];
      // Add new entry at the beginning
      state.searchHistory?.unshift(action.payload);
      // Keep data from last 5 days - remove entries older than 5 days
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
});

export const {
  setLoading,
  setError,
  setCurrentWeather,
  setForecast,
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
