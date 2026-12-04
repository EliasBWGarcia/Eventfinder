// Reads the user's plan for a given day.
//
// Not connected yet: plans will be saved in Firestore, which needs login
// (Firebase Auth) first. Until then this returns null ("nothing planned"),
// so the My day screen shows its empty state. Only this file changes when Firestore is added.
//
// A plan looks like:
//   {
//     title: "A slow afternoon",
//     description: "Coffee, a garden pause & a little design.",
//     stops: [
//       {
//         id,
//         note: "Coffee first",                 // optional short note
//         event: { ...shared event format },    // see normalizeEvents.js
//         walkToNext: { minutes: 8, meters: 600 }, // null on the last stop
//       },
//     ],
//   }

// eslint-disable-next-line no-unused-vars -- `date` is used once Firestore is connected.
export async function getPlanForDate(date) {
  return null;
}
