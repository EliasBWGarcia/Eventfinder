import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";

import { getCategory } from "../../constants/categories";
import { formatEventTime } from "../../utils/formatEvent";
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  iconSizes,
  sizes,
} from "../../constants/theme";

// `place` er en favorit: { id, title, category, location: { name }, startsAt },
// hvor `category` er kildens kategori, fx Billettos.
export default function SavedPlaceRow({
  place,
  onPress,
  onDelete,
  showDivider = false,
}) {
  const category = getCategory(place.category);
  // Fx "Eat & drink · Torvehallerne".
  const info = [category.label, place.location?.name]
    .filter(Boolean)
    .join(" · ");

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        style={({ pressed }) => [styles.content, pressed && styles.pressed]}
      >
        <View style={[styles.iconBox, { backgroundColor: category.tint }]}>
          <Image source={category.listIcon} style={styles.icon} />
        </View>

        <View style={[styles.text, showDivider && styles.divider]}>
          <Text style={styles.name} numberOfLines={1}>
            {place.title}
          </Text>
          <Text style={styles.info} numberOfLines={1}>
            {info}
          </Text>
          <Text style={styles.info} numberOfLines={1}>
            {formatEventTime(place.startsAt)}
          </Text>
        </View>
      </Pressable>

      <Pressable
        onPress={onDelete}
        accessibilityRole="button"
        accessibilityLabel={`Fjern ${place.title} fra Gemte`}
        style={({ pressed }) => [
          styles.deleteButton,
          showDivider && styles.divider,
          pressed && styles.pressed,
        ]}
      >
        <Ionicons
          name="trash-outline"
          size={iconSizes.md}
          color={colors.danger}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  content: {
    flex: 1,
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
  text: {
    flex: 1,
    height: sizes.savedRow,
    justifyContent: "center",
  },
  deleteButton: {
    height: sizes.savedRow,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
  },
  divider: {
    borderTopWidth: sizes.divider,
    borderTopColor: colors.line,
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
});
