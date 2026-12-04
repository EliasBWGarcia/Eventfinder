import { View, Text, StyleSheet } from "react-native";

import { colors, fonts, fontSizes, spacing, radii } from "../constants/theme";

// Card shown when a list has nothing to show yet, or when loading failed.
export default function EmptyState({ title, message }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {message && <Text style={styles.message}>{message}</Text>}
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
  message: {
    marginTop: spacing.s,
    fontFamily: fonts.regular,
    fontSize: fontSizes.body,
    color: colors.inkMuted,
    textAlign: "center",
  },
});
