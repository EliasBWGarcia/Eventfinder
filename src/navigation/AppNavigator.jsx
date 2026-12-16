import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import MapStack from "./MapStack";
import SavedStack from "./SavedStack";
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
        component={SavedStack}
      />
    </Tab.Navigator>
  );
}
