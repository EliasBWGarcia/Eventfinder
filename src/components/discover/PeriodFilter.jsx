import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  colors,
  fonts,
  fontSizes,
  iconSizes,
  radii,
  shadows,
  sizes,
  spacing,
} from "../../constants/theme";

export const defaultPeriod = { label: "7 dage", days: 7 };

const periods = [
  { label: "I dag", days: 1 },
  { label: "I morgen", days: 1, tomorrow: true },
  { label: "Denne weekend", days: 2, weekend: true },
  defaultPeriod,
  { label: "14 dage", days: 14 },
  { label: "30 dage", days: 30 },
];

export default function PeriodFilter({ selectedPeriod, onSelectPeriod }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function select(period) {
    onSelectPeriod(period);
    setMenuOpen(false);
  }

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Periode, ${selectedPeriod.label}`}
        accessibilityState={{ expanded: menuOpen }}
        onPress={() => setMenuOpen(true)}
        style={styles.button}
      >
        <Ionicons
          name="calendar-outline"
          size={iconSizes.sm}
          color={colors.surface}
        />
        <Text style={styles.label} numberOfLines={1} adjustsFontSizeToFit>
          {selectedPeriod.weekend ? "Weekend" : selectedPeriod.label}
        </Text>
        <Ionicons
          name="chevron-down"
          size={iconSizes.sm}
          color={colors.surface}
        />
      </Pressable>

      <Modal
        transparent
        visible={menuOpen}
        statusBarTranslucent
        onRequestClose={() => setMenuOpen(false)}
      >
        <Pressable
          style={styles.backdrop}
          // Ellers læser en skærmlæser hele menuen som én knap.
          accessible={false}
          onPress={() => setMenuOpen(false)}
        >
          <View style={styles.menu}>
            {periods.map((period) => {
              const selected = selectedPeriod.label === period.label;
              return (
                <Pressable
                  key={period.label}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => select(period)}
                  style={[styles.option, selected && styles.selected]}
                >
                  <Text style={styles.optionText}>{period.label}</Text>
                  {selected && (
                    <Ionicons
                      name="checkmark"
                      size={iconSizes.md}
                      color={colors.primary}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 132,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.s,
    height: sizes.searchHeight,
    paddingHorizontal: spacing.md,
    borderRadius: radii.full,
    backgroundColor: colors.primary,
  },
  label: {
    flex: 1,
    textAlign: "center",
    fontFamily: fonts.semibold,
    fontSize: fontSizes.body,
    color: colors.surface,
  },
  // Fylder hele skærmen, så et tryk uden for menuen lukker den.
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  menu: {
    width: 200,
    overflow: "hidden",
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    boxShadow: shadows.floating,
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.lg,
  },
  optionText: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.bodyLg,
    color: colors.text,
  },
  selected: {
    backgroundColor: colors.highlight,
  },
});
