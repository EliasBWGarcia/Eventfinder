import { useEffect, useState } from "react";
import {
  Alert,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { auth } from "../services/firebase";
import {
  getProfile,
  saveProfile,
  uploadProfilePhoto,
  getProfilePhotoUrl,
} from "../services/profileService";
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  sizes,
} from "../constants/theme";

const BACK_CHEVRON = require("../../assets/profile/back-chevron.svg");
const CAMERA = require("../../assets/profile/camera.svg");
const PHOTO_SIZE = 92;
const CAMERA_BADGE_SIZE = 30;
// Kvadratisk beskæring og en mindre fil, så uploaden går hurtigt.
const PICKER_OPTIONS = { allowsEditing: true, aspect: [1, 1], quality: 0.5 };

// Konto-skærm. Brugeren kan gemme sit navn og et profilbillede.
export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  // Skærmen kan kun åbnes fra Indstillinger, hvor brugeren er logget ind.
  const user = auth.currentUser;
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [saving, setSaving] = useState(false);
  const [photoUrl, setPhotoUrl] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Udfyld det navn og billede, brugeren har gemt før.
  useEffect(() => {
    async function loadProfile() {
      try {
        const profile = await getProfile(user.uid);
        setFirstName(profile.firstName ?? "");
        setLastName(profile.lastName ?? "");
        if (profile.photoFileName) {
          setPhotoUrl(await getProfilePhotoUrl(profile.photoFileName));
        }
      } catch {
        Alert.alert("Kunne ikke hente din profil", "Prøv igen senere.");
      }
    }

    if (user) loadProfile();
  }, [user]);

  // Et tryk på billedet lader brugeren vælge mellem kameraet og albummet.
  function handlePhotoPress() {
    Alert.alert("Profilbillede", undefined, [
      { text: "Tag et billede", onPress: takePhoto },
      { text: "Vælg fra album", onPress: pickFromAlbum },
      { text: "Annuller", style: "cancel" },
    ]);
  }

  async function takePhoto() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Ingen adgang til kameraet",
        "Du kan give adgang i telefonens indstillinger.",
      );
      return;
    }

    try {
      const result = await ImagePicker.launchCameraAsync(PICKER_OPTIONS);
      if (!result.canceled) savePhoto(result.assets[0].uri);
    } catch {
      // Fx i iOS-simulatoren, som ikke har et kamera.
      Alert.alert("Kameraet kunne ikke åbnes");
    }
  }

  async function pickFromAlbum() {
    const result = await ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);
    if (!result.canceled) savePhoto(result.assets[0].uri);
  }

  async function savePhoto(imageUri) {
    setUploadingPhoto(true);
    try {
      await uploadProfilePhoto(user.uid, imageUri);
      // Vis billedet fra telefonen med det samme i stedet for at hente det ned igen.
      setPhotoUrl(imageUri);
    } catch {
      Alert.alert("Kunne ikke gemme billedet", "Prøv igen.");
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      await saveProfile(user.uid, {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      });
      navigation.goBack();
    } catch {
      Alert.alert("Kunne ikke gemme", "Prøv igen.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top + spacing.sm, paddingBottom: spacing.xl },
      ]}
    >
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation?.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Tilbage"
          hitSlop={spacing.md}
        >
          <Image source={BACK_CHEVRON} style={styles.backChevron} />
        </Pressable>
        <Text style={styles.title} accessibilityRole="header">
          Konto
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.photoArea}>
          <Pressable
            onPress={handlePhotoPress}
            disabled={uploadingPhoto || !user}
            accessibilityRole="button"
            accessibilityLabel="Skift profilbillede"
            style={styles.photo}
          >
            {photoUrl ? (
              // cachePolicy "none": filnavnet er det samme, når billedet skiftes,
              // så en gemt kopi kunne være det gamle billede.
              <Image
                source={photoUrl}
                style={styles.photoImage}
                cachePolicy="none"
              />
            ) : (
              <Ionicons name="person" size={44} color={colors.inkSoft} />
            )}
            <View style={styles.cameraBadge}>
              <Image source={CAMERA} style={styles.cameraIcon} />
            </View>
          </Pressable>
          <Text style={styles.photoText}>
            {uploadingPhoto
              ? "Gemmer billede…"
              : photoUrl
                ? "Skift profilbillede"
                : "Tilføj et profilbillede"}
          </Text>
        </View>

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
    backgroundColor: colors.canvas,
  },
  header: {
    height: sizes.touchTarget,
    flexDirection: "row",
    alignItems: "center",
  },
  backChevron: {
    width: 16,
    height: 20,
  },
  title: {
    marginLeft: spacing.md,
    fontFamily: fonts.bold,
    fontSize: 24,
    color: colors.ink,
  },
  content: {
    paddingTop: 19,
  },
  photoArea: {
    alignItems: "center",
  },
  photo: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: PHOTO_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.fill,
  },
  photoImage: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: PHOTO_SIZE / 2,
  },
  cameraBadge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: CAMERA_BADGE_SIZE,
    height: CAMERA_BADGE_SIZE,
    borderRadius: CAMERA_BADGE_SIZE / 2,
    borderWidth: 2,
    borderColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
  },
  cameraIcon: {
    width: 18,
    height: 18,
  },
  photoText: {
    marginTop: 7,
    fontFamily: fonts.medium,
    fontSize: fontSizes.bodyLg,
    color: colors.inkMuted,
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
