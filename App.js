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
        <WelcomeScreen onNext={() => setScreen("login")} />
      )}

      {screen === "login" && (
        <LoginScreen
          onLogin={() => setScreen("app")}
          onBack={() => setScreen("welcome")}
        />
      )}

      {screen === "app" && (
        <NavigationContainer>
          <AppNavigator onLogout={() => setScreen("login")} />
        </NavigationContainer>
      )}
    </SafeAreaProvider>
  );
}
