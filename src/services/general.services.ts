import { config } from "../utils/config";
import { ICurrentWeather, IForecast } from "../models/IWeather";
import { isUKPostcode, isOnline } from "../utils/helpers";

// Helper to create timeout signal (polyfill for AbortSignal.timeout)
const createTimeoutSignal = (timeoutMs: number): AbortSignal => {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), timeoutMs);
  return controller.signal;
};

// General services for API calls
export const generalServices = {
  getCurrentWeather: async (query: string): Promise<ICurrentWeather> => {
    // Check if online
    if (!isOnline()) {
      throw new Error(
        "No internet connection. Please check your network settings."
      );
    }

    if (!config.weatherApiKey) {
      throw new Error(
        "OpenWeatherMap API key is missing. Please add VITE_WEATHER_API_KEY to your .env file."
      );
    }

    // Handle UK postcode - use zip parameter for postcodes
    const url = isUKPostcode(query)
      ? `${config.weatherApiUrl}/weather?zip=${query},GB&appid=${config.weatherApiKey}&units=metric`
      : `${config.weatherApiUrl}/weather?q=${query}&appid=${config.weatherApiKey}&units=metric`;

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        // Add timeout for mobile
        signal: createTimeoutSignal(30000), // 30 second timeout
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || response.statusText;

        if (response.status === 401) {
          throw new Error(
            `API Key Error: ${errorMessage}. Please check if your API key is valid and activated. New API keys may take a few minutes to activate.`
          );
        }

        throw new Error(`Failed to fetch weather: ${errorMessage}`);
      }

      return response.json();
    } catch (error: any) {
      // Handle network errors specifically for mobile
      if (error.name === "AbortError" || error.name === "TimeoutError") {
        throw new Error(
          "Request timeout. Please check your internet connection and try again."
        );
      }
      if (
        error.message?.includes("Failed to fetch") ||
        error.message?.includes("NetworkError")
      ) {
        throw new Error(
          "Network error. Please check your internet connection and try again."
        );
      }
      // Re-throw other errors
      throw error;
    }
  },

  getWeatherByCoordinates: async (
    lat: number,
    lon: number
  ): Promise<ICurrentWeather> => {
    if (!isOnline()) {
      throw new Error(
        "No internet connection. Please check your network settings."
      );
    }

    if (!config.weatherApiKey) {
      throw new Error(
        "OpenWeatherMap API key is missing. Please add VITE_WEATHER_API_KEY to your .env file."
      );
    }

    try {
      const response = await fetch(
        `${config.weatherApiUrl}/weather?lat=${lat}&lon=${lon}&appid=${config.weatherApiKey}&units=metric`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          signal: createTimeoutSignal(30000), // 30 second timeout
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || response.statusText;

        if (response.status === 401) {
          throw new Error(
            `API Key Error: ${errorMessage}. Please check if your API key is valid and activated. New API keys may take a few minutes to activate.`
          );
        }

        throw new Error(`Failed to fetch weather: ${errorMessage}`);
      }

      return response.json();
    } catch (error: any) {
      if (error.name === "AbortError" || error.name === "TimeoutError") {
        throw new Error(
          "Request timeout. Please check your internet connection and try again."
        );
      }
      if (
        error.message?.includes("Failed to fetch") ||
        error.message?.includes("NetworkError")
      ) {
        throw new Error(
          "Network error. Please check your internet connection and try again."
        );
      }
      throw error;
    }
  },

  getForecast: async (query: string): Promise<IForecast> => {
    if (!isOnline()) {
      throw new Error(
        "No internet connection. Please check your network settings."
      );
    }

    if (!config.weatherApiKey) {
      throw new Error(
        "OpenWeatherMap API key is missing. Please add VITE_WEATHER_API_KEY to your .env file."
      );
    }

    // Handle UK postcode
    const url = isUKPostcode(query)
      ? `${config.weatherApiUrl}/forecast?zip=${query},GB&appid=${config.weatherApiKey}&units=metric`
      : `${config.weatherApiUrl}/forecast?q=${query}&appid=${config.weatherApiKey}&units=metric`;

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(30000),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || response.statusText;

        if (response.status === 401) {
          throw new Error(
            `API Key Error: ${errorMessage}. Please check if your API key is valid and activated. New API keys may take a few minutes to activate.`
          );
        }

        throw new Error(`Failed to fetch forecast: ${errorMessage}`);
      }

      return response.json();
    } catch (error: any) {
      if (error.name === "AbortError" || error.name === "TimeoutError") {
        throw new Error(
          "Request timeout. Please check your internet connection and try again."
        );
      }
      if (
        error.message?.includes("Failed to fetch") ||
        error.message?.includes("NetworkError")
      ) {
        throw new Error(
          "Network error. Please check your internet connection and try again."
        );
      }
      throw error;
    }
  },

  getForecastByCoordinates: async (
    lat: number,
    lon: number
  ): Promise<IForecast> => {
    if (!isOnline()) {
      throw new Error(
        "No internet connection. Please check your network settings."
      );
    }

    if (!config.weatherApiKey) {
      throw new Error(
        "OpenWeatherMap API key is missing. Please add VITE_WEATHER_API_KEY to your .env file."
      );
    }

    try {
      const response = await fetch(
        `${config.weatherApiUrl}/forecast?lat=${lat}&lon=${lon}&appid=${config.weatherApiKey}&units=metric`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          signal: createTimeoutSignal(30000),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || response.statusText;

        if (response.status === 401) {
          throw new Error(
            `API Key Error: ${errorMessage}. Please check if your API key is valid and activated. New API keys may take a few minutes to activate.`
          );
        }

        throw new Error(`Failed to fetch forecast: ${errorMessage}`);
      }

      return response.json();
    } catch (error: any) {
      if (error.name === "AbortError" || error.name === "TimeoutError") {
        throw new Error(
          "Request timeout. Please check your internet connection and try again."
        );
      }
      if (
        error.message?.includes("Failed to fetch") ||
        error.message?.includes("NetworkError")
      ) {
        throw new Error(
          "Network error. Please check your internet connection and try again."
        );
      }
      throw error;
    }
  },
};
