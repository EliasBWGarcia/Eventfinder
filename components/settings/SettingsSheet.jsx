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
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  sizes,
} from "../../constants/theme";

// Bredde fra Figma-designet.
const SHEET_WIDTH_RATIO = 341 / 402;
const ANIMATION_MS = 250;
// Hvor langt eller hurtigt et swipe skal være for at lukke panelet.
const CLOSE_DISTANCE_RATIO = 0.3;
const CLOSE_VELOCITY = 0.5;

// Glider ind fra højre. Lukkes med Færdig, et tryk udenfor eller et swipe til højre.
export default function SettingsSheet({
  visible,
  onClose,
  user,
  onLogout,
  onOpenProfile,
}) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const sheetWidth = width * SHEET_WIDTH_RATIO;
  // 0 = skjult, 1 = åben.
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

  // Tjek tilladelsen igen, hver gang panelet åbnes.
  async function handleShow() {
    animateTo(1);
    const { status } = await Location.getForegroundPermissionsAsync();
    setLocationOn(status === Location.PermissionStatus.GRANTED);
  }

  const openPhoneSettings = () => Linking.openSettings();

  // Reagér kun på træk mod højre, så tryk stadig virker.
  const swipeToClose = PanResponder.create({
    onMoveShouldSetPanResponder: (_, { dx, dy }) =>
      dx > spacing.sm && Math.abs(dx) > Math.abs(dy),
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
      title: "GENERELT",
      rows: [
        { label: "Notifikationer", onPress: openPhoneSettings },
        {
          label: "Lokalitetstjenester",
          value: locationOn === null ? null : locationOn ? "Til" : "Fra",
          onPress: openPhoneSettings,
        },
        { label: "Sprog", value: "Dansk" },
      ],
    },
    {
      title: "HJÆLP",
      rows: [{ label: "Hjælpecenter" }, { label: "Privatliv" }],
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
          accessibilityLabel="Luk indstillinger"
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
            Indstillinger
          </Text>
          <Pressable
            onPress={close}
            accessibilityRole="button"
            hitSlop={spacing.md}
          >
            <Text style={styles.done}>Færdig</Text>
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

          {user && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>KONTO</Text>
              <View style={styles.list}>
                {user.email && (
                  <Text selectable style={styles.email}>
                    {user.email}
                  </Text>
                )}
                <SettingsRow
                  label="Profil"
                  onPress={onOpenProfile}
                  showDivider
                />
                <SettingsRow label="Log ud" destructive onPress={onLogout} />
              </View>
            </View>
          )}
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
  email: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    color: colors.inkMuted,
    fontFamily: fonts.regular,
    fontSize: fontSizes.bodyLg,
  },
  version: {
    textAlign: "center",
    fontFamily: fonts.regular,
    fontSize: fontSizes.base,
    color: colors.inkSoft,
  },
});
