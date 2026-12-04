// Design tokens from the Figma file "Eventfinder".
// The Figma file defines no variables, so these are the values used in the design.
// Components should only use these tokens, never hard-coded colors or sizes.

export const colors = {
  background: "#fafaf5",
  surface: "#ffffff",
  border: "#e6e8de",
  primary: "#245c85",
  accent: "#b66d00",
  text: "#213d34",
  textMuted: "#788077",
  highlight: "#e9eed8", // active tab background
  track: "#dee3d5", // unselected part of the time slider
  white: "#ffffff",
};

// Inter, loaded in App.js with @expo-google-fonts/inter.
export const fonts = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
};

export const fontSizes = {
  xs: 9,
  sm: 10,
  md: 11,
  base: 12,
  lg: 19,
  xl: 29,
};

export const spacing = {
  xxs: 2,
  xs: 4,
  s: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const radii = {
  sm: 2,
  md: 15,
  full: 999, // pills and circles
};

export const iconSizes = {
  sm: 16,
  md: 20,
  lg: 22,
  xl: 23,
};

export const sizes = {
  touchTarget: 44, // Apple's minimum recommended touch target
  chipHeight: 34,
  inputHeight: 46,
  tabHeight: 39,
  activeTabMinWidth: 101,
  inactiveTabWidth: 60,
  divider: 1,
};

export const shadows = {
  floating: "0px 3px 8px 0px rgba(33, 61, 52, 0.14)",
};
