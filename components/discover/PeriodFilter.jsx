import { useRef, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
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
  const buttonRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(0);

  function openMenu() {
    // The modal covers the screen, so position the menu below the button.
    buttonRef.current.measureInWindow((x, y, width, height) => {
      setMenuTop(y + height + spacing.sm);
      setMenuOpen(true);
    });
  }

  function select(period) {
    onSelectPeriod(period);
    setMenuOpen(false);
  }

  return (
    <View>
      <Pressable
        ref={buttonRef}
        accessibilityRole="button"
        accessibilityLabel={`Periode, ${selectedPeriod.label}`}
        accessibilityState={{ expanded: menuOpen }}
        onPress={openMenu}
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
          style={StyleSheet.absoluteFill}
          accessibilityLabel="Luk periodemenu"
          accessibilityRole="button"
          onPress={() => setMenuOpen(false)}
        />
        <ScrollView
          style={[styles.menu, { marginTop: menuTop }]}
          bounces={false}
        >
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
        </ScrollView>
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
  menu: {
    flexGrow: 0,
    width: 200,
    marginLeft: spacing.xl,
    marginBottom: spacing.xl,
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
