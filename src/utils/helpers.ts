export const isUKPostcode = (query: string): boolean => {
  const trimmed = query.trim().toUpperCase();
  const postcodeRegex = /^[A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2}$/i;
  return postcodeRegex.test(trimmed);
};

export const looksLikePostalCode = (query: string): boolean => {
  const trimmed = query.trim();

  if (isUKPostcode(trimmed)) {
    return true;
  }

  const usZipRegex = /^\d{5}(-\d{4})?$/;
  if (usZipRegex.test(trimmed)) {
    return true;
  }

  const canadianPostalRegex = /^[A-Z]\d[A-Z]\s?\d[A-Z]\d$/i;
  if (canadianPostalRegex.test(trimmed)) {
    return true;
  }

  const generalPostalRegex = /^[A-Z0-9\s-]{3,10}$/i;
  const digitCount = (trimmed.match(/\d/g) || []).length;
  const letterCount = (trimmed.match(/[A-Z]/gi) || []).length;

  if (
    digitCount >= 3 &&
    generalPostalRegex.test(trimmed) &&
    trimmed.length <= 10
  ) {
    return true;
  }

  return false;
};

export const normalizePostcode = (postcode: string): string => {
  return postcode.trim().replace(/\s+/g, "").toUpperCase();
};

export const formatPostcode = (postcode: string): string => {
  const normalized = normalizePostcode(postcode);
  if (normalized.length >= 5) {
    return `${normalized.slice(0, -3)} ${normalized.slice(-3)}`;
  }
  return normalized;
};

export const isOnline = (): boolean => {
  if (typeof navigator !== "undefined" && "onLine" in navigator) {
    return navigator.onLine;
  }
  return true;
};

export const formatTemperature = (
  temp: number,
  unit: string = "°C"
): string => {
  return `${Math.round(temp)}${unit}`;
};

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

export const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
