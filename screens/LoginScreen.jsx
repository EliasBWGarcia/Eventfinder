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
  "auth/invalid-email": "Indtast en gyldig e-mailadresse.",
  "auth/invalid-credential": "Forkert e-mailadresse eller adgangskode.",
  "auth/wrong-password": "Forkert e-mailadresse eller adgangskode.",
  "auth/user-not-found": "Forkert e-mailadresse eller adgangskode.",
  "auth/email-already-in-use":
    "E-mailadressen er allerede i brug. Prøv at logge ind.",
  "auth/weak-password": "Vælg en stærkere adgangskode med mindst 6 tegn.",
  "auth/network-request-failed": "Tjek din internetforbindelse, og prøv igen.",
  "auth/too-many-requests": "For mange forsøg. Prøv igen senere.",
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
  let buttonText = "Log ind";
  if (registering) buttonText = "Opret konto";
  if (resetting) buttonText = "Send link";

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
      "Hvis du har en konto med denne e-mailadresse og en adgangskode, får du et link til at nulstille adgangskoden.",
    );
  }

  async function submit() {
    if (busy) return;
    setError("");
    setMessage("");
    const address = email.trim();
    if (!address) return setError("Indtast din e-mailadresse.");
    if (!resetting && !password) return setError("Indtast din adgangskode.");
    if (registering && password !== confirmation)
      return setError("Adgangskoderne er ikke ens.");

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
        setError(errors[err.code] || "Der opstod en fejl. Prøv igen.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <View>
      {mode === "login" && (
        <Text style={styles.intro}>Log ind for at gemme events.</Text>
      )}
      {registering && <Text style={styles.heading}>Opret konto</Text>}
      {resetting && (
        <>
          <Text style={styles.heading}>Nulstil adgangskode</Text>
          <Text style={styles.intro}>
            Indtast din e-mailadresse for at få et link til at nulstille din
            adgangskode.
          </Text>
        </>
      )}

      <Text style={styles.label}>E-mailadresse</Text>
      <TextInput
        style={[styles.field, styles.input]}
        accessibilityLabel="E-mailadresse"
        placeholder="navn@example.com"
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
          <Text style={styles.label}>Adgangskode</Text>
          <View style={styles.field}>
            <TextInput
              style={[styles.input, styles.password]}
              accessibilityLabel="Adgangskode"
              placeholder="Indtast din adgangskode"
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
              <Text style={styles.link}>{showPassword ? "Skjul" : "Vis"}</Text>
            </Pressable>
          </View>
        </>
      )}

      {registering && (
        <>
          <Text style={styles.label}>Gentag adgangskode</Text>
          <TextInput
            style={[styles.field, styles.input]}
            accessibilityLabel="Gentag adgangskode"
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
          <Text style={styles.link}>Glemt adgangskode?</Text>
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
          <Text style={styles.intro}>Har du ingen konto?</Text>
        )}
        <Pressable
          accessibilityRole="button"
          disabled={busy}
          style={styles.show}
          onPress={() => changeMode(mode === "login" ? "register" : "login")}
        >
          <Text style={styles.link}>
            {mode === "login" ? "Opret konto" : "Tilbage til login"}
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
