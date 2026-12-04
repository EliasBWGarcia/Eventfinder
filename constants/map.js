// Central Copenhagen. Also used when location is denied.
const COPENHAGEN_CENTER = {
  latitude: 55.6761,
  longitude: 12.5683,
};

// Zoom that shows inner Copenhagen.
export const CITY_REGION = {
  ...COPENHAGEN_CENTER,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

// Closer zoom when centering on the user.
export const USER_ZOOM = {
  latitudeDelta: 0.012,
  longitudeDelta: 0.012,
};

export const MAP_ANIMATION_MS = 500;

// Hides shops, restaurants, bus stops etc. on Android (Google Maps),
// so only our own markers stand out. iOS uses showsPointsOfInterests instead.
export const QUIET_MAP_STYLE = [
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
];
