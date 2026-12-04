import { useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import WeekStrip from "../components/WeekStrip";
import DayPlan from "../components/DayPlan";
import EmptyState from "../components/EmptyState";
import LoadingIndicator from "../components/LoadingIndicator";
import SettingsSheet from "../components/SettingsSheet";
import usePlan from "../hooks/usePlan";
import { colors, fonts, fontSizes, spacing, sizes, letterSpacing } from "../constants/theme";

const SETTINGS_GEAR = require("../assets/myday/settings-gear.png");

// The user's plan for a day: pick a day, see the stops, and start the day.
export default function MyDayScreen() {
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [settingsVisible, setSettingsVisible] = useState(false);
  const { plan, loading, error } = usePlan(selectedDate);

  const planHeader = (
    <View style={styles.planHeader}>
      <Text style={styles.planTitle}>Your plan</Text>
      <Pressable accessibilityRole="button" hitSlop={spacing.md}>
        <Text style={styles.addPlace}>+ Add a place</Text>
      </Pressable>
    </View>
  );

  // Picks what to show below the week strip: loading, an error, the plan, or an empty day.
  function renderContent() {
    if (loading) return <LoadingIndicator />;
    if (error) {
      return (
        <EmptyState
          title="Couldn't load your plan"
          message="Check your connection and try again."
        />
      );
    }
    if (plan) return <DayPlan plan={plan} header={planHeader} />;
    return (
      <>
        {planHeader}
        <EmptyState
          title="Nothing planned yet"
          message="Add places from the map or your saved list to plan this day."
        />
      </>
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.md }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <View>
            <Text style={styles.title} accessibilityRole="header">
              My day
            </Text>
            <Text style={styles.subtitle}>A little plan. Room to wander.</Text>
          </View>
          <Pressable
            onPress={() => setSettingsVisible(true)}
            accessibilityRole="button"
            accessibilityLabel="Settings"
            style={({ pressed }) => [styles.settingsButton, pressed && styles.pressed]}
          >
            <Image source={SETTINGS_GEAR} style={styles.settingsGear} />
          </Pressable>
        </View>

        <View style={styles.weekStrip}>
          <WeekStrip selectedDate={selectedDate} onSelect={setSelectedDate} />
        </View>

        {renderContent()}
      </ScrollView>

      <SettingsSheet visible={settingsVisible} onClose={() => setSettingsVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.largeTitle,
    letterSpacing: letterSpacing.tight,
    color: colors.ink,
  },
  subtitle: {
    marginTop: spacing.xxs,
    fontFamily: fonts.regular,
    fontSize: fontSizes.bodyLg,
    color: colors.inkMuted,
  },
  settingsButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: "center",
    justifyContent: "center",
  },
  settingsGear: {
    width: sizes.settingsGear,
    height: sizes.settingsGear,
    // The gear is mirrored in the Figma design.
    transform: [{ scaleX: -1 }],
  },
  pressed: {
    opacity: 0.7,
  },
  weekStrip: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  planHeader: {
    marginTop: spacing.xxxl,
    marginBottom: spacing.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  planTitle: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.title3,
    color: colors.ink,
  },
  addPlace: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.primary,
  },
});
