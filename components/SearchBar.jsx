import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";

import { colors, fonts, fontSizes, spacing, radii, iconSizes, sizes } from "../constants/theme";

const SEARCH = require("../assets/discover/search.svg");
const SLIDERS = require("../assets/discover/sliders.svg");

// Search field with a filter button on the right.
export default function SearchBar({ value, onChangeText, onFilterPress }) {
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
      <View style={styles.divider} />
      <Pressable
        onPress={onFilterPress}
        accessibilityRole="button"
        accessibilityLabel="Filters"
        hitSlop={spacing.md}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Image source={SLIDERS} style={styles.icon} />
      </Pressable>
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
    marginHorizontal: spacing.sm,
    padding: 0,
    fontFamily: fonts.regular,
    fontSize: fontSizes.base,
    color: colors.text,
  },
  divider: {
    width: sizes.divider,
    height: iconSizes.lg,
    backgroundColor: colors.border,
    marginRight: spacing.md,
  },
  pressed: {
    opacity: 0.7,
  },
});
