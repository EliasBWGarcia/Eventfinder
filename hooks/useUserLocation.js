import { useEffect, useState } from "react";
import * as Location from "expo-location";

// The user's position, or null if it isn't available.
export default function useUserLocation() {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    // Ignore the result if the screen has closed.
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
