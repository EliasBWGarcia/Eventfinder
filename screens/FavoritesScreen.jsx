import { useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import SavedPlaceRow from "../components/favorites/SavedPlaceRow";
import EmptyState from "../components/favorites/EmptyState";
import SettingsSheet from "../components/settings/SettingsSheet";
import { colors, fonts, fontSizes, spacing, radii, iconSizes, sizes } from "../constants/theme";

const SETTINGS_GEAR = require("../assets/settings/settings-gear.png");

// Saved tab.
export default function FavoritesScreen({ onLogout }) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [settingsVisible, setSettingsVisible] = useState(false);
  // TODO: load from Firebase.
  const favorites = [];

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.xl }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <Text style={styles.title} accessibilityRole="header">
            Saved
          </Text>
          <Pressable
            onPress={() => setSettingsVisible(true)}
            accessibilityRole="button"
            accessibilityLabel="Settings"
            style={({ pressed }) => [styles.settingsButton, pressed && styles.pressed]}
          >
            <Image source={SETTINGS_GEAR} style={styles.settingsGear} />
          </Pressable>
        </View>
        <Text style={styles.subtitle}>Good finds, kept for later.</Text>

        <View style={styles.search}>
          <Ionicons name="search-outline" size={iconSizes.md} color={colors.inkMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search your saved places"
            placeholderTextColor={colors.inkMuted}
            returnKeyType="search"
            clearButtonMode="while-editing"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>All saved</Text>
          <Text style={styles.sortLabel}>Recently saved</Text>
        </View>
        {favorites.length === 0 ? (
          <EmptyState
            title="No saved places yet"
            message="Tap the bookmark on a place to keep it here for later."
          />
        ) : (
          <View style={styles.list}>
            {favorites.map((place, index) => (
              <SavedPlaceRow key={place.id} place={place} showDivider={index > 0} />
            ))}
          </View>
        )}
      </ScrollView>

      <SettingsSheet
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        onLogout={onLogout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.largeTitle,
    color: colors.ink,
  },
  settingsButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: "center",
    justifyContent: "center",
  },
  settingsGear: {
    width: sizes.settingsGear,
    height: sizes.settingsGear,
    // Mirrored in the design.
    transform: [{ scaleX: -1 }],
  },
  pressed: {
    opacity: 0.7,
  },
  subtitle: {
    marginTop: spacing.xs,
    fontFamily: fonts.regular,
    fontSize: fontSizes.bodyLg,
    color: colors.inkMuted,
  },
  search: {
    marginTop: spacing.lg,
    height: sizes.searchHeight,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.fill,
    borderRadius: radii.s,
    paddingHorizontal: spacing.md,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    marginLeft: spacing.sm,
    padding: 0,
    fontFamily: fonts.regular,
    fontSize: fontSizes.subhead,
    color: colors.ink,
  },
  sectionRow: {
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.title3,
    color: colors.ink,
  },
  sortLabel: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.inkMuted,
  },
  list: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    overflow: "hidden",
  },
});
