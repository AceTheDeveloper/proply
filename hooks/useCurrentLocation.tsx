// hooks/useCurrentLocation.ts
import * as Location from "expo-location";
import { useState } from "react";

type LocationResult = {
  latitude: number;
  longitude: number;
  city: string | null;
  region: string | null;
  country: string | null;
};

export function useCurrentLocation() {
  const [location, setLocation] = useState<LocationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function getCurrentLocation() {
    setLoading(true);
    setError(null);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setError("Permission to access location was denied");
        setLoading(false);
        return;
      }

      console.log("Location STATUS :", status);

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = position.coords;

      const [address] = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      setLocation({
        latitude,
        longitude,
        city: address?.city ?? null,
        region: address?.region ?? null,
        country: address?.country ?? null,
      });
    } catch (err) {
      setError("Unable to fetch location");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return { location, loading, error, getCurrentLocation };
}
