export interface ISearchHistory {
  id?: number;
  query: string; // City name or UK postcode
  type: "city" | "postcode";
  timestamp: number;
  weatherData?: string; // JSON stringified weather data
  forecastData?: string; // JSON stringified forecast data
}

export interface IFavorite {
  id?: number;
  query: string;
  type: "city" | "postcode";
  displayName: string;
  timestamp: number;
  weatherData?: string;
  forecastData?: string;
}

