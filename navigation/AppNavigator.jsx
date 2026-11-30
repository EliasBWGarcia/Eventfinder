import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/HomeScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import MyDayScreen from "../screens/MyDayScreen";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Map" component={HomeScreen} />
      <Tab.Screen name="Saved" component={FavoritesScreen} />
      <Tab.Screen name="My Day" component={MyDayScreen} />
    </Tab.Navigator>
  );
}