import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";

import { getCategory } from "../../constants/categories";
import { formatTime, formatDuration, minutesBetween } from "../../utils/dateUtils";
import { formatWalk } from "../../utils/eventUtils";
import { colors, fonts, fontSizes, spacing, radii, iconSizes, sizes } from "../../constants/theme";

// One stop in the day plan: time on the left, a card on the right, and the
// walk to the next stop underneath. A thin line links it to the next stop.
// `stop` is { id, note, event, walkToNext }, where `event` is
// { title, category, startDate, endDate, location: { name } } and
// `walkToNext` is { minutes, meters } (null on the last stop).
export default function PlanStop({ stop, highlighted = false }) {
  const { event, note, walkToNext } = stop;
  const category = getCategory(event.category);

  // e.g. "Coffee first · 45 min". Leaves out whatever the stop doesn't have.
  const details = [
    note ?? event.location?.name,
    event.endDate && formatDuration(minutesBetween(event.startDate, event.endDate)),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <View style={styles.container}>
      {walkToNext && <View style={styles.connector} />}

      <View style={styles.row}>
        <Text style={[styles.time, highlighted && styles.timeHighlighted]}>
          {formatTime(event.startDate)}
        </Text>

        <View style={styles.card}>
          <View style={[styles.iconBox, { backgroundColor: category.tint }]}>
            <Image source={category.listIcon} style={styles.icon} />
          </View>
          <View style={styles.text}>
            <Text style={styles.name} numberOfLines={1}>
              {event.title}
            </Text>
            {details !== "" && (
              <Text style={styles.details} numberOfLines={1}>
                {details}
              </Text>
            )}
          </View>
        </View>
      </View>

      {walkToNext && <Text style={styles.walk}>{formatWalk(walkToNext)}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: spacing.s,
  },
  // Vertical line under the time, from the middle of this card down toward the next one.
  connector: {
    position: "absolute",
    left: sizes.timeColumn / 2 - spacing.s,
    top: sizes.stopCard / 2,
    bottom: spacing.md,
    width: sizes.divider,
    backgroundColor: colors.border,
  },
  row: {
    flexDirection: "row",
  },
  time: {
    width: sizes.timeColumn,
    marginTop: spacing.md,
    fontFamily: fonts.semibold,
    fontSize: fontSizes.body,
    color: colors.ink,
  },
  timeHighlighted: {
    color: colors.primary,
  },
  card: {
    flex: 1,
    height: sizes.stopCard,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
  },
  iconBox: {
    width: sizes.categoryIcon,
    height: sizes.categoryIcon,
    borderRadius: radii.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: iconSizes.lg,
    height: iconSizes.lg,
  },
  text: {
    flex: 1,
    marginLeft: spacing.md,
  },
  name: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.callout,
    color: colors.ink,
  },
  details: {
    marginTop: spacing.s,
    fontFamily: fonts.regular,
    fontSize: fontSizes.body,
    color: colors.inkMuted,
  },
  walk: {
    marginTop: spacing.sm,
    marginLeft: sizes.timeColumn + spacing.md,
    fontFamily: fonts.regular,
    fontSize: fontSizes.base,
    color: colors.inkMuted,
  },
});
