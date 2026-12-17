import { useState } from "react";
import { Alert, View, Text, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";

import Avatar from "./Avatar";
import { uploadProfilePhoto } from "../../services/profile";
import { colors, fonts, fontSizes } from "../../constants/theme";

const CAMERA = require("../../../assets/profile/camera.svg");
const PHOTO_SIZE = 92;
const CAMERA_BADGE_SIZE = 30;
// Kvadratisk beskæring og en mindre fil, så uploaden går hurtigt.
const PICKER_OPTIONS = { allowsEditing: true, aspect: [1, 1], quality: 0.5 };

// Profilbilledet på Konto. Tager eller vælger et billede og uploader det.
export default function PhotoPicker({ user, photoUrl, onPhotoChange }) {
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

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
      onPhotoChange(imageUri);
    } catch {
      Alert.alert("Kunne ikke gemme billedet", "Prøv igen.");
    } finally {
      setUploadingPhoto(false);
    }
  }

  return (
    <View style={styles.photoArea}>
      <Pressable
        onPress={handlePhotoPress}
        disabled={uploadingPhoto || !user}
        accessibilityRole="button"
        accessibilityLabel="Skift profilbillede"
      >
        <Avatar photoUrl={photoUrl} size={PHOTO_SIZE} />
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
  );
}

const styles = StyleSheet.create({
  photoArea: {
    alignItems: "center",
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
});
