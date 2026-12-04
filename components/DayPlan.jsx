import { View, Text, Pressable, StyleSheet } from "react-native";

import DayOverviewCard from "./DayOverviewCard";
import PlanStop from "./PlanStop";
import { summarizePlan } from "../utils/planUtils";
import { colors, fonts, fontSizes, spacing, radii, sizes } from "../constants/theme";

const OVERVIEW_EYEBROW = "YOUR COPENHAGEN, AT YOUR PACE";

// A day's plan: summary card, the stops in order, and the Start my day button.
// `plan` is { title, description, stops } (see services/planService.js).
export default function DayPlan({ plan, header, onStart }) {
  return (
    <View>
      <DayOverviewCard
        eyebrow={OVERVIEW_EYEBROW}
        title={plan.title}
        summary={summarizePlan(plan.stops)}
        description={plan.description}
      />

      {header}

      {plan.stops.map((stop, index) => (
        // The first stop is highlighted as the next thing on the plan.
        <PlanStop key={stop.id} stop={stop} highlighted={index === 0} />
      ))}

      <Text style={styles.ready}>Ready when you are.</Text>
      <Pressable
        onPress={onStart}
        accessibilityRole="button"
        style={({ pressed }) => [styles.startButton, pressed && styles.pressed]}
      >
        <Text style={styles.startText}>Start my day</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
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
