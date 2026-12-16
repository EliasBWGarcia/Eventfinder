import { useEffect, useState } from "react";
import {
  Alert,
  View,
  Text,
  Pressable,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Linking,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import EventImage from "../components/eventdetail/EventImage";
import { getEvent } from "../services/events";
import { auth } from "../services/firebase";
import {
  addFavorite,
  removeFavorite,
  getFavorite,
  saveNote,
} from "../services/favorites";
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

// Detaljeside for ét event. Åbnes fra pop op'en på kortet med { eventId }.
export default function EventDetailScreen({ route }) {
  const { eventId } = route.params;
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // Gæster kan se detaljesiden, så user er null, hvis man ikke er logget ind.
  const user = auth.currentUser;
  // Om eventet er gemt som favorit, og om der gemmes eller fjernes lige nu.
  const [saved, setSaved] = useState(false);
  const [savingFavorite, setSavingFavorite] = useState(false);
  // Den gemte note og teksten i inputfeltet. draft er null, når feltet er lukket.
  const [note, setNote] = useState("");
  const [draft, setDraft] = useState(null);
  const [savingNote, setSavingNote] = useState(false);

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
  // Er det gemt, hentes noten også, så den vises i boksen.
  useEffect(() => {
    if (!user) return;
    let active = true;

    getFavorite(user.uid, eventId)
      .then((favorite) => {
        if (!active) return;
        setSaved(favorite !== null);
        setNote(favorite?.note ?? "");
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
        // Noten slettes sammen med favoritten.
        setNote("");
        setDraft(null);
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

  // Gemmer noten på favoritten i Firestore og lukker inputfeltet.
  // En tom tekst sletter noten.
  async function handleSaveNote(newNote) {
    setSavingNote(true);
    try {
      await saveNote(user.uid, event.id, newNote);
      setNote(newNote);
      setDraft(null);
    } catch {
      Alert.alert("Kunne ikke gemme noten", "Prøv igen.");
    } finally {
      setSavingNote(false);
    }
  }

  function handleDeleteNote() {
    Alert.alert("Slet noten?", undefined, [
      { text: "Annuller", style: "cancel" },
      { text: "Slet", style: "destructive", onPress: () => handleSaveNote("") },
    ]);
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
      {/* "handled" gør, at et tryk på Gem virker, selvom tastaturet er åbent. */}
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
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

        <View style={styles.actions}>
          <Pressable
            onPress={handleToggleFavorite}
            disabled={savingFavorite}
            accessibilityRole="button"
            accessibilityState={{ selected: saved }}
            style={({ pressed }) => [
              styles.actionButton,
              saved && styles.favoriteButtonSaved,
              (pressed || savingFavorite) && styles.pressed,
            ]}
          >
            <Ionicons
              name={saved ? "bookmark" : "bookmark-outline"}
              size={iconSizes.md}
              color={colors.primary}
            />
            <Text style={styles.actionText}>
              {saved ? "Gemt" : "Gem event"}
            </Text>
          </Pressable>

          {saved && !note && draft === null && (
            <Pressable
              onPress={() => setDraft("")}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.actionButton,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name="create-outline"
                size={iconSizes.md}
                color={colors.primary}
              />
              <Text style={styles.actionText}>Ny note</Text>
            </Pressable>
          )}
        </View>

        {/* Et tryk på noten åbner inputfeltet med den gemte tekst. */}
        {!!note && draft === null && (
          <View style={styles.noteRow}>
            <Pressable
              onPress={() => setDraft(note)}
              accessibilityRole="button"
              accessibilityHint="Tryk for at redigere noten"
              style={({ pressed }) => [
                styles.noteBox,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.noteText}>{note}</Text>
            </Pressable>
            <Pressable
              onPress={handleDeleteNote}
              disabled={savingNote}
              accessibilityRole="button"
              accessibilityLabel="Slet note"
              style={({ pressed }) => [
                styles.noteButton,
                styles.deleteButton,
                (pressed || savingNote) && styles.pressed,
              ]}
            >
              <Ionicons
                name="trash-outline"
                size={iconSizes.md}
                color={colors.danger}
              />
            </Pressable>
          </View>
        )}

        {draft !== null && (
          <View style={styles.noteRow}>
            <TextInput
              style={[styles.noteBox, styles.noteText, styles.noteInput]}
              accessibilityLabel="Din note"
              placeholder="Skriv en note til dig selv"
              placeholderTextColor={colors.inkMuted}
              multiline
              autoFocus
              editable={!savingNote}
              value={draft}
              onChangeText={setDraft}
              // Luk feltet, hvis det forlades uden tekst.
              onBlur={() => {
                if (!draft.trim()) setDraft(null);
              }}
            />
            <Pressable
              onPress={() => handleSaveNote(draft.trim())}
              disabled={savingNote}
              accessibilityRole="button"
              accessibilityLabel="Gem note"
              style={({ pressed }) => [
                styles.noteButton,
                (pressed || savingNote) && styles.pressed,
              ]}
            >
              <Text style={styles.noteButtonText}>Gem</Text>
            </Pressable>
          </View>
        )}

        {!!description && <Text style={styles.description}>{description}</Text>}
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
  // Rækken med Gem event/Gemt og Ny note.
  actions: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s,
    height: sizes.touchTarget,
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
  actionText: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.subhead,
    color: colors.primary,
  },
  // Noten eller inputfeltet med en knap til højre, som får samme højde.
  noteRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  noteBox: {
    flex: 1,
    padding: 14,
    borderRadius: spacing.md,
    backgroundColor: colors.fill,
  },
  noteText: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.callout,
    color: colors.ink,
  },
  noteInput: {
    minHeight: 96,
    textAlignVertical: "top",
  },
  noteButton: {
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    borderRadius: spacing.md,
    backgroundColor: colors.primary,
  },
  deleteButton: {
    backgroundColor: colors.fill,
  },
  noteButtonText: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.subhead,
    color: colors.surface,
  },
  description: {
    marginTop: spacing.xl,
    fontFamily: fonts.regular,
    fontSize: fontSizes.bodyLg,
    lineHeight: fontSizes.bodyLg * 1.5,
    color: colors.inkMuted,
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
