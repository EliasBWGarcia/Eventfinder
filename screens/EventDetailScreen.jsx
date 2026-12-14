import { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Linking,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import EventImage from "../components/eventdetail/EventImage";
import { getEvent } from "../services/events";
import { getCategory } from "../constants/categories";
import { formatEventTime, toPlainText } from "../utils/formatEvent";
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  iconSizes,
  sizes,
} from "../constants/theme";

// How many lines of the description are shown before "Vis mere".
const DESCRIPTION_LINES = 6;

// Detail page for one event. Opened from the pop-up on the map with { eventId }.
export default function EventDetailScreen({ route }) {
  const { eventId } = route.params;
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // Whether the whole description is shown.
  const [expanded, setExpanded] = useState(false);
  // How many lines the whole description takes up. Null until it has been measured.
  const [lineCount, setLineCount] = useState(null);

  // Get the event from Firestore when the page opens.
  useEffect(() => {
    // Ignore the result if the page has closed.
    let active = true;

    async function loadEvent() {
      try {
        const result = await getEvent(eventId);
        if (active) setEvent(result);
      } catch (err) {
        console.warn("Could not get event:", err.message);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadEvent();
    return () => {
      active = false;
    };
  }, [eventId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (error || !event) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>
          {error
            ? "Kunne ikke hente eventet. Tjek din internetforbindelse."
            : "Eventet er ikke længere tilgængeligt."}
        </Text>
      </View>
    );
  }

  const category = getCategory(event.category);
  const description = toPlainText(event.description);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <EventImage imageUrl={event.imageUrl} category={category} />

        <View style={[styles.categoryPill, { backgroundColor: category.tint }]}>
          <Text style={styles.categoryText}>{category.label}</Text>
        </View>

        <Text style={styles.title} accessibilityRole="header">
          {event.title}
        </Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="time-outline"
            size={iconSizes.md}
            color={colors.primary}
          />
          <Text style={styles.infoText}>{formatEventTime(event.startsAt)}</Text>
        </View>

        {!!event.location?.name && (
          <View style={styles.infoRow}>
            <Ionicons
              name="location-outline"
              size={iconSizes.md}
              color={colors.primary}
            />
            <Text style={styles.infoText}>{event.location.name}</Text>
          </View>
        )}

        {/* K10: the bookmark button goes here. K12: the note field for saved events. */}

        {!!description && (
          <>
            {/* The first render shows all lines, so we can count them. After that it is cut to
                DESCRIPTION_LINES unless the user has pressed "Vis mere". */}
            <Text
              style={styles.description}
              numberOfLines={
                expanded || lineCount === null ? undefined : DESCRIPTION_LINES
              }
              onTextLayout={(e) => {
                if (lineCount === null)
                  setLineCount(e.nativeEvent.lines.length);
              }}
            >
              {description}
            </Text>

            {/* Only descriptions that are actually cut get the button. */}
            {lineCount > DESCRIPTION_LINES && (
              <Pressable
                onPress={() => setExpanded(!expanded)}
                accessibilityRole="button"
                hitSlop={spacing.sm}
                style={styles.moreButton}
              >
                <Text style={styles.moreText}>
                  {expanded ? "Vis mindre" : "Vis mere"}
                </Text>
              </Pressable>
            )}
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => Linking.openURL(event.url)}
          accessibilityRole="link"
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>
            {event.id.startsWith("bibliotek_")
              ? "Se arrangement på biblioteket"
              : "Se billetter på Billetto"}
          </Text>
          <Ionicons
            name="open-outline"
            size={iconSizes.sm}
            color={colors.surface}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
    paddingTop: spacing.sm,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  message: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.text,
    textAlign: "center",
  },
  categoryPill: {
    alignSelf: "flex-start",
    marginTop: spacing.lg,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radii.full,
  },
  categoryText: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.base,
    color: colors.text,
  },
  title: {
    marginTop: spacing.md,
    marginBottom: spacing.md,
    fontFamily: fonts.bold,
    fontSize: fontSizes.title1,
    color: colors.text,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.sm,
  },
  infoText: {
    flex: 1,
    marginLeft: spacing.sm,
    fontFamily: fonts.medium,
    fontSize: fontSizes.subhead,
    color: colors.text,
  },
  description: {
    marginTop: spacing.xl,
    fontFamily: fonts.regular,
    fontSize: fontSizes.bodyLg,
    lineHeight: fontSizes.bodyLg * 1.5,
    color: colors.inkMuted,
  },
  moreButton: {
    alignSelf: "flex-start",
    marginTop: spacing.sm,
  },
  moreText: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.bodyLg,
    color: colors.primary,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: sizes.divider,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  button: {
    height: sizes.button,
    borderRadius: radii.full,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  buttonText: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.callout,
    color: colors.surface,
  },
  pressed: {
    opacity: 0.8,
  },
});
