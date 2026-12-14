import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import FavoritesScreen from "../screens/FavoritesScreen";
import MapStack from "./MapStack";
import TabBar from "./TabBar";

const Tab = createBottomTabNavigator();

export default function AppNavigator({
  selectedCategories,
  setSelectedCategories,
}) {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Map" options={{ title: "Kort" }}>
        {() => (
          <MapStack
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Saved"
        options={{ title: "Gemte" }}
        component={FavoritesScreen}
      />
    </Tab.Navigator>
  );
}
