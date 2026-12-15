import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DiscoverScreen from "../screens/DiscoverScreen";
import EventDetailScreen from "../screens/EventDetailScreen";
import { colors } from "../constants/theme";

const Stack = createNativeStackNavigator();

// Kort-fanen: kortet først og detaljesiden ovenpå.
// Kortet forbliver åbent nedenunder, så man ser det samme område, når man går tilbage.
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
