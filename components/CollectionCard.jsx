import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";

import { getCategory } from "../constants/categories";
import { formatPlaceCount } from "../utils/eventUtils";
import { colors, fonts, fontSizes, spacing, radii, iconSizes, sizes } from "../constants/theme";

// A saved collection (a list of places), tinted by its main category.
// `collection` is { id, name, category, placeCount }.
export default function CollectionCard({ collection, onPress, style }) {
  const category = getCategory(collection.category);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: category.tint },
        style,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.iconBox}>
        <Image source={category.listIcon} style={styles.icon} />
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {collection.name}
      </Text>
      <View style={styles.bottom}>
        <Text style={styles.count}>{formatPlaceCount(collection.placeCount)}</Text>
        <Ionicons name="chevron-forward" size={iconSizes.sm} color={colors.ink} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: sizes.collectionCard,
    borderRadius: radii.xl,
    padding: spacing.md,
  },
  pressed: {
    opacity: 0.8,
  },
  iconBox: {
    width: sizes.collectionIcon,
    height: sizes.collectionIcon,
    borderRadius: radii.m,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: iconSizes.md,
    height: iconSizes.md,
  },
  name: {
    marginTop: spacing.md,
    fontFamily: fonts.semibold,
    fontSize: fontSizes.headline,
    color: colors.ink,
  },
  bottom: {
    marginTop: spacing.s,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  count: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.base,
    color: colors.inkMuted,
  },
});
