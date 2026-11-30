import { View, Text, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";

import { categories } from "../constants/categories";
import { colors, fonts, fontSizes, spacing, radii, iconSizes, sizes } from "../constants/theme";

// Row of category chips. Only one category can be selected at a time.
export default function FilterBar({ selected, onSelect }) {
  return (
    <View style={styles.row}>
      {categories.map((category) => {
        const active = category.id === selected;
        return (
          <Pressable
            key={category.id}
            onPress={() => onSelect(category.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={({ pressed }) => [
              styles.chip,
              active ? styles.chipActive : styles.chipInactive,
              pressed && styles.pressed,
            ]}
          >
            {category.icon && (
              <Image
                source={category.icon}
                style={styles.icon}
                // The Figma icons are dark; tint them white on the blue active chip.
                tintColor={active ? colors.white : null}
              />
            )}
            <Text style={[styles.label, active && styles.labelActive]}>
              {category.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  chip: {
    // flexGrow spreads the chips across the full width on any screen size.
    flexGrow: 1,
    height: sizes.chipHeight,
    borderRadius: radii.full,
    borderWidth: sizes.divider,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipInactive: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    width: iconSizes.sm,
    height: iconSizes.sm,
    marginRight: spacing.s,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.md,
    color: colors.text,
  },
  labelActive: {
    color: colors.white,
  },
});
