import { useEffect, useRef } from "react";
import { View, Pressable, StyleSheet } from "react-native";
import MapView from "react-native-maps";
import { Image } from "expo-image";

import useUserLocation from "../../hooks/useUserLocation";
import { CITY_REGION, USER_ZOOM, MAP_ANIMATION_MS } from "../../constants/map";
import { colors, spacing, radii, iconSizes, sizes, shadows } from "../../constants/theme";

const LOCATE = require("../../assets/discover/locate.svg");

// Interactive map of Copenhagen. react-native-maps uses Apple Maps on iOS
// and Google Maps on Android by default, and both work in Expo Go.
export default function EventMap() {
  const mapRef = useRef(null);
  const { location } = useUserLocation();

  // Move the map to the user the first time their position arrives.
  useEffect(() => {
    if (location) {
      mapRef.current?.animateToRegion({ ...location, ...USER_ZOOM }, MAP_ANIMATION_MS);
    }
  }, [location]);

  function recenter() {
    // Without location permission, fall back to central Copenhagen.
    const target = location ? { ...location, ...USER_ZOOM } : CITY_REGION;
    mapRef.current?.animateToRegion(target, MAP_ANIMATION_MS);
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={CITY_REGION}
        showsUserLocation={location !== null}
        showsMyLocationButton={false}
        showsCompass={false}
        toolbarEnabled={false}
      />

      <Pressable
        onPress={recenter}
        accessibilityRole="button"
        accessibilityLabel="Center map on my location"
        style={({ pressed }) => [styles.recenter, pressed && styles.pressed]}
      >
        <Image source={LOCATE} style={styles.locateIcon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  recenter: {
    position: "absolute",
    right: spacing.lg,
    bottom: spacing.lg,
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radii.full,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: shadows.floating,
  },
  locateIcon: {
    width: iconSizes.lg,
    height: iconSizes.lg,
  },
  pressed: {
    opacity: 0.7,
  },
});
