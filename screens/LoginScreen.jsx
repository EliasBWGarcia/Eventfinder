import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  colors,
  fonts,
  fontSizes,
  radii,
  sizes,
  spacing,
} from "../constants/theme";
import { login, register, resetPassword } from "../services/authService";

const errors = {
  "auth/invalid-email": "Enter a valid email address.",
  "auth/invalid-credential": "Incorrect email or password.",
  "auth/wrong-password": "Incorrect email or password.",
  "auth/user-not-found": "Incorrect email or password.",
  "auth/email-already-in-use": "This email is already in use. Try logging in.",
  "auth/weak-password":
    "Choose a stronger password with at least 6 characters.",
  "auth/network-request-failed":
    "Check your internet connection and try again.",
  "auth/too-many-requests": "Too many attempts. Please try again later.",
};

export default function LoginScreen() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const registering = mode === "register";
  const resetting = mode === "reset";
  let buttonText = "Log in";
  if (registering) buttonText = "Create account";
  if (resetting) buttonText = "Send reset link";

  function changeMode(nextMode) {
    setMode(nextMode);
    setPassword("");
    setConfirmation("");
    setShowPassword(false);
    setError("");
    setMessage("");
  }

  function showResetConfirmation() {
    changeMode("login");
    setMessage(
      "If this email has a password account, check your inbox for a reset link.",
    );
  }

  async function submit() {
    if (busy) return;
    setError("");
    setMessage("");
    const address = email.trim();
    if (!address) return setError("Enter your email address.");
    if (!resetting && !password) return setError("Enter your password.");
    if (registering && password !== confirmation)
      return setError("Passwords do not match.");

    setBusy(true);
    try {
      if (resetting) {
        await resetPassword(address);
        showResetConfirmation();
      } else if (registering) {
        await register(address, password);
      } else {
        await login(address, password);
      }
    } catch (err) {
      if (resetting && err.code === "auth/user-not-found") {
        showResetConfirmation();
      } else {
        setError(errors[err.code] || "Something went wrong. Please try again.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <View>
      {mode === "login" && (
        <Text style={styles.intro}>
          Log in to save events and find them here later.
        </Text>
      )}
      {registering && <Text style={styles.heading}>Create an account</Text>}
      {resetting && (
        <>
          <Text style={styles.heading}>Reset password</Text>
          <Text style={styles.intro}>
            Enter your email address to receive a reset link.
          </Text>
        </>
      )}

      <Text style={styles.label}>Email address</Text>
      <TextInput
        style={[styles.field, styles.input]}
        accessibilityLabel="Email address"
        placeholder="you@example.com"
        placeholderTextColor={colors.inkSoft}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        editable={!busy}
        value={email}
        onChangeText={setEmail}
      />

      {!resetting && (
        <>
          <Text style={styles.label}>Password</Text>
          <View style={styles.field}>
            <TextInput
              style={[styles.input, styles.password]}
              accessibilityLabel="Password"
              placeholder="Enter your password"
              placeholderTextColor={colors.inkSoft}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete={registering ? "new-password" : "current-password"}
              editable={!busy}
              value={password}
              onChangeText={setPassword}
            />
            <Pressable
              accessibilityRole="button"
              onPress={() => setShowPassword(!showPassword)}
              style={styles.show}
            >
              <Text style={styles.link}>{showPassword ? "Hide" : "Show"}</Text>
            </Pressable>
          </View>
        </>
      )}

      {registering && (
        <>
          <Text style={styles.label}>Confirm password</Text>
          <TextInput
            style={[styles.field, styles.input]}
            accessibilityLabel="Confirm password"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoComplete="new-password"
            editable={!busy}
            value={confirmation}
            onChangeText={setConfirmation}
          />
        </>
      )}

      {mode === "login" && (
        <Pressable
          accessibilityRole="button"
          disabled={busy}
          onPress={() => changeMode("reset")}
          style={styles.forgot}
        >
          <Text style={styles.link}>Forgot password?</Text>
        </Pressable>
      )}
      {error !== "" && (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      )}
      {message !== "" && <Text style={styles.intro}>{message}</Text>}

      <Pressable
        accessibilityRole="button"
        disabled={busy}
        style={styles.button}
        onPress={submit}
      >
        {busy ? (
          <ActivityIndicator color={colors.surface} />
        ) : (
          <Text style={styles.buttonText}>{buttonText}</Text>
        )}
      </Pressable>

      <View style={styles.footer}>
        {mode === "login" && (
          <Text style={styles.intro}>Don’t have an account?</Text>
        )}
        <Pressable
          accessibilityRole="button"
          disabled={busy}
          style={styles.show}
          onPress={() => changeMode(mode === "login" ? "register" : "login")}
        >
          <Text style={styles.link}>
            {mode === "login" ? "Create an account" : "Back to login"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  intro: {
    marginTop: spacing.xs,
    fontFamily: fonts.regular,
    fontSize: fontSizes.bodyLg,
    color: colors.inkMuted,
  },
  heading: {
    marginTop: spacing.lg,
    fontFamily: fonts.semibold,
    fontSize: fontSizes.title3,
    color: colors.ink,
  },
  label: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    fontFamily: fonts.medium,
    fontSize: fontSizes.bodyLg,
    color: colors.ink,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.fill,
    borderRadius: radii.s,
  },
  input: {
    paddingHorizontal: spacing.md,
    minHeight: sizes.inputHeight,
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: fontSizes.subhead,
  },
  password: { flex: 1 },
  show: {
    minHeight: sizes.touchTarget,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  forgot: {
    alignSelf: "flex-end",
    justifyContent: "center",
    minHeight: sizes.touchTarget,
  },
  link: {
    fontFamily: fonts.semibold,
    color: colors.primary,
    fontSize: fontSizes.bodyLg,
  },
  error: {
    marginTop: spacing.sm,
    color: colors.danger,
    fontFamily: fonts.medium,
  },
  button: {
    marginTop: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radii.s,
    minHeight: sizes.button,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: colors.surface,
    fontSize: fontSizes.callout,
    fontFamily: fonts.semibold,
  },
  footer: { marginTop: spacing.xl, alignItems: "center" },
});
