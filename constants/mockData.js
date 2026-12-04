// Example data, so the screens show the design until Firebase is connected.
// Only uses the categories from constants/categories.js.

// An ISO date string for today at the given time, so the plan always shows today's times.
function todayAt(hours, minutes = 0) {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

// Saved places, shown in "All saved" on FavoritesScreen.
export const favorites = [
  {
    id: "favorite-1",
    title: "Coffee Collective",
    category: "food_drink",
    location: { name: "Torvehallerne" },
    collectionName: "Coffee first",
  },
  {
    id: "favorite-2",
    title: "Ny Carlsberg Glyptotek",
    category: "culture",
    location: { name: "Dantes Plads" },
    collectionName: "Rainy days",
  },
  {
    id: "favorite-3",
    title: "Botanical Garden",
    category: "outdoors",
    location: { name: "Gothersgade" },
    collectionName: "Green escapes",
  },
];

// Lists of saved places, shown in "Your collections" on FavoritesScreen.
export const collections = [
  { id: "collection-1", name: "Coffee first", category: "food_drink", placeCount: 4 },
  { id: "collection-2", name: "Rainy days", category: "culture", placeCount: 6 },
  { id: "collection-3", name: "Green escapes", category: "outdoors", placeCount: 3 },
];

// Today's plan, shown on MyDayScreen. `walkToNext` is null on the last stop.
export const plan = {
  title: "A slow afternoon",
  description: "Coffee, a garden pause & a little design.",
  stops: [
    {
      id: "stop-1",
      note: "Coffee first",
      event: {
        id: "event-1",
        title: "Coffee Collective",
        category: "food_drink",
        startDate: todayAt(12),
        endDate: todayAt(12, 45),
        location: { name: "Torvehallerne" },
      },
      walkToNext: { minutes: 8, meters: 600 },
    },
    {
      id: "stop-2",
      note: "A garden pause",
      event: {
        id: "event-2",
        title: "The King's Garden",
        category: "outdoors",
        startDate: todayAt(13),
        endDate: todayAt(14),
        location: { name: "Rosenborg" },
      },
      walkToNext: { minutes: 12, meters: 1000 },
    },
    {
      id: "stop-3",
      note: "A little design",
      event: {
        id: "event-3",
        title: "Designmuseum Danmark",
        category: "culture",
        startDate: todayAt(14, 30),
        endDate: todayAt(16),
        location: { name: "Bredgade" },
      },
      walkToNext: null,
    },
  ],
};
