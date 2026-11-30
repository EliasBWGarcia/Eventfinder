import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import DiscoverScreen from "../screens/DiscoverScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import MyDayScreen from "../screens/MyDayScreen";
import TabBar from "../components/TabBar";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Map" component={DiscoverScreen} />
      <Tab.Screen name="Saved" component={FavoritesScreen} />
      <Tab.Screen
        name="My Day"
        component={MyDayScreen}
        options={{ tabBarLabel: "My day" }}
      />
    </Tab.Navigator>
  );
}
