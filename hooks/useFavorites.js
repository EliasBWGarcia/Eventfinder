import { useEffect, useState } from "react";

import { getFavorites, getCollections } from "../services/favoriteService";

// Loads the user's saved places and collections, with loading and error state.
export default function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Avoids setting state if the screen closes before the data arrives.
    let active = true;

    async function load() {
      try {
        const [favoriteList, collectionList] = await Promise.all([
          getFavorites(),
          getCollections(),
        ]);
        if (active) {
          setFavorites(favoriteList);
          setCollections(collectionList);
        }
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
  }, []);

  return { favorites, collections, loading, error };
}
