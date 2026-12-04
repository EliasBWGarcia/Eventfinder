import { View, Text, Pressable, StyleSheet } from "react-native";

import { getWeekDays, isSameDay, weekdayLabel } from "../../utils/dateUtils";
import { colors, fonts, fontSizes, spacing, radii, sizes } from "../../constants/theme";

// The current week (Monday to Sunday). Tapping a day selects it.
export default function WeekStrip({ selectedDate, onSelect }) {
  const days = getWeekDays(selectedDate);

  return (
    <View style={styles.row}>
      {days.map((day) => {
        const selected = isSameDay(day, selectedDate);
        return (
          <Pressable
            key={day.toISOString()}
            onPress={() => onSelect(day)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={day.toDateString()}
            style={styles.day}
          >
            <Text style={styles.weekday}>{weekdayLabel(day)}</Text>
            <View style={[styles.dateCircle, selected && styles.dateCircleSelected]}>
              <Text style={[styles.date, selected && styles.dateSelected]}>
                {day.getDate()}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  day: {
    width: sizes.dayWidth,
    height: sizes.dayHeight,
    alignItems: "center",
    paddingTop: spacing.sm,
  },
  weekday: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.md,
    color: colors.inkMuted,
  },
  dateCircle: {
    width: sizes.selectedDay,
    height: sizes.selectedDay,
    marginTop: spacing.s,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  dateCircleSelected: {
    backgroundColor: colors.primary,
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.lg,
    color: colors.ink,
  },
  dateSelected: {
    fontFamily: fonts.bold,
    color: colors.white,
  },
});
