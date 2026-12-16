import { View, Text, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";

import {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  iconSizes,
  sizes,
} from "../constants/theme";

// Ikonet for hver fane.
// Nøglerne skal passe til skærmnavnene i AppNavigator.jsx.
const TAB_ICONS = {
  Map: require("../../assets/tabs/tab-map.svg"),
  Saved: require("../../assets/tabs/tab-saved.svg"),
};

// Fanebjælken i bunden. Fanerne har samme form og størrelse,
// så kun farverne viser, hvilken der er aktiv.
export default function TabBar({ state, descriptors, navigation, insets }) {
  // Ekstra plads på telefoner med en hjem-indikator.
  const paddingBottom = insets.bottom > 0 ? spacing.xxl : spacing.md;

  return (
    <View style={[styles.bar, { paddingBottom }]}>
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const icon = TAB_ICONS[route.name];
          if (!icon) return null;

          const { options } = descriptors[route.key];
          const label = options.tabBarLabel ?? options.title ?? route.name;
          const focused = state.index === index;
          const color = focused ? colors.primary : colors.textMuted;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            // Hver fane er centreret i sin del af bjælken.
            <View key={route.key} style={styles.slot}>
              <Pressable
                onPress={onPress}
                accessibilityRole="tab"
                accessibilityState={{ selected: focused }}
                accessibilityLabel={label}
                style={[styles.tab, focused && styles.activeTab]}
              >
                <Image source={icon} tintColor={color} style={styles.icon} />
                <Text style={[styles.label, { color }]}>{label}</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.background,
    borderTopWidth: sizes.divider,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  row: {
    flexDirection: "row",
  },
  slot: {
    flex: 1,
    alignItems: "center",
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    width: sizes.tabWidth,
    height: sizes.touchTarget,
    borderRadius: radii.full,
  },
  activeTab: {
    backgroundColor: colors.highlight,
  },
  icon: {
    width: iconSizes.md,
    height: iconSizes.md,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.body,
  },
});
