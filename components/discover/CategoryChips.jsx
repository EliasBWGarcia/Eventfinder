import { ScrollView, Pressable, Text, StyleSheet } from "react-native";

import { categories } from "../../constants/categories";
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  sizes,
} from "../../constants/theme";

// A row of category buttons. Pressing one selects or deselects it.
// No selected categories means that all events are shown.
export default function CategoryChips({
  selectedCategories,
  setSelectedCategories,
}) {
  const allSelected = selectedCategories.length === 0;

  function toggleCategory(id) {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(
        selectedCategories.filter((categoryId) => categoryId !== id),
      );
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {/* "Alle" clears the selection, so every event is shown, also those outside the five categories. */}
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: allSelected }}
        onPress={() => setSelectedCategories([])}
        style={({ pressed }) => [
          styles.chip,
          allSelected && styles.allSelectedChip,
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.label, allSelected && styles.allSelectedLabel]}>
          Alle
        </Text>
      </Pressable>

      {categories.map((category) => {
        const selected = selectedCategories.includes(category.id);
        return (
          <Pressable
            key={category.id}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: selected }}
            onPress={() => toggleCategory(category.id)}
            style={({ pressed }) => [
              styles.chip,
              selected && {
                backgroundColor: category.tint,
                borderColor: category.tint,
              },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>
              {category.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.sm,
  },
  // Not selected: quiet, white with a thin border and grey text.
  chip: {
    height: sizes.searchHeight,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    borderRadius: radii.full,
    borderWidth: sizes.divider,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  // Selected categories are filled with their own color (set in the code above).
  // "Alle" is filled with the primary color instead.
  allSelectedChip: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.textMuted,
  },
  selectedLabel: {
    fontFamily: fonts.semibold,
    color: colors.text,
  },
  allSelectedLabel: {
    fontFamily: fonts.semibold,
    color: colors.surface,
  },
  pressed: {
    opacity: 0.7,
  },
});
