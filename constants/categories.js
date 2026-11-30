// Event categories shown as filter chips on the Discover screen.
// `id` matches the `category` field on events (see mockEvents.js).

export const ALL_CATEGORIES = "all";

export const categories = [
  { id: ALL_CATEGORIES, label: "All" },
  {
    id: "food_drink",
    label: "Eat & drink",
    icon: require("../assets/discover/chip-coffee.svg"),
  },
  {
    id: "culture",
    label: "Culture",
    icon: require("../assets/discover/chip-art.svg"),
  },
  {
    id: "outdoors",
    label: "Outdoors",
    icon: require("../assets/discover/chip-leaf.svg"),
  },
];
