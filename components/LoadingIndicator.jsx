import { View, ActivityIndicator, StyleSheet } from "react-native";

import { colors, spacing } from "../constants/theme";

// Spinner shown while a screen waits for its data.
export default function LoadingIndicator() {
  return (
    <View style={styles.container} accessibilityLabel="Loading">
      <ActivityIndicator color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xxxl,
    alignItems: "center",
  },
});
