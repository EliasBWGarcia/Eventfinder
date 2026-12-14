import { useEffect, useRef, useState } from "react";
import { View, Pressable, StyleSheet, Linking, Text } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { Image } from "expo-image";
import * as Location from "expo-location";

import {
  colors,
  fontSizes,
  spacing,
  radii,
  iconSizes,
  sizes,
  shadows,
} from "../../constants/theme";

const LOCATE = require("../../assets/discover/locate.svg");

// Central Copenhagen. Also used when location is denied.
const CITY_REGION = {
  latitude: 55.6761,
  longitude: 12.5683,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

// Closer zoom when centering on the user.
const USER_ZOOM = {
  latitudeDelta: 0.012,
  longitudeDelta: 0.012,
};

const ANIMATION_MS = 500;

// Hides shops, restaurants, bus stops etc. on Android (Google Maps),
// so only our own markers stand out. iOS uses showsPointsOfInterests instead.
const QUIET_MAP_STYLE = [
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  {
    featureType: "transit",
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }],
  },
];

// Map of Copenhagen (Apple Maps on iOS, Google Maps on Android).
// Shows a marker for each event that has coordinates.
// onSelectEvent(event) is called when a marker is pressed, and onPressMap when the map itself is.
export default function EventMap({ events, onSelectEvent, onPressMap }) {
  const mapRef = useRef(null);
  // The user's position, or null if it isn't available.
  const [location, setLocation] = useState(null);

  // Ask for the user's position once.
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

  // Move to the user once their position is known.
  useEffect(() => {
    if (location) {
      mapRef.current?.animateToRegion(
        { ...location, ...USER_ZOOM },
        ANIMATION_MS,
      );
    }
  }, [location]);

  function recenter() {
    const target = location ? { ...location, ...USER_ZOOM } : CITY_REGION;
    mapRef.current?.animateToRegion(target, ANIMATION_MS);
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
        showsPointsOfInterests={false}
        showsBuildings={false}
        customMapStyle={QUIET_MAP_STYLE}
        onPress={(e) => {
          // On iOS the map also gets the press when a marker is pressed. Ignore that one.
          if (e.nativeEvent.action === "marker-press") return;
          onPressMap();
        }}
      >
        {events.map((event) => {
          // Skip events without coordinates.
          if (
            event.location?.latitude == null ||
            event.location?.longitude == null
          ) {
            return null;
          }

          return (
            <Marker
              key={event.id}
              coordinate={{
                latitude: event.location.latitude,
                longitude: event.location.longitude,
              }}
              onPress={() => onSelectEvent(event)}
              pinColor={colors.primary}
            />
          );
        })}
      </MapView>

      <Pressable
        onPress={recenter}
        accessibilityRole="button"
        accessibilityLabel="Centrér kortet på min position"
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
  credits: {
    position: "absolute",
    top: spacing.lg,
    left: spacing.lg,
    padding: spacing.xs,
    backgroundColor: colors.background,
    borderRadius: radii.s,
  },
  link: {
    fontSize: fontSizes.base,
    color: colors.primary,
    textDecorationLine: "underline",
  },
  recenter: {
    position: "absolute",
    right: spacing.lg,
    top: spacing.lg,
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
