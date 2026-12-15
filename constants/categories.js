import { colors } from "./theme";

// Hver kategori viser de navne, som Billetto og bibliotekerne bruger.
export const categories = [
  {
    id: "food_drink",
    label: "Mad og drikke",
    listIcon: require("../assets/categories/stop-coffee.svg"),
    tint: colors.tintCoffee,
    names: ["food_drink"],
  },
  {
    id: "music",
    label: "Musik",
    listIcon: require("../assets/categories/stop-music.svg"),
    tint: colors.tintMusic,
    names: ["music", "Musik"],
  },
  {
    id: "culture",
    label: "Kultur",
    listIcon: require("../assets/categories/stop-art.svg"),
    tint: colors.tintCulture,
    names: [
      "performing_arts",
      "community",
      "Litteratur og lyrik",
      "Forestillinger og fortællinger",
      "Værksteder og workshops",
      "Fællesskaber",
      "Skriveworkshops",
    ],
  },
  {
    id: "film",
    label: "Film",
    listIcon: require("../assets/categories/stop-film.svg"),
    tint: colors.tintFilm,
    names: ["film_media", "Film"],
  },
  {
    id: "outdoors",
    label: "Friluftsliv",
    listIcon: require("../assets/categories/stop-leaf.svg"),
    tint: colors.tintOutdoors,
    names: ["travel"],
  },
];

// Bruges til alle andre kategorier.
const FALLBACK_CATEGORY = {
  id: "other",
  label: "Andet",
  listIcon: require("../assets/categories/stop-art.svg"),
  tint: colors.highlight,
};

// Tager en kategori fra kilden, fx "music", og returnerer appens kategori.
export function getCategory(name) {
  return (
    categories.find((category) => category.names.includes(name)) ??
    FALLBACK_CATEGORY
  );
}
