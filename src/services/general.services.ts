import { config } from "../utils/config";
import { ICurrentWeather, IForecast } from "../models/IWeather";
import { isUKPostcode, isOnline } from "../utils/helpers";
import {
  getUKPostcodeLocation,
  normalizeUKPostcode,
  formatUKPostcode,
} from "../utils/ukPostcodes";

export interface ILocationSuggestion {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
  displayName: string;
  postalCode?: string;
}

const createTimeoutSignal = (timeoutMs: number): AbortSignal => {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), timeoutMs);
  return controller.signal;
};

export const generalServices = {
  getCurrentWeather: async (query: string): Promise<ICurrentWeather> => {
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

    const url = isUKPostcode(query)
      ? `${config.weatherApiUrl}/weather?zip=${query},GB&appid=${config.weatherApiKey}&units=metric`
      : `${config.weatherApiUrl}/weather?q=${query}&appid=${config.weatherApiKey}&units=metric`;

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        signal: createTimeoutSignal(30000),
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
      if (error.name === "AbortError" || error.name === "TimeoutError") {
        throw new Error(
          "Request timeout. Please check your internet connection and try again."
        );
      }
      if (error.message?.includes("NetworkError")) {
        throw new Error(
          error.message ||
            "Network error. Please check your internet connection and try again."
        );
      }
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
          error.message ||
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
          error.message ||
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
          error.message ||
            "Network error. Please check your internet connection and try again."
        );
      }
      throw error;
    }
  },

  getLocationSuggestions: async (
    query: string,
    limit: number = 50
  ): Promise<ILocationSuggestion[]> => {
    if (!isOnline()) {
      return [];
    }

    if (!config.weatherApiKey) {
      return [];
    }

    if (!query || query.trim().length < 1) {
      return [];
    }

    const trimmedQuery = query.trim();
    const isUKPostalCode = isUKPostcode(trimmedQuery);
    const suggestions: ILocationSuggestion[] = [];

    try {
      if (isUKPostalCode) {
        const hardcodedLocation = getUKPostcodeLocation(trimmedQuery);
        if (hardcodedLocation) {
          const formattedPostcode = formatUKPostcode(trimmedQuery);
          suggestions.push({
            name: hardcodedLocation.name,
            country: hardcodedLocation.country,
            state: hardcodedLocation.region,
            lat: hardcodedLocation.lat,
            lon: hardcodedLocation.lon,
            displayName: hardcodedLocation.region
              ? `${hardcodedLocation.name}, ${hardcodedLocation.region}, ${hardcodedLocation.country}`
              : `${hardcodedLocation.name}, ${hardcodedLocation.country}`,
            postalCode: formattedPostcode,
          });
          return suggestions;
        }
      }

      try {
        const searchQueries = isUKPostalCode
          ? [
              `${trimmedQuery},GB`,
              `${trimmedQuery.replace(/\s+/g, "")},GB`,
              trimmedQuery,
            ]
          : [`${trimmedQuery},GB`, trimmedQuery];

        const directPromises = searchQueries.map(async (searchQuery) => {
          try {
            const directResponse = await fetch(
              `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
                searchQuery
              )}&limit=${limit}&appid=${config.weatherApiKey}`,
              {
                method: "GET",
                headers: {
                  Accept: "application/json",
                },
                signal: createTimeoutSignal(10000),
              }
            );

            if (directResponse.ok) {
              const directData = await directResponse.json();
              return directData || [];
            }
            return [];
          } catch (error) {
            return [];
          }
        });

        const allResults = await Promise.all(directPromises);
        const combinedResults = allResults.flat();

        combinedResults.forEach((item: any) => {
          if (!item || !item.name) return;

          if (item.country !== "GB") {
            return;
          }

          const isDuplicate = suggestions.some(
            (s) =>
              s.lat === item.lat && s.lon === item.lon && s.name === item.name
          );

          if (!isDuplicate) {
            suggestions.push({
              name: item.name,
              country: item.country,
              state: item.state,
              lat: item.lat,
              lon: item.lon,
              displayName: item.state
                ? `${item.name}, ${item.state}, ${item.country}`
                : `${item.name}, ${item.country}`,
              postalCode: isUKPostalCode ? trimmedQuery : undefined,
            });
          }
        });
      } catch (error) {
        console.error("Error fetching direct suggestions:", error);
      }

      if (isUKPostalCode && suggestions.length === 0) {
        try {
          const normalizedPostcode = trimmedQuery
            .replace(/\s+/g, "")
            .toUpperCase();

          const zipResponse = await fetch(
            `https://api.openweathermap.org/geo/1.0/zip?zip=${encodeURIComponent(
              normalizedPostcode
            )},GB&appid=${config.weatherApiKey}`,
            {
              method: "GET",
              headers: { Accept: "application/json" },
              signal: createTimeoutSignal(10000),
            }
          );

          if (zipResponse.ok) {
            const zipData = await zipResponse.json();
            if (
              zipData &&
              zipData.name &&
              !zipData.cod &&
              (zipData.country === "GB" || !zipData.country)
            ) {
              suggestions.push({
                name: zipData.name,
                country: zipData.country || "GB",
                state: zipData.state,
                lat: zipData.lat,
                lon: zipData.lon,
                displayName: zipData.state
                  ? `${zipData.name}, ${zipData.state}, ${zipData.country}`
                  : `${zipData.name}, ${zipData.country}`,
                postalCode: trimmedQuery,
              });
            }
          }
        } catch (error) {
          console.error("Error fetching UK postcode via zip:", error);
        }
      }

      return suggestions.slice(0, limit);
    } catch (error: any) {
      console.error("Error fetching suggestions:", error);
      return [];
    }
  },
};
