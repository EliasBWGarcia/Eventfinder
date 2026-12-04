import { colors } from "./theme";

// Event categories. `id` matches the `category` field on events from the backend
// (see functions/src/utils/normalizeEvents.js).

export const ALL_CATEGORIES = "all";

export const categories = [
  { id: ALL_CATEGORIES, label: "All" },
  {
    id: "food_drink",
    label: "Eat & drink",
    icon: require("../assets/discover/chip-coffee.svg"),
    listIcon: require("../assets/myday/stop-coffee.svg"),
    tint: colors.tintCoffee,
  },
  {
    id: "culture",
    label: "Culture",
    icon: require("../assets/discover/chip-art.svg"),
    listIcon: require("../assets/myday/stop-art.svg"),
    tint: colors.tintCulture,
  },
  {
    id: "outdoors",
    label: "Outdoors",
    icon: require("../assets/discover/chip-leaf.svg"),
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
