import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";

import { colors } from "../../constants/theme";

export default function Avatar({ photoUrl, size }) {
  const circle = { width: size, height: size, borderRadius: size / 2 };

  if (!photoUrl) {
    return (
      <View style={[styles.empty, circle]}>
        <Ionicons name="person" size={size / 2} color={colors.inkSoft} />
      </View>
    );
  }

  // cachePolicy "none": filnavnet er det samme, når billedet skiftes,
  // så en gemt kopi kunne være det gamle billede.
  return <Image source={photoUrl} style={circle} cachePolicy="none" />;
}

const styles = StyleSheet.create({
  empty: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.fill,
  },
});
