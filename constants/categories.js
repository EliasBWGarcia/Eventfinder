import { colors } from "./theme";

// The app's categories. `billetto` lists the Billetto categories
// (`event.categorization.category`) that are shown with each one.
export const categories = [
  {
    id: "food_drink",
    label: "Mad og drikke",
    listIcon: require("../assets/categories/stop-coffee.svg"),
    tint: colors.tintCoffee,
    billetto: ["food_drink"],
  },
  {
    id: "music",
    label: "Musik",
    listIcon: require("../assets/categories/stop-music.svg"),
    tint: colors.tintMusic,
    billetto: ["music"],
  },
  {
    id: "culture",
    label: "Kultur",
    listIcon: require("../assets/categories/stop-art.svg"),
    tint: colors.tintCulture,
    billetto: ["performing_arts", "community"],
  },
  {
    id: "film",
    label: "Film",
    listIcon: require("../assets/categories/stop-film.svg"),
    tint: colors.tintFilm,
    billetto: ["film_media"],
  },
  {
    id: "outdoors",
    label: "Friluftsliv",
    listIcon: require("../assets/categories/stop-leaf.svg"),
    tint: colors.tintOutdoors,
    billetto: ["travel"],
  },
];

// Used for all other Billetto categories.
const FALLBACK_CATEGORY = {
  id: "other",
  label: "Andet",
  listIcon: require("../assets/categories/stop-art.svg"),
  tint: colors.highlight,
};

// Takes a Billetto category, e.g. "music", and returns the app category.
export function getCategory(billettoCategory) {
  return (
    categories.find((category) =>
      category.billetto.includes(billettoCategory),
    ) ?? FALLBACK_CATEGORY
  );
}
