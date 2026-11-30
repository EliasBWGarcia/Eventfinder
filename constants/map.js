// Central Copenhagen (City Hall Square). Used as the starting point, and as the
// fallback when the user denies location permission.
export const COPENHAGEN_CENTER = {
  latitude: 55.6761,
  longitude: 12.5683,
};

// The deltas control zoom: about 0.04 degrees shows most of inner Copenhagen.
export const CITY_REGION = {
  ...COPENHAGEN_CENTER,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

// Closer zoom when centering on the user, so the nearby streets are visible.
export const USER_ZOOM = {
  latitudeDelta: 0.012,
  longitudeDelta: 0.012,
};

export const MAP_ANIMATION_MS = 500;
