import { useEffect, useState } from "react";
import {
  Alert,
  View,
  Text,
  Pressable,
  TextInput,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useAuth } from "../../hooks/useAuth";
import {
  addFavorite,
  removeFavorite,
  getFavorite,
  saveNote,
} from "../../services/favorites";
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  iconSizes,
  sizes,
} from "../../constants/theme";

// Brugerens del af detaljesiden: Gem event-knappen og noten.
// Den ligger for sig selv, så EventDetailScreen kun skal hente og vise eventet.
export default function FavoriteSection({ event }) {
  // Gæster kan se detaljesiden, så user er null, hvis man ikke er logget ind.
  // loading er true, indtil Firebase har svaret.
  const { user, loading } = useAuth();
  // Om eventet er gemt som favorit, og om der gemmes eller fjernes lige nu.
  const [saved, setSaved] = useState(false);
  const [savingFavorite, setSavingFavorite] = useState(false);
  // Den gemte note og teksten i inputfeltet. draft er null, når feltet er lukket.
  const [note, setNote] = useState("");
  const [draft, setDraft] = useState(null);
  const [savingNote, setSavingNote] = useState(false);

  // Tjek, om brugeren allerede har gemt eventet, så knappen viser det rigtige.
  // Er det gemt, hentes noten også, så den vises i boksen.
  useEffect(() => {
    if (!user) return;
    let active = true;

    async function loadFavorite() {
      try {
        const favorite = await getFavorite(user.uid, event.id);
        if (!active) return;
        setSaved(favorite !== null);
        setNote(favorite?.note ?? "");
      } catch (err) {
        console.warn("Could not check favorite:", err.message);
      }
    }

    loadFavorite();
    return () => {
      active = false;
      // Logger brugeren ud, må siden ikke blive ved med at vise "Gemt" og noten.
      setSaved(false);
      setNote("");
      setDraft(null);
    };
  }, [user, event.id]);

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

  return (
    <>
      <View style={styles.actions}>
        <Pressable
          onPress={handleToggleFavorite}
          disabled={loading || savingFavorite}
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
          <Text style={styles.actionText}>{saved ? "Gemt" : "Gem event"}</Text>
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
            style={({ pressed }) => [styles.noteBox, pressed && styles.pressed]}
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
            // Telefonen retter efter tastaturets sprog, som ikke altid er dansk.
            autoCorrect={false}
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
    </>
  );
}

const styles = StyleSheet.create({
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
  // Når eventet er gemt, får knappen en lysegrøn baggrund.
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
  pressed: {
    opacity: 0.8,
  },
});
