// Application configuration
export const config = {
  apiUrl: import.meta.env.VITE_API_URL || "http://localhost:3000",
  weatherApiKey:
    import.meta.env.VITE_WEATHER_API_KEY || "a61d47bbed4a8a734e84c0465e804551",
  weatherApiUrl: "https://api.openweathermap.org/data/2.5",
  // Add other configuration values here
};

// Debug: Log API key status (only in development)
if (import.meta.env.DEV) {
  console.log(
    "API Key loaded:",
    config.weatherApiKey ? "Yes (hidden)" : "No - Missing!"
  );
  console.log("API Key length:", config.weatherApiKey?.length || 0);
}
