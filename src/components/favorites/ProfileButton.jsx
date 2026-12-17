import { useCallback, useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import Avatar from "../profile/Avatar";
import { getProfile, getProfilePhotoUrl } from "../../services/profile";
import { sizes } from "../../constants/theme";

// Brugerens profilbillede øverst i Gemte. Et tryk åbner Konto.
export default function ProfileButton({ user, onPress }) {
  const [photoUrl, setPhotoUrl] = useState(null);

  // useFocusEffect kører også, når man kommer tilbage fra Konto,
  // så et nyt billede vises med det samme.
  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadPhoto() {
        try {
          const { photoFileName } = await getProfile(user.uid);
          if (!photoFileName) return;
          const url = await getProfilePhotoUrl(photoFileName);
          if (active) setPhotoUrl(url);
        } catch (err) {
          // Knappen virker stadig, den viser bare person-ikonet.
          console.warn("Could not get profile photo:", err.message);
        }
      }

      loadPhoto();
      return () => {
        active = false;
      };
    }, [user.uid]),
  );

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Konto"
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Avatar photoUrl={photoUrl} size={sizes.touchTarget} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
});
