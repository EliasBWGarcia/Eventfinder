import { colors } from "./theme";

// Event categories. `id` matches the `category` field on events.

export const categories = [
  {
    id: "food_drink",
    label: "Eat & drink",
    listIcon: require("../assets/myday/stop-coffee.svg"),
    tint: colors.tintCoffee,
  },
  {
    id: "culture",
    label: "Culture",
    listIcon: require("../assets/myday/stop-art.svg"),
    tint: colors.tintCulture,
  },
  {
    id: "outdoors",
    label: "Outdoors",
    listIcon: require("../assets/myday/stop-leaf.svg"),
    tint: colors.tintOutdoors,
  },
];

// Used for events whose category the app doesn't know (the backend can send others).
const FALLBACK_CATEGORY = {
  id: "other",
  label: "Event",
  listIcon: require("../assets/myday/stop-art.svg"),
  tint: colors.highlight,
};

export function getCategory(id) {
  return categories.find((category) => category.id === id) ?? FALLBACK_CATEGORY;
}
