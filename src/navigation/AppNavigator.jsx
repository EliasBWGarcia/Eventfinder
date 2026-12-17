import { StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Image } from "expo-image";

import MapStack from "./MapStack";
import SavedStack from "./SavedStack";
import { colors, fonts, fontSizes, iconSizes } from "../constants/theme";

const MAP_ICON = require("../../assets/tabs/tab-map.svg");
const SAVED_ICON = require("../../assets/tabs/tab-saved.svg");

const Tab = createBottomTabNavigator();

// Navigatoren giver selv den aktive eller inaktive farve med som color.
function renderMapIcon({ color }) {
  return <Image source={MAP_ICON} tintColor={color} style={styles.icon} />;
}

function renderSavedIcon({ color }) {
  return <Image source={SAVED_ICON} tintColor={color} style={styles.icon} />;
}

export default function AppNavigator({
  selectedCategories,
  setSelectedCategories,
}) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: styles.bar,
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tab.Screen
        name="Map"
        options={{ title: "Kort", tabBarIcon: renderMapIcon }}
      >
        {() => (
          <MapStack
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Saved"
        options={{ title: "Gemte", tabBarIcon: renderSavedIcon }}
        component={SavedStack}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.background,
    borderTopColor: colors.border,
  },
  icon: {
    width: iconSizes.md,
    height: iconSizes.md,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.base,
  },
});
