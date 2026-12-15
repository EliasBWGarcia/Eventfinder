import { useEffect, useState } from "react";
import {
  Alert,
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
import { auth } from "../services/firebase";
import { addFavorite, removeFavorite, isFavorite } from "../services/favorites";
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

// Hvor mange linjer af beskrivelsen der vises før "Vis mere".
const DESCRIPTION_LINES = 6;

// Detaljeside for ét event. Åbnes fra pop op'en på kortet med { eventId }.
export default function EventDetailScreen({ route }) {
  const { eventId } = route.params;
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // Om hele beskrivelsen vises.
  const [expanded, setExpanded] = useState(false);
  // Hvor mange linjer hele beskrivelsen fylder. Null, indtil den er målt.
  const [lineCount, setLineCount] = useState(null);
  // Gæster kan se detaljesiden, så user er null, hvis man ikke er logget ind.
  const user = auth.currentUser;
  // Om eventet er gemt som favorit, og om der gemmes eller fjernes lige nu.
  const [saved, setSaved] = useState(false);
  const [savingFavorite, setSavingFavorite] = useState(false);

  // Hent eventet fra Firestore, når siden åbnes.
  useEffect(() => {
    // Ignorér resultatet, hvis siden er lukket.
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

  // Tjek, om brugeren allerede har gemt eventet, så knappen viser det rigtige.
  useEffect(() => {
    if (!user) return;
    let active = true;

    isFavorite(user.uid, eventId)
      .then((result) => {
        if (active) setSaved(result);
      })
      .catch((err) => console.warn("Could not check favorite:", err.message));

    return () => {
      active = false;
    };
  }, [user, eventId]);

  // Et tryk gemmer eventet, og et nyt tryk fjerner det igen.
  async function handleToggleFavorite() {
    if (!user) {
      Alert.alert(
        "Log ind for at gemme",
        "Du kan logge ind eller oprette en konto under Gemte.",
      );
      return;
    }

    setSavingFavorite(true);
    try {
      if (saved) {
        await removeFavorite(user.uid, event.id);
      } else {
        await addFavorite(user.uid, event);
      }
      setSaved(!saved);
    } catch {
      Alert.alert("Kunne ikke gemme", "Prøv igen.");
    } finally {
      setSavingFavorite(false);
    }
  }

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

        <Pressable
          onPress={handleToggleFavorite}
          disabled={savingFavorite}
          accessibilityRole="button"
          accessibilityState={{ selected: saved }}
          style={({ pressed }) => [
            styles.favoriteButton,
            saved && styles.favoriteButtonSaved,
            (pressed || savingFavorite) && styles.pressed,
          ]}
        >
          <Ionicons
            name={saved ? "bookmark" : "bookmark-outline"}
            size={iconSizes.md}
            color={colors.primary}
          />
          <Text style={styles.favoriteText}>
            {saved ? "Gemt" : "Gem event"}
          </Text>
        </Pressable>

        {/* K12: her kommer notefeltet til gemte events. */}

        {!!description && (
          <>
            {/* Første gang vises alle linjer, så vi kan tælle dem. Derefter skæres den ned til
                DESCRIPTION_LINES, medmindre brugeren har trykket på "Vis mere". */}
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

            {/* Kun beskrivelser, der faktisk er skåret ned, får knappen. */}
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
  favoriteButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s,
    height: sizes.touchTarget,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.full,
    borderWidth: sizes.divider,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  // Når eventet er gemt, får knappen samme lysegrønne baggrund som den aktive fane.
  favoriteButtonSaved: {
    borderColor: colors.highlight,
    backgroundColor: colors.highlight,
  },
  favoriteText: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.subhead,
    color: colors.primary,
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
