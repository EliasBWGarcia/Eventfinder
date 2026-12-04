import { useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CollectionCard from "../components/favorites/CollectionCard";
import SavedPlaceRow from "../components/favorites/SavedPlaceRow";
import EmptyState from "../components/common/EmptyState";
import { searchEvents, formatPlaceCount } from "../utils/eventUtils";
import { colors, fonts, fontSizes, spacing, radii, iconSizes, sizes } from "../constants/theme";

// The user's saved places: search, collections, and the full list.
export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  // Empty until the screen is connected to Firebase.
  const favorites = [];
  const collections = [];

  const visiblePlaces = searchEvents(favorites, query);

  // Picks what to show in the "All saved" section.
  function renderPlaces() {
    if (favorites.length === 0) {
      return (
        <EmptyState
          title="No saved places yet"
          message="Tap the bookmark on a place to keep it here for later."
        />
      );
    }
    if (visiblePlaces.length === 0) {
      return <EmptyState title="No matches" message="Try another search." />;
    }
    return (
      <View style={styles.list}>
        {visiblePlaces.map((place, index) => (
          <SavedPlaceRow key={place.id} place={place} showDivider={index > 0} />
        ))}
      </View>
    );
  }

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
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{formatPlaceCount(favorites.length)}</Text>
          </View>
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
          <Text style={styles.sectionTitle}>Your collections</Text>
          <Pressable accessibilityRole="button" hitSlop={spacing.md} style={styles.link}>
            <Ionicons name="add" size={iconSizes.sm} color={colors.accent} />
            <Text style={styles.linkText}>New list</Text>
          </Pressable>
        </View>
        {collections.length === 0 ? (
          <Text style={styles.hint}>Group places into lists, like “Coffee first”.</Text>
        ) : (
          <View style={styles.collections}>
            {collections.map((collection) => (
              <CollectionCard
                key={collection.id}
                collection={collection}
                style={styles.collectionCard}
              />
            ))}
          </View>
        )}

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>All saved</Text>
          <Text style={styles.sortLabel}>Recently saved</Text>
        </View>
        {renderPlaces()}
      </ScrollView>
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
  countBadge: {
    backgroundColor: colors.fill,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.s,
  },
  countText: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.base,
    color: colors.inkMuted,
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
  link: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s,
  },
  linkText: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.primary,
  },
  hint: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.body,
    color: colors.inkMuted,
  },
  sortLabel: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.inkMuted,
  },
  collections: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  // Two cards per row; flexGrow lets a lone last card fill the row.
  collectionCard: {
    flexBasis: "40%",
    flexGrow: 1,
  },
  list: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    overflow: "hidden",
  },
});
