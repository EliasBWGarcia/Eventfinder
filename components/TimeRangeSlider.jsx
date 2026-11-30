import { useMemo, useRef, useState } from "react";
import { View, Text, PanResponder, StyleSheet } from "react-native";
import { Image } from "expo-image";

import { colors, fonts, fontSizes, spacing, radii, sizes } from "../constants/theme";

const THUMB = require("../assets/discover/time-thumb.svg");
const HOURS = 24;
const TICKS = [0, 6, 12, 18, 24];
const MIN_GAP = 1; // minimum hours between start and end
const TRACK_INSET = spacing.md; // the track starts this far in from each side
const TRACK_HEIGHT = spacing.xs;
const TICK_LABEL_WIDTH = spacing.xxl;

const pad = (hour) => String(hour).padStart(2, "0");
const formatHour = (hour) => `${pad(hour)}:00`;

// Two-thumb slider for choosing a time window during the day, in whole hours.
export default function TimeRangeSlider({ start, end, onChange }) {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);
  // The slider's x position on screen, so a finger position can be turned into an hour.
  const [pageX, setPageX] = useState(0);
  const trackWidth = Math.max(width - TRACK_INSET * 2, 0);
  const xFor = (hour) => TRACK_INSET + (trackWidth * hour) / HOURS;

  function handleLayout(event) {
    setWidth(event.nativeEvent.layout.width);
    containerRef.current?.measureInWindow((x) => setPageX(x));
  }

  // Rebuilt when the values change, so the handlers always see the latest start and end.
  const [startResponder, endResponder] = useMemo(() => {
    const hourAt = (fingerX) =>
      Math.round(((fingerX - pageX - TRACK_INSET) / trackWidth) * HOURS);

    const makeResponder = (which) =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderMove: (_, { moveX }) => {
          if (!trackWidth) return;
          const hour = hourAt(moveX);
          // Keep at least MIN_GAP hours between the thumbs so they can't cross.
          if (which === "start") {
            const next = Math.min(Math.max(hour, 0), end - MIN_GAP);
            if (next !== start) onChange({ start: next, end });
          } else {
            const next = Math.max(Math.min(hour, HOURS), start + MIN_GAP);
            if (next !== end) onChange({ start, end: next });
          }
        },
      });

    return [makeResponder("start"), makeResponder("end")];
  }, [start, end, trackWidth, pageX, onChange]);

  const thumbs = [
    { key: "start", hour: start, responder: startResponder, label: "Earliest event start" },
    { key: "end", hour: end, responder: endResponder, label: "Latest event end" },
  ];

  return (
    <View ref={containerRef} onLayout={handleLayout}>
      <View style={styles.header}>
        <Text style={styles.title}>Event time · Today</Text>
        <Text style={styles.value}>
          {formatHour(start)}–{formatHour(end)}
        </Text>
      </View>

      <View style={styles.trackArea}>
        <View style={[styles.track, { left: TRACK_INSET, width: trackWidth }]} />
        <View
          style={[
            styles.track,
            styles.trackSelected,
            { left: xFor(start), width: xFor(end) - xFor(start) },
          ]}
        />
        {thumbs.map(({ key, hour, responder, label }) => (
          <View
            key={key}
            {...responder.panHandlers}
            accessibilityRole="adjustable"
            accessibilityLabel={`${label}, ${formatHour(hour)}`}
            style={[styles.thumb, { left: xFor(hour) - sizes.touchTarget / 2 }]}
          >
            <Image source={THUMB} style={styles.thumbImage} />
          </View>
        ))}
      </View>

      <View style={styles.ticks}>
        {TICKS.map((hour) => (
          // Zero-width anchor at the tick position; the label centers on it.
          <View key={hour} style={[styles.tickAnchor, { left: xFor(hour) }]}>
            <Text style={[styles.tick, hour >= start && hour <= end && styles.tickActive]}>
              {pad(hour)}
            </Text>
          </View>
        ))}
      </View>

      <Text style={styles.caption}>
        {`Starts after ${formatHour(start)}  ·  Ends before ${formatHour(end)}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.md,
    color: colors.text,
  },
  value: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.base,
    color: colors.accent,
  },
  trackArea: {
    height: sizes.touchTarget,
    marginTop: spacing.xs,
    justifyContent: "center",
  },
  track: {
    position: "absolute",
    height: TRACK_HEIGHT,
    borderRadius: radii.sm,
    backgroundColor: colors.track,
  },
  trackSelected: {
    backgroundColor: colors.accent,
  },
  thumb: {
    position: "absolute",
    width: sizes.touchTarget,
    height: sizes.touchTarget,
  },
  thumbImage: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
  },
  ticks: {
    height: spacing.md,
    marginTop: -spacing.xxs,
  },
  tickAnchor: {
    position: "absolute",
    width: 0,
    alignItems: "center",
  },
  tick: {
    width: TICK_LABEL_WIDTH,
    textAlign: "center",
    fontFamily: fonts.medium,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
  },
  tickActive: {
    color: colors.accent,
  },
  caption: {
    marginTop: spacing.sm,
    fontFamily: fonts.regular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
});
