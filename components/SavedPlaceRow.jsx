import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";

import { getCategory } from "../constants/categories";
import { colors, fonts, fontSizes, spacing, radii, iconSizes, sizes } from "../constants/theme";

// One saved place in the "All saved" list. `place` is an event in the shared
// format, plus an optional `collectionName` (see services/favoriteService.js).
export default function SavedPlaceRow({ place, showDivider = false, onPress }) {
  const category = getCategory(place.category);
  // e.g. "Eat & drink · Torvehallerne".
  const info = [category.label, place.location?.name].filter(Boolean).join(" · ");

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={[styles.iconBox, { backgroundColor: category.tint }]}>
        <Image source={category.listIcon} style={styles.icon} />
      </View>

      {/* The divider starts after the icon, like iOS lists. */}
      <View style={[styles.body, showDivider && styles.divider]}>
        <View style={styles.text}>
          <Text style={styles.name} numberOfLines={1}>
            {place.title}
          </Text>
          <Text style={styles.info} numberOfLines={1}>
            {info}
          </Text>
          {place.collectionName && <Text style={styles.collection}>{place.collectionName}</Text>}
        </View>
        <Ionicons name="bookmark" size={iconSizes.sm} color={colors.text} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: spacing.md,
  },
  pressed: {
    backgroundColor: colors.canvas,
  },
  iconBox: {
    width: sizes.categoryIcon,
    height: sizes.categoryIcon,
    borderRadius: radii.lg,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  icon: {
    width: iconSizes.lg,
    height: iconSizes.lg,
  },
  body: {
    flex: 1,
    height: sizes.savedRow,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: spacing.xl,
  },
  divider: {
    borderTopWidth: sizes.divider,
    borderTopColor: colors.line,
  },
  text: {
    flex: 1,
  },
  name: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.callout,
    color: colors.ink,
  },
  info: {
    marginVertical: spacing.xs,
    fontFamily: fonts.regular,
    fontSize: fontSizes.body,
    color: colors.inkMuted,
  },
  collection: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.base,
    color: colors.inkMuted,
  },
});
