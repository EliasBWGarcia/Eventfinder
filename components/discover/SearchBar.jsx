import { View, TextInput, StyleSheet } from "react-native";
import { Image } from "expo-image";

import { colors, fonts, fontSizes, spacing, radii, iconSizes, sizes } from "../../constants/theme";

const SEARCH = require("../../assets/discover/search.svg");

// Search field with a search icon on the left.
export default function SearchBar({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <Image source={SEARCH} style={styles.icon} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="What are you in the mood for?"
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: sizes.inputHeight,
    borderRadius: radii.md,
    borderWidth: sizes.divider,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
  },
  icon: {
    width: iconSizes.lg,
    height: iconSizes.lg,
  },
  input: {
    flex: 1,
    height: "100%",
    marginLeft: spacing.sm,
    padding: 0,
    fontFamily: fonts.regular,
    fontSize: fontSizes.base,
    color: colors.text,
  },
});
