import {
  View,
  Text,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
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

// Icon and horizontal position of each tab, as a share of the screen width.
// The keys must match the screen names in AppNavigator.jsx.
const TABS = {
  Map: { icon: require("../assets/tabs/tab-map.svg"), center: 1 / 4 },
  Saved: { icon: require("../assets/tabs/tab-saved.svg"), center: 3 / 4 },
};

// Bottom tab bar from the Figma design.
export default function TabBar({ state, descriptors, navigation, insets }) {
  const { width } = useWindowDimensions();
  // Extra space on phones with a home indicator.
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
            // Centers the tab on its position.
            <View
              key={route.key}
              style={[styles.anchor, { left: width * tab.center }]}
            >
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
                <Text
                  style={focused ? styles.activeLabel : styles.inactiveLabel}
                >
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
