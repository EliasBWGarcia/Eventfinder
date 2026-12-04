import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import SearchBar from "../components/discover/SearchBar";
import EventMap from "../components/discover/EventMap";
import { colors, fonts, fontSizes, spacing } from "../constants/theme";

const CITY = "Copenhagen";

// Map-first home screen: header with the city and search, and the map below.
export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <Text style={styles.city}>{CITY}</Text>

        <View style={styles.section}>
          <SearchBar value={query} onChangeText={setQuery} />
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
  city: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.xl,
    color: colors.primary,
  },
  section: {
    marginTop: spacing.lg,
  },
});
