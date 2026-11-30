// Henter events én gang og holder styr på loading og fejl.
import { useEffect, useState } from 'react';
import { fetchEvents } from '../services/eventService';

export function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents()
      .then(setEvents)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { events, loading, error };
}
