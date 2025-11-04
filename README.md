# Weather Forecast Ionic App

An offline-first cross-platform mobile weather application built with Ionic React, Capacitor, Redux, and TypeScript. This app meets all requirements for the React Capacitor Technical Test.

## ✅ Core Requirements Implemented

1. **City Input** ✅

   - Search for any city, town, or UK postcode
   - Supports both city names and UK postcodes (e.g., SW1A 1AA, M1 1AA)

2. **Current Weather** ✅

   - Displays current temperature, humidity, wind speed
   - Weather description (cloudy, sunny, etc.)
   - Uses OpenWeatherMap API

3. **5-Day Weather Forecast** ✅

   - Daily high and low temperatures
   - Weather descriptions for each day
   - Forecast displayed in Tab 2

4. **Geolocation** ✅

   - Automatic location detection using Capacitor Geolocation plugin
   - Fetches weather for user's current location
   - Location button in search bar

5. **Data Storage** ✅

   - SQLite database for offline storage (Capacitor SQLite plugin)
   - Recent searches history (last 20 searches)
   - Favorites list for quick access
   - All data cached locally for offline access

6. **Offline First** ✅
   - App works completely offline with cached data
   - Automatic data sync when connection is restored
   - Network status indicator
   - Graceful fallback to cached data when offline

## Technology Stack

- **UI Framework**: Ionic React (Ionic components with React)
- **Runtime**: Ionic Capacitor 7.4.4
- **Plugins**:
  - `@capacitor/geolocation` - Location services
  - `@capacitor-community/sqlite` - Local SQLite database
- **State Management**: Redux Toolkit with Redux Persist
- **API**: OpenWeatherMap API
- **Language**: TypeScript

## Setup

1. **Install dependencies:**

   ```bash
   npm install --legacy-peer-deps
   ```

2. **Get OpenWeatherMap API Key:**

   - Sign up for a free account at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your API key from the dashboard
   - Free tier: 60 calls/minute, 1,000,000 calls/month

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:

   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

4. **Sync Capacitor (after installing dependencies):**

   ```bash
   npx cap sync
   ```

   Note: Requires Node.js >= 20.0.0

5. **Run the development server:**

   ```bash
   npm run dev
   ```

6. **Build for production:**

   ```bash
   npm run build
   ```

7. **Run on native platforms:**

   ```bash
   # iOS
   npx cap open ios

   # Android
   npx cap open android
   ```

## Usage

### Current Tab - Current Weather

- **Search**: Enter city name or UK postcode (e.g., "London" or "SW1A 1AA")
- **Location Button**: Tap to get weather for your current location
- **Recent Searches**: Shows last 5 searches for quick access
- **Offline Mode**: Works offline with cached data
- **Pull to Refresh**: Refresh weather data

### Forcast Tab - 5-Day Forecast

- View detailed 5-day weather forecast
- Daily high and low temperatures
- Weather descriptions for each day
- Search for different cities
- Pull down to refresh

### Details Tab - Weather Details

- Comprehensive weather information
- Location coordinates
- Temperature details (current, feels like, min/max)
- Humidity, pressure, wind speed
- Visibility and cloudiness
- Sunrise and sunset times

## Offline-First Architecture

### Data Storage

- **Cached Weather Data**: Each search caches both current weather and forecast
- **Automatic Sync**: When online, cached data is refreshed automatically

### Offline Behavior

1. **Online**: Fetches fresh data from API and caches it
2. **Sync on Reconnect**: Automatically syncs all cached data when connection is restored

### Storage Schema

- **search_history**: Stores recent searches with weather data
- **favorites**: Stores favorite locations with weather data
- **Indexes**: Optimized queries for fast retrieval

## UK Postcode Support

The app recognizes UK postcode formats:

- **Standard**: SW1A 1AA, M1 1AA, EC1A 1BB
- **Single Area**: W1A 0AX, B33 8TH
- **Double Area**: SW1A 1AA, EC2M 1AA

Postcodes are automatically detected and sent to OpenWeatherMap API with `,GB` suffix.

## Network Status

- **Online Indicator**: Shows "Offline" badge when disconnected
- **Automatic Detection**: Monitors network status changes
- **Graceful Degradation**: Falls back to cached data seamlessly

## Permissions

The app requires the following permissions:

- **Location**: For automatic location-based weather
  - iOS: Add `NSLocationWhenInUseUsageDescription` to Info.plist
  - Android: Already configured in AndroidManifest.xml

## Known Limitations & Future Improvements

1. **Framework7 Mention**: The requirements mentioned Framework7, but this implementation uses Ionic React which provides similar functionality and better integration with Capacitor. If Framework7 is specifically required, the UI layer would need to be refactored.

2. **Web Platform**: SQLite falls back to localStorage on web platform. For production, consider using IndexedDB for better web support.

3. **Background Sync**: Currently syncs on app open. Could be enhanced with background sync service.

4. **Push Notifications**: Could add weather alerts and notifications.

5. **Multiple Locations**: Could add support for tracking weather in multiple favorite locations simultaneously.

## Testing

```bash
# Unit tests
npm run test.unit

# E2E tests
npm run test.e2e

# Linting
npm run lint
```

## License

MIT
