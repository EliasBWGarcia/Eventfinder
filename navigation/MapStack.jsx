import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DiscoverScreen from "../screens/DiscoverScreen";
import EventDetailScreen from "../screens/EventDetailScreen";
import { colors } from "../constants/theme";

const Stack = createNativeStackNavigator();

// The Map tab: the map first, and the detail page on top of it.
// The map stays open underneath, so going back shows the same area.
export default function MapStack({
  selectedCategories,
  setSelectedCategories,
}) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Discover" options={{ headerShown: false }}>
        {(props) => (
          <DiscoverScreen
            {...props}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="EventDetail"
        component={EventDetailScreen}
        options={{
          title: "",
          headerBackButtonDisplayMode: "minimal",
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
        }}
      />
    </Stack.Navigator>
  );
}
