// Cloud Functions for EventFinder. Kører på Firebase, ikke i appen.
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { onSchedule } from "firebase-functions/scheduler";
import { defineSecret } from "firebase-functions/params";

import { fetchAllEvents, isRelevant, logCategories } from "./billetto.js";
import { toEvent } from "./toEvent.js";

initializeApp();
const db = getFirestore();

// Billetto's key. Saved as a Firebase secret, so it is never in the code.
const billettoKeypair = defineSecret("BILLETTO_API_KEYPAIR");

// K2: Every day at 06:00 Danish time, get events from Billetto and save them in Firestore.
export const syncEvents = onSchedule(
  {
    schedule: "0 6 * * *", // minute 0, hour 6, every day
    timeZone: "Europe/Copenhagen",
    secrets: [billettoKeypair],
  },
  async () => {
    // 1. Get all events and keep the ones in Copenhagen in the next 30 days.
    const allEvents = await fetchAllEvents(billettoKeypair.value());
    const relevantEvents = allEvents.filter(isRelevant);
    logCategories(relevantEvents);

    // 2. Save each event under events/{billettoId}.
    // set() overwrites an event that is already there, so there are no duplicates.
    for (const billettoEvent of relevantEvents) {
      const event = toEvent(billettoEvent);
      await db.collection("events").doc(event.id).set(event);
    }

    // 3. Delete events that started before today.
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const oldEvents = await db
      .collection("events")
      .where("startsAt", "<", today)
      .get();
    for (const doc of oldEvents.docs) {
      await doc.ref.delete();
    }

    console.log(
      `Saved ${relevantEvents.length} events. Deleted ${oldEvents.size} old events.`,
    );
  },
);
