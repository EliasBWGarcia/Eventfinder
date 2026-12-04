import { View, Text, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";

import { colors, fonts, fontSizes, spacing, sizes } from "../../constants/theme";

const CHEVRON = require("../../assets/myday/chevron.svg");
const CHEVRON_WIDTH = 12;
const CHEVRON_HEIGHT = 16;

// One row in a settings list, iOS style: label on the left, an optional value
// and a chevron on the right. `destructive` shows red text and no chevron (e.g. Log out).
export default function SettingsRow({
  label,
  value,
  onPress,
  showDivider = false,
  destructive = false,
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityValue={value ? { text: value } : undefined}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text style={[styles.label, destructive && styles.destructive]} numberOfLines={1}>
        {label}
      </Text>
      {value && <Text style={styles.value}>{value}</Text>}
      {!destructive && <Image source={CHEVRON} style={styles.chevron} />}
      {showDivider && <View style={styles.divider} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: sizes.listRow,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },
  pressed: {
    backgroundColor: colors.canvas,
  },
  label: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fontSizes.headline,
    color: colors.ink,
  },
  destructive: {
    color: colors.danger,
  },
  value: {
    marginLeft: spacing.sm,
    fontFamily: fonts.regular,
    fontSize: fontSizes.headline,
    color: colors.inkMuted,
  },
  chevron: {
    marginLeft: spacing.sm,
    width: CHEVRON_WIDTH,
    height: CHEVRON_HEIGHT,
  },
  // Inset divider, like iOS grouped lists.
  divider: {
    position: "absolute",
    left: spacing.lg,
    right: 0,
    bottom: 0,
    height: sizes.divider,
    backgroundColor: colors.rowDivider,
  },
});
