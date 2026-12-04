import { View, Text, Pressable, StyleSheet, useWindowDimensions } from "react-native";
import { Image } from "expo-image";

import { colors, fonts, fontSizes, spacing, radii, iconSizes, sizes } from "../constants/theme";

// Icon for each tab, and where its center sits as a fraction of the screen width
// (measured on the 402pt-wide Figma frame).
const TABS = {
  Map: { icon: require("../assets/discover/tab-map.svg"), center: 77.5 / 402 },
  Saved: { icon: require("../assets/discover/tab-saved.svg"), center: 195.5 / 402 },
  "My Day": { icon: require("../assets/discover/tab-myday.svg"), center: 316.5 / 402 },
};

// Custom bottom tab bar for React Navigation, styled like the Figma design.
export default function TabBar({ state, descriptors, navigation, insets }) {
  const { width } = useWindowDimensions();
  // Phones with a home indicator need extra space at the bottom.
  const paddingBottom = insets.bottom > 0 ? spacing.xxl : spacing.md;

  return (
    <View style={[styles.bar, { paddingBottom }]}>
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const tab = TABS[route.name];
          if (!tab) return null;

          const { options } = descriptors[route.key];
          const label = options.tabBarLabel ?? options.title ?? route.name;
          const focused = state.index === index;

          // Same behavior as React Navigation's default tab bar.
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
            // Zero-width anchor at the tab's center; the tab centers on it.
            <View key={route.key} style={[styles.anchor, { left: width * tab.center }]}>
              <Pressable
                onPress={onPress}
                accessibilityRole="tab"
                accessibilityState={{ selected: focused }}
                accessibilityLabel={label}
                hitSlop={spacing.sm}
                style={focused ? styles.activeTab : styles.inactiveTab}
              >
                <Image
                  source={tab.icon}
                  tintColor={focused ? colors.primary : colors.textMuted}
                  style={[styles.icon, focused && styles.activeIcon]}
                />
                <Text style={focused ? styles.activeLabel : styles.inactiveLabel}>
                  {label}
                </Text>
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
    paddingTop: spacing.md,
  },
  row: {
    height: sizes.tabHeight,
  },
  anchor: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 0,
    alignItems: "center",
  },
  activeTab: {
    height: sizes.tabHeight,
    minWidth: sizes.activeTabMinWidth,
    borderRadius: radii.full,
    backgroundColor: colors.highlight,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
  },
  inactiveTab: {
    width: sizes.inactiveTabWidth,
    alignItems: "center",
  },
  icon: {
    width: iconSizes.md,
    height: iconSizes.md,
  },
  activeIcon: {
    marginRight: spacing.md,
  },
  activeLabel: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.base,
    color: colors.primary,
  },
  inactiveLabel: {
    marginTop: spacing.s,
    fontFamily: fonts.medium,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
  },
});
