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

// Det centrale København. Bruges også, når adgang til placering er afvist.
const CITY_REGION = {
  latitude: 55.6761,
  longitude: 12.5683,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

// Tættere zoom, når kortet centreres på brugeren.
const USER_ZOOM = {
  latitudeDelta: 0.012,
  longitudeDelta: 0.012,
};

const ANIMATION_MS = 500;

// Skjuler butikker, restauranter, busstoppesteder osv. på Android (Google Maps),
// så kun vores egne markører skiller sig ud. iOS bruger i stedet showsPointsOfInterests.
const QUIET_MAP_STYLE = [
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  {
    featureType: "transit",
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }],
  },
];

// Kort over København (Apple Maps på iOS, Google Maps på Android).
// Viser en markør for hvert event, der har koordinater.
// onSelectEvent(event) kaldes, når der trykkes på en markør, og onPressMap, når der trykkes på selve kortet.
export default function EventMap({ events, onSelectEvent, onPressMap }) {
  const mapRef = useRef(null);
  // Brugerens position, eller null hvis den ikke er tilgængelig.
  const [location, setLocation] = useState(null);

  // Spørg efter brugerens position én gang.
  useEffect(() => {
    // Ignorér resultatet, hvis skærmen er lukket.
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

  // Flyt kortet hen til brugeren, når positionen er kendt.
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
        showsPointsOfInterests={true}
        showsBuildings={true}
        customMapStyle={QUIET_MAP_STYLE}
        onPress={(e) => {
          // På iOS får kortet også trykket, når der trykkes på en markør. Det tryk ignoreres.
          if (e.nativeEvent.action === "marker-press") return;
          onPressMap();
        }}
      >
        {events.map((event) => {
          // Spring events uden koordinater over.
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
