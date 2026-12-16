import { useEffect, useState } from "react";
import {
  Alert,
  Linking,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import * as Location from "expo-location";

import PhotoPicker from "../components/profile/PhotoPicker";
import SettingsRow from "../components/profile/SettingsRow";
import { useAuth } from "../hooks/useAuth";
import { logout } from "../services/auth";
import {
  getProfile,
  saveProfile,
  getProfilePhotoUrl,
} from "../services/profile";
import { formatBirthday, isValidBirthday } from "../utils/birthday";
import { colors, fonts, fontSizes, spacing, radii } from "../constants/theme";

// Konto: brugerens billede, navn, fødselsdag og indstillinger. Åbnes fra profilbilledet i Gemte.
export default function ProfileScreen({ navigation }) {
  // Skærmen kan kun åbnes, når brugeren er logget ind.
  // user er null et kort øjeblik, indtil Firebase har svaret.
  const { user } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [birthday, setBirthday] = useState("");
  // null, indtil vi har spurgt telefonen.
  const [locationOn, setLocationOn] = useState(null);
  const [saving, setSaving] = useState(false);
  const [photoUrl, setPhotoUrl] = useState(null);

  // Udfyld det, brugeren har gemt før.
  useEffect(() => {
    async function loadProfile() {
      try {
        const profile = await getProfile(user.uid);
        setFirstName(profile.firstName ?? "");
        setLastName(profile.lastName ?? "");
        setBirthday(profile.birthday ?? "");
        if (profile.photoFileName) {
          setPhotoUrl(await getProfilePhotoUrl(profile.photoFileName));
        }
      } catch {
        Alert.alert("Kunne ikke hente din profil", "Prøv igen senere.");
      }
    }

    if (user) loadProfile();
  }, [user]);

  // Vis, om appen må bruge telefonens placering.
  useEffect(() => {
    Location.getForegroundPermissionsAsync()
      .then(({ granted }) => setLocationOn(granted))
      .catch((err) => console.warn("Could not check location:", err.message));
  }, []);

  const openPhoneSettings = () => Linking.openSettings();

  async function handleLogout() {
    try {
      await logout();
      navigation.goBack();
    } catch {
      Alert.alert("Kunne ikke logge ud", "Prøv igen.");
    }
  }

  async function handleSave() {
    // Fødselsdagen er valgfri, men skal være en rigtig dato, hvis den er udfyldt.
    if (birthday && !isValidBirthday(birthday)) {
      Alert.alert("Ugyldig fødselsdag", "Skriv den som dag, måned og år.");
      return;
    }

    setSaving(true);
    try {
      await saveProfile(user.uid, {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        birthday,
      });
      navigation.goBack();
    } catch {
      Alert.alert("Kunne ikke gemme", "Prøv igen.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
      >
        <PhotoPicker
          user={user}
          photoUrl={photoUrl}
          onPhotoChange={setPhotoUrl}
        />

        <Text style={styles.label}>Fornavn</Text>
        <TextInput
          style={styles.input}
          accessibilityLabel="Fornavn"
          placeholder="Dit fornavn"
          placeholderTextColor={colors.inkMuted}
          autoComplete="given-name"
          editable={!saving}
          value={firstName}
          onChangeText={setFirstName}
        />

        <Text style={[styles.label, styles.secondLabel]}>Efternavn</Text>
        <TextInput
          style={styles.input}
          accessibilityLabel="Efternavn"
          placeholder="Dit efternavn"
          placeholderTextColor={colors.inkMuted}
          autoComplete="family-name"
          editable={!saving}
          value={lastName}
          onChangeText={setLastName}
        />

        <Text style={[styles.label, styles.secondLabel]}>Fødselsdag</Text>
        <TextInput
          style={styles.input}
          accessibilityLabel="Fødselsdag"
          placeholder="DD.MM.ÅÅÅÅ"
          placeholderTextColor={colors.inkMuted}
          keyboardType="number-pad"
          editable={!saving}
          value={birthday}
          onChangeText={(text) => setBirthday(formatBirthday(text))}
        />

        {/* Telefonen styrer tilladelserne, så de to første åbner dens indstillinger. */}
        <View style={styles.list}>
          <SettingsRow
            label="Notifikationer"
            onPress={openPhoneSettings}
            showDivider
          />
          <SettingsRow
            label="Lokalitetstjenester"
            value={locationOn === null ? null : locationOn ? "Til" : "Fra"}
            onPress={openPhoneSettings}
            showDivider
          />
          <SettingsRow label="Log ud" destructive onPress={handleLogout} />
        </View>
      </ScrollView>

      <Pressable
        onPress={handleSave}
        disabled={saving || !user}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          (pressed || saving) && styles.pressed,
        ]}
      >
        <Text style={styles.buttonText}>
          {saving ? "Gemmer…" : "Gem ændringer"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    backgroundColor: colors.canvas,
  },
  content: {
    paddingTop: 19,
    paddingBottom: spacing.xl,
  },
  list: {
    marginTop: spacing.xxl,
    borderRadius: radii.lg,
    overflow: "hidden",
    backgroundColor: colors.surface,
  },
  label: {
    marginTop: spacing.xxxl,
    marginBottom: spacing.s,
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.inkMuted,
  },
  secondLabel: {
    marginTop: 14,
  },
  input: {
    height: 52,
    paddingHorizontal: 14,
    borderRadius: spacing.md,
    backgroundColor: colors.fill,
    fontFamily: fonts.regular,
    fontSize: fontSizes.callout,
    color: colors.ink,
  },
  button: {
    height: 50,
    borderRadius: radii.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.subhead,
    color: colors.surface,
  },
});
