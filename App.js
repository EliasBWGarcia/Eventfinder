import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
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
import LoginScreen from "./screens/LoginScreen";

export default function App() {
  // Which screen to show: "welcome", "login" or "app" (the map and tabs).
  const [screen, setScreen] = useState("welcome");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  // Wait for the font before showing anything.
  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      {screen === "welcome" && (
        <WelcomeScreen
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          onNext={() => setScreen("app")}
        />
      )}

      {screen === "login" && (
        <LoginScreen
          onLogin={() => setScreen("app")}
          onBack={() => setScreen("welcome")}
        />
      )}

      {screen === "app" && (
        <NavigationContainer>
          <AppNavigator
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            onLogout={() => setScreen("login")}
          />
        </NavigationContainer>
      )}
    </SafeAreaProvider>
  );
}
