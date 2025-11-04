import { Geolocation } from "@capacitor/geolocation";
import { Capacitor } from "@capacitor/core";

export interface ILocation {
  latitude: number;
  longitude: number;
}

class GeolocationService {
  async getCurrentPosition(): Promise<ILocation | null> {
    try {
      // Check if geolocation is available
      const permissions = await Geolocation.checkPermissions();

      if (permissions.location !== "granted") {
        const request = await Geolocation.requestPermissions();
        if (request.location !== "granted") {
          throw new Error(
            "Location permission denied. Please enable location access in your device settings."
          );
        }
      }

      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000, // Increased timeout for mobile
        maximumAge: 0, // Don't use cached position
      });

      if (!position || !position.coords) {
        throw new Error("Unable to get location coordinates");
      }

      return {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };
    } catch (error: any) {
      console.error("Error getting location:", error);

      // Fallback for web
      if (Capacitor.getPlatform() === "web") {
        return this.getWebLocation();
      }

      // For mobile, throw the error with a helpful message
      if (error.message) {
        throw error;
      }

      throw new Error(
        "Failed to get location. Please check your device location settings and ensure location services are enabled."
      );
    }
  }

  private getWebLocation(): Promise<ILocation | null> {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => {
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
        }
      );
    });
  }

  async checkPermissions(): Promise<"granted" | "denied" | "prompt"> {
    try {
      const permissions = await Geolocation.checkPermissions();
      const location = permissions.location;
      if (location === "granted" || location === "denied") {
        return location;
      }
      return "prompt";
    } catch (error) {
      return "prompt";
    }
  }
}

export const geolocationService = new GeolocationService();
