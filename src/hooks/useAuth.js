import { useEffect, useState } from "react";

import { listenToAuth } from "../services/auth";

// Fortæller en skærm, hvem der er logget ind, og opdaterer den, når det ændrer sig.
// user er null for gæster. loading er true, indtil Firebase har svaret første gang.
export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToAuth((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    // Stop lytteren, når skærmen lukker, så den ikke kører videre i baggrunden.
    return unsubscribe;
  }, []);

  return { user, loading };
}
