import { colors } from "./theme";

// Event categories. `id` matches `event.category`.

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

// Used for unknown categories.
const FALLBACK_CATEGORY = {
  id: "other",
  label: "Event",
  listIcon: require("../assets/myday/stop-art.svg"),
  tint: colors.highlight,
};

export function getCategory(id) {
  return categories.find((category) => category.id === id) ?? FALLBACK_CATEGORY;
}
