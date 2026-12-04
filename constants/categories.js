import { colors } from "./theme";

// The app's categories. `billetto` lists the Billetto categories
// (`event.categorization.category`) that are shown with each one.
const categories = [
  {
    id: "food_drink",
    label: "Eat & drink",
    listIcon: require("../assets/categories/stop-coffee.svg"),
    tint: colors.tintCoffee,
    billetto: ["food_drink"],
  },
  {
    id: "culture",
    label: "Culture",
    listIcon: require("../assets/categories/stop-art.svg"),
    tint: colors.tintCulture,
    billetto: ["music", "performing_arts", "film_media", "community"],
  },
  {
    id: "outdoors",
    label: "Outdoors",
    listIcon: require("../assets/categories/stop-leaf.svg"),
    tint: colors.tintOutdoors,
    billetto: ["travel"],
  },
];

// Used for all other Billetto categories.
const FALLBACK_CATEGORY = {
  id: "other",
  label: "Event",
  listIcon: require("../assets/categories/stop-art.svg"),
  tint: colors.highlight,
};

// Takes a Billetto category, e.g. "music", and returns the app category.
export function getCategory(billettoCategory) {
  return (
    categories.find((category) => category.billetto.includes(billettoCategory)) ??
    FALLBACK_CATEGORY
  );
}
