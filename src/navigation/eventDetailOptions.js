import { colors } from "../constants/theme";

// Toppen på detaljesiden: kun en tilbage-pil. Bruges af både MapStack og SavedStack.
// Profilen bruger den samme top, men med en titel.
export const eventDetailOptions = {
  headerShown: true,
  title: "",
  headerBackButtonDisplayMode: "minimal",
  headerTintColor: colors.primary,
  headerStyle: { backgroundColor: colors.background },
  headerShadowVisible: false,
};
