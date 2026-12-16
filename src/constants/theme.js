// Farver, skrifttyper og størrelser fra Figma-designet. Brug dem i stedet for faste værdier.

export const colors = {
  background: "#fafaf5",
  surface: "#ffffff",
  border: "#e6e8de",
  primary: "#245c85",
  text: "#213d34",
  textMuted: "#788077",
  highlight: "#e9eed8", // baggrund på den aktive fane

  // Bruges af Gemte og Indstillinger.
  canvas: "#f7f8f4", // skærmens baggrund
  ink: "#202b28", // primær tekst
  inkMuted: "#52605a", // sekundær tekst
  inkSoft: "#657563", // diskret hjælpetekst
  line: "#daddd8", // skillelinjer
  rowDivider: "#e4e7e2", // skillelinjer mellem rækker i lister
  danger: "#a52825", // Log ud
  overlay: "rgba(0, 0, 0, 0.35)", // bag indstillingspanelet
  fill: "#e9ece7", // søgefelter

  // Bag kategori-ikoner.
  tintCoffee: "#f2e5d7",
  tintMusic: "#fbf0c4",
  tintOutdoors: "#e5ebcf",
  tintCulture: "#ebe6f0",
  tintFilm: "#f7e1e2",

  // Valgte kategori-knapper. Mørke nok til hvid tekst, undtagen den gule (musik).
  vividCoffee: "#b4541a",
  vividMusic: "#f5c518",
  vividOutdoors: "#4b7a1e",
  vividCulture: "#7b4bb3",
  vividFilm: "#c8323c",
};

// Inter, indlæses i App.js.
export const fonts = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
};

export const fontSizes = {
  base: 12,
  xl: 29,
  body: 13,
  subhead: 15,
  bodyLg: 14,
  callout: 16,
  title3: 20,
  title2: 24,
  title1: 28,
  largeTitle: 34,
};

export const spacing = {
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
  s: 10,
  md: 15,
  lg: 14,
  xl: 16,
  sheet: 40,
  full: 999, // piller og cirkler
};

export const iconSizes = {
  sm: 16,
  md: 20,
  lg: 22,
  xl: 28,
};

export const sizes = {
  touchTarget: 44, // mindste trykflade
  inputHeight: 46,
  tabWidth: 120,
  divider: 1,
  listRow: 44,
  button: 48,
  categoryIcon: 48,
  searchHeight: 40,
  savedRow: 88,
};

export const shadows = {
  floating: "0px 3px 8px 0px rgba(33, 61, 52, 0.14)",
};
