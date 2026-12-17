import { createNativeStackNavigator } from "@react-navigation/native-stack";

import FavoritesScreen from "../screens/FavoritesScreen";
import ProfileScreen from "../screens/ProfileScreen";
import EventDetailScreen from "../screens/EventDetailScreen";
import { eventDetailOptions } from "./eventDetailOptions";

const Stack = createNativeStackNavigator();

export default function SavedStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Favorites" component={FavoritesScreen} />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ ...eventDetailOptions, title: "Konto" }}
      />
      <Stack.Screen
        name="EventDetail"
        component={EventDetailScreen}
        options={eventDetailOptions}
      />
    </Stack.Navigator>
  );
}
