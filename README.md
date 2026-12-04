# EventFinder

EventFinder er en mobilapp til at finde steder og begivenheder i København. Appen er bygget med Expo, React Native og almindelig JavaScript.

Lige nu indeholder projektet **kun UI/design og Firebase-opsætningen**. Der er ingen data i appen endnu, så skærmene viser deres tomme tilstande.

## Kom i gang

```bash
npm install
cp .env.example .env   # udfyld med værdierne fra Firebase-konsollen
npx expo start         # start appen
npx expo lint          # tjek koden
```

## Flow

```text
index.js → App.js → navigation/AppNavigator.jsx → screens/ → components/
```

- `index.js` starter appen.
- `App.js` indlæser fonten Inter og sætter navigationen op.
- `navigation/AppNavigator.jsx` definerer de tre faner i bunden (React Navigation).
- Hver fane viser en skærm fra `screens/`, som er bygget af dele fra `components/`.

## Skærme

| Skærm | Fane | Indhold |
| --- | --- | --- |
| `DiscoverScreen.jsx` | Map | Bynavn, søgefelt og kort over København |
| `FavoritesScreen.jsx` | Saved | Gemte steder og lister, med søgning |
| `MyDayScreen.jsx` | My day | Ugeoversigt og dagens plan. Tandhjulet åbner indstillinger |
| `LoginScreen.jsx` | – | Login-design. Ikke koblet på navigationen endnu |
| `WelcomeScreen.jsx` | – | Velkomst-design. Ikke koblet på navigationen endnu |

## Mapper

| Mappe | Indhold |
| --- | --- |
| `screens/` | Hele skærme (se ovenfor) |
| `components/` | Genbrugelige dele af brugerfladen |
| `navigation/` | `AppNavigator.jsx` med de tre faner |
| `constants/` | Faste værdier: `theme.js` (farver, fonte, størrelser), `categories.js` og `map.js` |
| `hooks/` | `useUserLocation.js`, som henter brugerens position til kortet |
| `utils/` | Små hjælpefunktioner til datoer, søgning og tekstformatering |
| `services/` | `firebase.js` med Firebase-opsætningen |
| `assets/` | Ikoner og billeder |

### Komponenter

- **Fælles:** `TabBar` (fanerne i bunden), `EmptyState` (kort til tomme lister)
- **Map:** `SearchBar`, `EventMap`
- **Saved:** `CollectionCard`, `SavedPlaceRow`
- **My day:** `WeekStrip`, `DayPlan`, `DayOverviewCard`, `PlanStop`, `SettingsSheet`, `SettingsRow`

## Data

Der er ingen data endnu. Skærmene har tomme pladsholdere, som skal erstattes med data fra Firebase:

- `FavoritesScreen`: `favorites` og `collections` er tomme lister.
- `MyDayScreen`: `plan` er `null`.
- `DiscoverScreen`: kortet viser ingen events.

Komponenterne til at vise data (fx `SavedPlaceRow`, `CollectionCard` og `DayPlan`) er bevaret, og kommentaren øverst i hver fil beskriver, hvilket dataformat de forventer.

## Firebase

Firebase er sat op, men **ikke koblet på skærmene endnu**:

- `services/firebase.js` opretter forbindelsen og eksporterer `db` (Firestore). Ingen fil importerer den endnu.
- `.env` indeholder projektets Firebase-nøgler. Den må aldrig committes. `.env.example` viser, hvilke variabler der skal udfyldes.
- `firestore.rules` lukker for al læsning og skrivning, indtil vi åbner for noget.
- `firebase.json` er tom indtil videre.
