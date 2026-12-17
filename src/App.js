import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import AppNavigator from "./navigation/AppNavigator";
import WelcomeScreen from "./screens/WelcomeScreen";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        {screen === "welcome" && (
          <WelcomeScreen
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            onNext={() => setScreen("app")}
          />
        )}

        {screen === "app" && (
          <NavigationContainer>
            <AppNavigator
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
            />
          </NavigationContainer>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
