import { colors } from "./theme";

// Hver kategori viser de navne, som Billetto og bibliotekerne bruger.
// tint er den lyse baggrund, og vivid er farven på den valgte knap på kortet.
export const categories = [
  {
    id: "food_drink",
    label: "Mad og drikke",
    listIcon: require("../../assets/categories/stop-coffee.svg"),
    tint: colors.tintCoffee,
    vivid: colors.vividCoffee,
    names: ["food_drink"],
  },
  {
    id: "music",
    label: "Musik",
    listIcon: require("../../assets/categories/stop-music.svg"),
    tint: colors.tintMusic,
    vivid: colors.vividMusic,
    vividText: colors.text, // hvid tekst kan ikke læses på gul
    names: ["music", "Musik"],
  },
  {
    id: "culture",
    label: "Kultur",
    listIcon: require("../../assets/categories/stop-art.svg"),
    tint: colors.tintCulture,
    vivid: colors.vividCulture,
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
    listIcon: require("../../assets/categories/stop-film.svg"),
    tint: colors.tintFilm,
    vivid: colors.vividFilm,
    names: ["film_media", "Film"],
  },
  {
    id: "outdoors",
    label: "Friluftsliv",
    listIcon: require("../../assets/categories/stop-leaf.svg"),
    tint: colors.tintOutdoors,
    vivid: colors.vividOutdoors,
    names: ["travel"],
  },
];

// Bruges til alle andre kategorier.
const FALLBACK_CATEGORY = {
  id: "other",
  label: "Andet",
  listIcon: require("../../assets/categories/stop-art.svg"),
  tint: colors.highlight,
};

// Vælger eller fravælger en kategori og returnerer den nye liste.
export function toggleCategory(selectedCategories, id) {
  return selectedCategories.includes(id)
    ? selectedCategories.filter((categoryId) => categoryId !== id)
    : [...selectedCategories, id];
}

// Tager en kategori fra kilden, fx "music", og returnerer appens kategori.
export function getCategory(name) {
  return (
    categories.find((category) => category.names.includes(name)) ??
    FALLBACK_CATEGORY
  );
}
