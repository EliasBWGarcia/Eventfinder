import { View, Text, Pressable, StyleSheet } from "react-native";

import PlanStop from "./PlanStop";
import { formatTime } from "../../utils/dateUtils";
import { formatDistance } from "../../utils/formatUtils";
import { colors, fonts, fontSizes, spacing, radii, sizes } from "../../constants/theme";

// "3 stops  ·  12:00–16:00  ·  2.4 km on foot".
function summarizePlan(stops) {
  const first = stops[0].event;
  const last = stops[stops.length - 1].event;
  const meters = stops.reduce((sum, stop) => sum + (stop.walkToNext?.meters ?? 0), 0);

  const parts = [
    stops.length === 1 ? "1 stop" : `${stops.length} stops`,
    `${formatTime(first.startDate)}–${formatTime(last.endDate ?? last.startDate)}`,
  ];
  if (meters > 0) parts.push(`${formatDistance(meters)} on foot`);

  return parts.join("  ·  ");
}

// `plan` is { title, description, stops } (see PlanStop).
export default function DayPlan({ plan, header }) {
  return (
    <View>
      {/* Summary at the top of the plan. */}
      <View style={styles.overview}>
        <Text style={styles.eyebrow}>YOUR COPENHAGEN, AT YOUR PACE</Text>
        <Text style={styles.title}>{plan.title}</Text>
        <Text style={styles.summary}>{summarizePlan(plan.stops)}</Text>
        <Text style={styles.description}>{plan.description}</Text>
      </View>

      {header}

      {plan.stops.map((stop, index) => (
        // Highlight the next stop.
        <PlanStop key={stop.id} stop={stop} highlighted={index === 0} />
      ))}

      <Text style={styles.ready}>Ready when you are.</Text>
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.startButton, pressed && styles.pressed]}
      >
        <Text style={styles.startText}>Start my day</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  overview: {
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
  ready: {
    marginTop: spacing.xxxl,
    fontFamily: fonts.medium,
    fontSize: fontSizes.base,
    color: colors.inkSoft,
  },
  startButton: {
    marginTop: spacing.md,
    height: sizes.button,
    borderRadius: radii.lg,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  startText: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.headline,
    color: colors.white,
  },
  pressed: {
    opacity: 0.7,
  },
});
