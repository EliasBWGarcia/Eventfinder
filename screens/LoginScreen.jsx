import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { login } from "../services/authService.js"

// Farver fra Figma-designet
const WHITE_TEXT = "#FFFFF7";
const BLUE = "#245C85";
const PLACEHOLDER = "#657563";
const INPUT_BORDER = "#E6E8DE";

export default function LoginScreen({ onLogin, onBack }) {
  // Styrer om password vises eller skjules ("Show"-knappen)
  const [showPassword, setShowPassword] = useState(false);
  const [passwordText, setPasswordText] = useState("")
  const [emailText, setEmailText] = useState("")
  const insets = useSafeAreaInsets();

  async function handleLogin() {
    try {
      await login(emailText, passwordText)
      onLogin()
    } catch (err) {
      console.log("Login failed:", err.message)
    }
  }

  return (
    <View style={styles.background}>
      {/* Baggrundsbillede bag alt indhold */}
      <Image
        source={require("../assets/login-background.png")}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Mørkt lag oven på billedet, så teksten er lettere at læse */}
      <View style={styles.overlay}>
        {/* Tilbage-pil til welcome-skærmen */}
        <TouchableOpacity
          style={[styles.backButton, { top: insets.top + 8 }]}
          onPress={onBack}
        >
          <Ionicons name="chevron-back" size={26} color={WHITE_TEXT} />
        </TouchableOpacity>

        {/* Overskrift */}
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Your saved places. Your kind of day.</Text>

        {/* Email */}
        <Text style={styles.label}>Email address</Text>
        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          placeholderTextColor={PLACEHOLDER}
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={setEmailText}
          value={emailText}
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.input}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter your password"
            placeholderTextColor={PLACEHOLDER}
            secureTextEntry={!showPassword}
            onChangeText={setPasswordText}
            value={passwordText}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.showText}>{showPassword ? "Hide" : "Show"}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.forgotButton}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

        {/* Log ind-knap */}
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginText}>Log in</Text>
        </TouchableOpacity>

        {/* Opret konto */}
        <View style={styles.separator} />
        <Text style={styles.newText}>New around here?</Text>
        <TouchableOpacity>
          <Text style={styles.createText}>Create an account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  image: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(6, 26, 20, 0.6)",
    paddingHorizontal: 20,
    paddingTop: 160,
  },
  backButton: {
    position: "absolute",
    left: 12,
    padding: 8,
    opacity: 0.8,
  },
  title: {
    color: WHITE_TEXT,
    fontSize: 29,
    fontWeight: "600",
  },
  subtitle: {
    color: WHITE_TEXT,
    fontSize: 12,
    marginTop: 9,
    marginBottom: 46,
  },
  label: {
    color: WHITE_TEXT,
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 10,
  },
  input: {
    height: 54,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    borderRadius: 16,
    paddingHorizontal: 15,
    fontSize: 13,
    marginBottom: 23,
    flexDirection: "row",
    alignItems: "center",
  },
  passwordInput: {
    flex: 1,
    fontSize: 13,
  },
  showText: {
    color: BLUE,
    fontSize: 11,
    fontWeight: "600",
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginTop: -7,
  },
  forgotText: {
    color: WHITE_TEXT,
    fontSize: 11,
    fontWeight: "600",
  },
  loginButton: {
    height: 52,
    backgroundColor: BLUE,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 21,
  },
  loginText: {
    color: "white",
    fontSize: 13,
    fontWeight: "600",
  },
  separator: {
    height: 1,
    backgroundColor: "rgba(255, 255, 247, 0.35)",
    marginTop: 32,
    marginBottom: 20,
  },
  newText: {
    color: WHITE_TEXT,
    fontSize: 12,
    textAlign: "center",
    marginBottom: 8,
  },
  createText: {
    color: WHITE_TEXT,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
});
