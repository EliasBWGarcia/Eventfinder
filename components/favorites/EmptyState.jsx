import { View, Text, StyleSheet } from "react-native";

import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
} from "../../constants/theme";

export default function EmptyState({ title }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
    alignItems: "center",
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.callout,
    color: colors.ink,
    textAlign: "center",
  },
});
