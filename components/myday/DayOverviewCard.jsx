import { View, Text, StyleSheet } from "react-native";

import { colors, fonts, fontSizes, spacing, radii } from "../../constants/theme";

// Summary of the selected day's plan, shown at the top of My day.
export default function DayOverviewCard({ eyebrow, title, summary, description }) {
  return (
    <View style={styles.card}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.summary}>{summary}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.sage,
    borderRadius: radii.xl,
    padding: spacing.lg,
  },
  eyebrow: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.sm,
    color: colors.inkMuted,
  },
  title: {
    marginTop: spacing.sm,
    fontFamily: fonts.bold,
    fontSize: fontSizes.title2,
    color: colors.ink,
  },
  summary: {
    marginTop: spacing.s,
    fontFamily: fonts.medium,
    fontSize: fontSizes.bodyLg,
    color: colors.ink,
  },
  description: {
    marginTop: spacing.s,
    fontFamily: fonts.regular,
    fontSize: fontSizes.body,
    color: colors.inkMuted,
  },
});
