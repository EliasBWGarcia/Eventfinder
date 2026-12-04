import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, fonts } from "../constants/theme";

const BACKGROUND = "#F7F8F4";
const TEXT = "#202B28";
const MUTED = "#52605A";
const GREY = "#E9ECE7";
const LINE = "#DADDD8";
const GREEN = "#E5EBCF";
const BEIGE = "#F2E5D7";
const PURPLE = "#EBE6F0";

const FILTERS = ["All", "Eat & drink", "Culture", "Outdoors"];

const COLLECTIONS = [
  { name: "Slow weekends", places: 2, icon: "water-outline", color: GREEN },
  { name: "Coffee first", places: 2, icon: "cafe-outline", color: BEIGE },
];

const PLACES = [
  {
    name: "Coffee Collective",
    info: "Coffee · Torvehallerne",
    collection: "Coffee first",
    icon: "cafe-outline",
    color: BEIGE,
  },
  {
    name: "Designmuseum Danmark",
    info: "Design & culture · Frederiksstaden",
    collection: "Slow weekends",
    icon: "library-outline",
    color: PURPLE,
  },
  {
    name: "Kongens Have",
    info: "Gardens · Indre By",
    collection: "Slow weekends",
    icon: "leaf-outline",
    color: GREEN,
  },
  {
    name: "Torvehallerne",
    info: "Food market · Nørreport",
    collection: "Coffee first",
    icon: "basket-outline",
    color: BEIGE,
  },
];

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 20 }]}
    >
      <View style={styles.titleRow}>
        <Text style={styles.title}>Saved</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>4 places</Text>
        </View>
      </View>
      <Text style={styles.subtitle}>Good finds, kept for later.</Text>

      <View style={styles.search}>
        <Ionicons name="search-outline" size={20} color={MUTED} />
        <Text style={styles.searchText}>Search your saved places</Text>
      </View>

      <View style={styles.filters}>
        {FILTERS.map((filter, index) => (
          <View
            key={filter}
            style={[styles.filter, index === 0 && styles.filterActive]}
          >
            <Text
              style={[styles.filterText, index === 0 && styles.filterTextActive]}
            >
              {filter}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Your collections</Text>
        <View style={styles.link}>
          <Ionicons name="add" size={16} color={colors.accent} />
          <Text style={styles.linkText}>New list</Text>
        </View>
      </View>

      <View style={styles.collections}>
        {COLLECTIONS.map((collection) => (
          <View
            key={collection.name}
            style={[styles.collection, { backgroundColor: collection.color }]}
          >
            <View style={styles.collectionIcon}>
              <Ionicons name={collection.icon} size={20} color={TEXT} />
            </View>
            <Text style={styles.collectionName}>{collection.name}</Text>
            <View style={styles.collectionBottom}>
              <Text style={styles.small}>{collection.places} places</Text>
              <Ionicons name="chevron-forward" size={17} color={TEXT} />
            </View>
          </View>
        ))}
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>All saved</Text>
        <View style={styles.link}>
          <Text style={styles.linkText}>Recently saved</Text>
          <Ionicons name="arrow-down" size={14} color={MUTED} />
        </View>
      </View>

      <View style={styles.list}>
        {PLACES.map((place, index) => (
          <View key={place.name} style={styles.place}>
            <View style={[styles.placeIcon, { backgroundColor: place.color }]}>
              <Ionicons name={place.icon} size={22} color={MUTED} />
            </View>
            <View style={[styles.placeBody, index > 0 && styles.placeLine]}>
              <View style={styles.placeText}>
                <Text style={styles.placeName}>{place.name}</Text>
                <Text style={styles.placeInfo}>{place.info}</Text>
                <Text style={styles.small}>{place.collection}</Text>
              </View>
              <Ionicons name="bookmark" size={17} color={colors.text} />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: 34,
    color: TEXT,
  },
  countBadge: {
    backgroundColor: GREY,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  countText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: MUTED,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: MUTED,
    marginTop: 4,
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    height: 40,
    backgroundColor: GREY,
    borderRadius: 11,
    paddingHorizontal: 14,
    marginTop: 18,
  },
  searchText: {
    fontFamily: fonts.regular,
    fontSize: 15,
    color: MUTED,
    marginLeft: 8,
  },
  filters: {
    flexDirection: "row",
    backgroundColor: GREY,
    borderRadius: 10,
    padding: 2,
    marginTop: 16,
  },
  filter: {
    flex: 1,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  filterActive: {
    backgroundColor: colors.white,
  },
  filterText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: TEXT,
  },
  filterTextActive: {
    fontFamily: fonts.semibold,
    color: colors.primary,
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: 20,
    color: TEXT,
  },
  link: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  linkText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.primary,
  },
  collections: {
    flexDirection: "row",
    gap: 12,
  },
  collection: {
    flex: 1,
    height: 124,
    borderRadius: 16,
    padding: 14,
  },
  collectionIcon: {
    width: 33,
    height: 33,
    borderRadius: 12,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  collectionName: {
    fontFamily: fonts.semibold,
    fontSize: 17,
    color: TEXT,
    marginTop: 14,
  },
  collectionBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  small: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: MUTED,
  },
  list: {
    backgroundColor: colors.white,
    borderRadius: 16,
  },
  place: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 12,
  },
  placeBody: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    height: 88,
    paddingRight: 20,
  },
  placeLine: {
    borderTopWidth: 1,
    borderTopColor: LINE,
  },
  placeIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  placeText: {
    flex: 1,
  },
  placeName: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: TEXT,
  },
  placeInfo: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: MUTED,
    marginVertical: 4,
  },
});
