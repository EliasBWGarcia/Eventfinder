import { useEffect, useState } from "react";
import * as Location from "expo-location";

// Gets the user's position once. Returns null if permission is denied or
// location services are off, so the map can fall back to Copenhagen.
export default function useUserLocation() {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    // Avoids setting state if the screen closes before the position arrives.
    let active = true;

    async function loadLocation() {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== Location.PermissionStatus.GRANTED) return;

        const position = await Location.getCurrentPositionAsync({});
        if (active) {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        }
      } catch (error) {
        // For example when location services are turned off on the phone.
        console.warn("Could not get location:", error.message);
      }
    }

    loadLocation();
    return () => {
      active = false;
    };
  }, []);

  return { location };
}
