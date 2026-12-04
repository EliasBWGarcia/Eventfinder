import { useEffect, useState } from "react";

import { getPlanForDate } from "../services/planService";

// Loads the plan for the selected day. Reloads whenever the day changes.
// `plan` is null when nothing is planned for that day.
export default function usePlan(date) {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Compare days as text, so picking the same day again doesn't reload.
  const dayKey = date.toDateString();

  useEffect(() => {
    // Ignores an old response if the user picks another day before it arrives.
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await getPlanForDate(new Date(dayKey));
        if (active) setPlan(result);
      } catch (err) {
        if (active) setError(err);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [dayKey]);

  return { plan, loading, error };
}
