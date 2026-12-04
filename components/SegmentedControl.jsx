import { View, Text, Pressable, StyleSheet } from "react-native";

import { colors, fonts, fontSizes, spacing, radii, sizes } from "../constants/theme";

// iOS-style segmented control. `options` is [{ id, label }].
export default function SegmentedControl({ options, selected, onSelect }) {
  return (
    <View style={styles.container} accessibilityRole="tablist">
      {options.map((option) => {
        const active = option.id === selected;
        return (
          <Pressable
            key={option.id}
            onPress={() => onSelect(option.id)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            style={[styles.segment, active && styles.segmentActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]} numberOfLines={1}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.fill,
    borderRadius: radii.s,
    padding: spacing.xxs,
  },
  segment: {
    flex: 1,
    height: sizes.segmentHeight,
    borderRadius: radii.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  segmentActive: {
    backgroundColor: colors.surface,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.ink,
  },
  labelActive: {
    fontFamily: fonts.semibold,
    color: colors.primary,
  },
});
