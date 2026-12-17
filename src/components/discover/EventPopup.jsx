import { useState } from "react";
import {
  Animated,
  PanResponder,
  View,
  Text,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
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

const SLIDE_MS = 180;

export default function EventPopup({ events, onOpen, onClose }) {
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const [dragX] = useState(() => new Animated.Value(0));

  const current = Math.min(index, events.length - 1);
  const event = events[current];
  const category = getCategory(event.category);

  function slideTo(toValue, onDone) {
    Animated.timing(dragX, {
      toValue,
      duration: SLIDE_MS,
      useNativeDriver: true,
    }).start(onDone);
  }

  function changeEvent(step) {
    slideTo(-step * width, ({ finished }) => {
      if (!finished) return;
      setIndex(current + step);
      dragX.setValue(step * width);
      slideTo(0);
    });
  }

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, { dx, dy }) =>
      events.length > 1 &&
      Math.abs(dx) > spacing.sm &&
      Math.abs(dx) > Math.abs(dy),
    onPanResponderMove: (_, { dx }) => dragX.setValue(dx),
    onPanResponderRelease: (_, { dx }) => {
      const step = dx < 0 ? 1 : -1;
      const draggedFar = Math.abs(dx) > width / 4;
      if (draggedFar && events[current + step]) changeEvent(step);
      else slideTo(0);
    },
    onPanResponderTerminate: () => slideTo(0),
  });

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[styles.card, { transform: [{ translateX: dragX }] }]}
    >
      <Pressable
        onPress={() => onOpen(event)}
        accessibilityRole="button"
        accessibilityLabel={`Vis detaljer om ${event.title}`}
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
          <Text style={[styles.info, styles.place]} numberOfLines={1}>
            {event.location?.name}
          </Text>
          <Text style={styles.info} numberOfLines={1}>
            {formatEventTime(event.startsAt)}
          </Text>
          {events.length > 1 && (
            <Text style={styles.position}>
              {current + 1} af {events.length}
            </Text>
          )}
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
        accessibilityLabel="Luk"
        hitSlop={spacing.sm}
        style={styles.close}
      >
        <Ionicons name="close" size={iconSizes.sm} color={colors.textMuted} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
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
  place: {
    fontFamily: fonts.semibold,
  },
  position: {
    marginTop: spacing.xs,
    fontFamily: fonts.semibold,
    fontSize: fontSizes.base,
    color: colors.primary,
  },
  close: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
  },
});
