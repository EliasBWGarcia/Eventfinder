import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import TimeRangeSlider from "../components/TimeRangeSlider";
import EventMap from "../components/EventMap";
import { ALL_CATEGORIES } from "../constants/categories";
import { colors, fonts, fontSizes, spacing, iconSizes } from "../constants/theme";

const SUN = require("../assets/discover/sun.svg");

// Static text from the design until weather data is connected.
const CITY = "Copenhagen";
const TEMPERATURE = 12;

// Map-first home screen: header with search and filters, and the map below.
export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [timeRange, setTimeRange] = useState({ start: 12, end: 18 });

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <View style={styles.titleRow}>
          <Text style={styles.city}>{CITY}</Text>
          <View style={styles.weather}>
            <Image source={SUN} style={styles.sun} />
            <Text style={styles.temperature}>{TEMPERATURE}°</Text>
          </View>
        </View>

        <View style={styles.section}>
          <SearchBar value={query} onChangeText={setQuery} />
        </View>

        <View style={styles.section}>
          <FilterBar selected={category} onSelect={setCategory} />
        </View>

        <View style={styles.section}>
          <TimeRangeSlider
            start={timeRange.start}
            end={timeRange.end}
            onChange={setTimeRange}
          />
        </View>
      </View>

      <EventMap />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  city: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.xl,
    color: colors.primary,
  },
  weather: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: spacing.md,
  },
  sun: {
    width: iconSizes.xl,
    height: iconSizes.xl,
    marginRight: spacing.sm,
  },
  temperature: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.lg,
    color: colors.text,
  },
  section: {
    marginTop: spacing.lg,
  },
});
