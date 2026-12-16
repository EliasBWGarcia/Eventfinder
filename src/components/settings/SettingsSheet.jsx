import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  Modal,
  Animated,
  Linking,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Location from "expo-location";

import SettingsRow from "./SettingsRow";
import appConfig from "../../../app.json";
import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  sizes,
} from "../../constants/theme";

// Andel af skærmens bredde. Smal nok til, at kanten ikke skærer gennem klokken øverst.
const SHEET_WIDTH_RATIO = 0.7;
const ANIMATION_MS = 250;

// Glider ind fra højre. Lukkes med Færdig eller et tryk udenfor.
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

  // Panelet glider ud, før profilen åbnes, eller brugeren logges ud.
  const openProfile = () => animateTo(0, onOpenProfile);
  const logOut = () => animateTo(0, onLogout);

  // Tjek tilladelsen igen, hver gang panelet åbnes.
  async function handleShow() {
    animateTo(1);
    const { status } = await Location.getForegroundPermissionsAsync();
    setLocationOn(status === Location.PermissionStatus.GRANTED);
  }

  const openPhoneSettings = () => Linking.openSettings();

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
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>GENERELT</Text>
            <View style={styles.list}>
              <SettingsRow
                label="Notifikationer"
                onPress={openPhoneSettings}
                showDivider
              />
              <SettingsRow
                label="Lokalitetstjenester"
                value={locationOn === null ? null : locationOn ? "Til" : "Fra"}
                onPress={openPhoneSettings}
              />
            </View>
          </View>

          {user && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>KONTO</Text>
              <View style={styles.list}>
                <SettingsRow label="Profil" onPress={openProfile} showDivider />
                <SettingsRow label="Log ud" destructive onPress={logOut} />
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
    fontSize: fontSizes.title2,
    color: colors.ink,
  },
  done: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.subhead,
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
