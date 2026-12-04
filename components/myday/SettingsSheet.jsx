import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  Modal,
  Animated,
  PanResponder,
  Linking,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Location from "expo-location";

import SettingsRow from "./SettingsRow";
import appConfig from "../../app.json";
import { colors, fonts, fontSizes, spacing, radii, sizes } from "../../constants/theme";

// The sheet covers 341 of the 402pt-wide Figma frame.
const SHEET_WIDTH_RATIO = 341 / 402;
const ANIMATION_MS = 250;
// Swiping right further than this share of the sheet, or faster than this speed, closes it.
const CLOSE_DISTANCE_RATIO = 0.3;
const CLOSE_VELOCITY = 0.5;

// Settings panel that slides in from the right over a dimmed background.
// Close it with Done, by tapping the background, or by swiping it to the right.
// The parent controls `visible`; the sheet animates out before calling onClose.
export default function SettingsSheet({ visible, onClose }) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const sheetWidth = width * SHEET_WIDTH_RATIO;
  // 0 = hidden, 1 = fully open. Drives both the slide and the background fade.
  const [progress] = useState(() => new Animated.Value(0));
  const [locationOn, setLocationOn] = useState(null);

  function animateTo(value, onDone) {
    Animated.timing(progress, {
      toValue: value,
      duration: ANIMATION_MS,
      useNativeDriver: true,
    }).start(onDone);
  }

  function close() {
    animateTo(0, onClose);
  }

  // Check the permission each time the sheet opens, since the user may have
  // changed it in the phone's Settings app in the meantime.
  async function handleShow() {
    animateTo(1);
    const { status } = await Location.getForegroundPermissionsAsync();
    setLocationOn(status === Location.PermissionStatus.GRANTED);
  }

  // Location and notification permissions can only be changed in the phone's Settings app.
  const openPhoneSettings = () => Linking.openSettings();

  // Only take over horizontal drags to the right, so taps on rows still work.
  const swipeToClose = PanResponder.create({
    onMoveShouldSetPanResponder: (_, { dx, dy }) => dx > spacing.sm && Math.abs(dx) > Math.abs(dy),
    onPanResponderMove: (_, { dx }) => {
      progress.setValue(1 - Math.max(dx, 0) / sheetWidth);
    },
    onPanResponderRelease: (_, { dx, vx }) => {
      if (dx > sheetWidth * CLOSE_DISTANCE_RATIO || vx > CLOSE_VELOCITY) {
        close();
      } else {
        animateTo(1);
      }
    },
  });

  const sections = [
    {
      title: "PREFERENCES",
      rows: [
        { label: "Account" },
        { label: "Notifications", onPress: openPhoneSettings },
        {
          label: "Location services",
          value: locationOn === null ? null : locationOn ? "On" : "Off",
          onPress: openPhoneSettings,
        },
        { label: "Language", value: "English" },
      ],
    },
    {
      title: "SUPPORT",
      rows: [{ label: "Help center" }, { label: "Privacy" }],
    },
  ];

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [sheetWidth, 0],
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onShow={handleShow}
      onRequestClose={close}
    >
      <Animated.View style={[styles.backdrop, { opacity: progress }]}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel="Close settings"
        />
      </Animated.View>

      <Animated.View
        {...swipeToClose.panHandlers}
        style={[
          styles.sheet,
          {
            width: sheetWidth,
            paddingTop: insets.top,
            paddingBottom: insets.bottom + spacing.md,
            transform: [{ translateX }],
          },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.title} accessibilityRole="header">
            Settings
          </Text>
          <Pressable onPress={close} accessibilityRole="button" hitSlop={spacing.md}>
            <Text style={styles.done}>Done</Text>
          </Pressable>
        </View>

        <View style={styles.content}>
          {sections.map((section) => (
            <View key={section.title} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <View style={styles.list}>
                {section.rows.map((row, index) => (
                  <SettingsRow
                    key={row.label}
                    label={row.label}
                    value={row.value}
                    onPress={row.onPress}
                    showDivider={index < section.rows.length - 1}
                  />
                ))}
              </View>
            </View>
          ))}

          <View style={[styles.list, styles.section]}>
            <SettingsRow label="Log out" destructive />
          </View>
        </View>

        <Text style={styles.version}>
          {appConfig.expo.name} {appConfig.expo.version}
        </Text>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.overlay,
  },
  sheet: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.canvas,
    borderTopLeftRadius: radii.sheet,
    borderBottomLeftRadius: radii.sheet,
  },
  header: {
    height: sizes.button + spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.xl,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.title1,
    color: colors.ink,
  },
  done: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.headline,
    color: colors.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
  },
  section: {
    marginTop: spacing.md,
  },
  sectionTitle: {
    marginBottom: spacing.s,
    fontFamily: fonts.semibold,
    fontSize: fontSizes.base,
    color: colors.inkMuted,
  },
  list: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    overflow: "hidden",
  },
  version: {
    textAlign: "center",
    fontFamily: fonts.regular,
    fontSize: fontSizes.base,
    color: colors.inkSoft,
  },
});
