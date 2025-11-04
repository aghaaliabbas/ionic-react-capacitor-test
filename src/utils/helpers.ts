// Helper functions

/**
 * Check if a string is a UK postcode
 * UK postcode format: AA9A 9AA or A9A 9AA or A9 9AA or A99 9AA or AA9 9AA or AA99 9AA
 */
export const isUKPostcode = (query: string): boolean => {
  const postcodeRegex = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i;
  return postcodeRegex.test(query.trim());
};

/**
 * Normalize UK postcode format (remove spaces, convert to uppercase)
 */
export const normalizePostcode = (postcode: string): string => {
  return postcode.trim().replace(/\s+/g, "").toUpperCase();
};

/**
 * Format postcode for display (add space)
 */
export const formatPostcode = (postcode: string): string => {
  const normalized = normalizePostcode(postcode);
  if (normalized.length >= 5) {
    return `${normalized.slice(0, -3)} ${normalized.slice(-3)}`;
  }
  return normalized;
};

/**
 * Check if device is online
 */
export const isOnline = (): boolean => {
  if (typeof navigator !== "undefined" && "onLine" in navigator) {
    return navigator.onLine;
  }
  return true; // Assume online if can't determine
};

/**
 * Format temperature with unit
 */
export const formatTemperature = (
  temp: number,
  unit: string = "°C"
): string => {
  return `${Math.round(temp)}${unit}`;
};

/**
 * Format date for display
 */
export const formatDate = (timestamp: number | string | Date): string => {
  const date =
    typeof timestamp === "number"
      ? new Date(timestamp * 1000)
      : typeof timestamp === "string"
      ? new Date(timestamp)
      : timestamp;

  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
};

/**
 * Format time for display
 */
export const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
