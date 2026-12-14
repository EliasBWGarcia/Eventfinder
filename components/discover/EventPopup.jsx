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
  shadows,
} from "../../constants/theme";

// Pop-up at the bottom of the map when a marker is pressed.
// Shows title, time and place, and opens the detail page.
export default function EventPopup({ event, onOpen, onClose }) {
  const category = getCategory(event.category);

  return (
    <View style={styles.card}>
      <Pressable
        onPress={onOpen}
        accessibilityRole="button"
        accessibilityLabel={`Show details for ${event.title}`}
        style={({ pressed }) => [styles.content, pressed && styles.pressed]}
      >
        {event.imageUrl ? (
          <Image
            source={{ uri: event.imageUrl }}
            style={styles.thumbnail}
            contentFit="cover"
          />
        ) : (
          <View style={[styles.iconBox, { backgroundColor: category.tint }]}>
            <Image source={category.listIcon} style={styles.icon} />
          </View>
        )}

        <View style={styles.text}>
          <Text style={styles.title} numberOfLines={2}>
            {event.title}
          </Text>
          <Text style={styles.info} numberOfLines={1}>
            {formatEventTime(event.startsAt)}
          </Text>
          <Text style={styles.info} numberOfLines={1}>
            {event.location?.name}
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={iconSizes.md}
          color={colors.textMuted}
        />
      </Pressable>

      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Close"
        hitSlop={spacing.sm}
        style={styles.close}
      >
        <Ionicons name="close" size={iconSizes.sm} color={colors.textMuted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  // Sits at the bottom of the map, just above the map logo and "Legal" link.
  // Apple and Google require them to be visible.
  card: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    bottom: 40,
    borderRadius: radii.xl,
    backgroundColor: colors.background,
    boxShadow: shadows.floating,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    paddingRight: spacing.xl,
  },
  pressed: {
    opacity: 0.7,
  },
  iconBox: {
    width: sizes.categoryIcon,
    height: sizes.categoryIcon,
    borderRadius: radii.lg,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: radii.lg,
    marginRight: spacing.md,
  },
  icon: {
    width: iconSizes.lg,
    height: iconSizes.lg,
  },
  text: {
    flex: 1,
    marginRight: spacing.sm,
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.callout,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  info: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.body,
    color: colors.textMuted,
  },
  close: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
  },
});
