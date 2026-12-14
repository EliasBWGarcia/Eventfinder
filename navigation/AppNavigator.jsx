import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import DiscoverScreen from "../screens/DiscoverScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import TabBar from "./TabBar";

const Tab = createBottomTabNavigator();

export default function AppNavigator({ onLogout, selectedCategories }) {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Map">
        {() => <DiscoverScreen selectedCategories={selectedCategories} />}
      </Tab.Screen>
      <Tab.Screen name="Saved">
        {() => <FavoritesScreen onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
