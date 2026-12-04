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

  // Palette used by the My day, Saved and Settings designs.
  canvas: "#f7f8f4", // screen background
  ink: "#202b28", // primary text
  inkMuted: "#52605a", // secondary text
  inkSoft: "#657563", // quiet helper text
  line: "#daddd8", // dividers
  rowDivider: "#e4e7e2", // dividers between list rows
  sage: "#e9eedf", // day overview card
  danger: "#a52825", // destructive actions such as Log out
  overlay: "rgba(0, 0, 0, 0.35)", // dims the screen behind a sheet
  fill: "#e9ece7", // search fields and segmented controls on light screens

  // Background tints behind category icons.
  tintCoffee: "#f2e5d7",
  tintOutdoors: "#e5ebcf",
  tintCulture: "#ebe6f0",
};

// Inter, loaded in App.js with @expo-google-fonts/inter.
export const fonts = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
};

export const fontSizes = {
  xs: 9,
  sm: 10,
  md: 11,
  base: 12,
  lg: 19,
  xl: 29,
  body: 13,
  subhead: 15,
  bodyLg: 14,
  callout: 16,
  headline: 17,
  title3: 20,
  title2: 24,
  title1: 28,
  largeTitle: 34,
};

export const letterSpacing = {
  tight: -0.7, // large titles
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
  xxxl: 36,
};

export const radii = {
  sm: 2,
  xs: 8,
  s: 10,
  m: 12,
  md: 15,
  lg: 14,
  xl: 16,
  sheet: 40,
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
  listRow: 44,
  button: 48,
  categoryIcon: 48,
  dayWidth: 50,
  dayHeight: 76,
  selectedDay: 36,
  settingsGear: 36,
  stopCard: 80,
  searchHeight: 40,
  segmentHeight: 32,
  collectionCard: 124,
  collectionIcon: 33,
  savedRow: 88,
  timeColumn: 52,
};

export const shadows = {
  floating: "0px 3px 8px 0px rgba(33, 61, 52, 0.14)",
};
