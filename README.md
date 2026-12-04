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
index.js → App.js → navigation/AppNavigator.jsx → screens/ → components/<skærm>/
```

- `index.js` starter appen.
- `App.js` indlæser fonten Inter og sætter navigationen op.
- `navigation/AppNavigator.jsx` definerer de tre faner i bunden (React Navigation), tegnet af `navigation/TabBar.jsx`.
- Hver fane viser en skærm fra `screens/`. Skærmen er bygget af komponenterne i mappen med samme navn under `components/`.

## Struktur

```text
App.js                      Fonte + navigation
navigation/
  AppNavigator.jsx          De tre faner: Map, Saved, My day
  TabBar.jsx                Fanebjælken i bunden
screens/
  DiscoverScreen.jsx        Map-fanen: bynavn, søgefelt og kort
  FavoritesScreen.jsx       Saved-fanen: gemte steder og lister
  MyDayScreen.jsx           My day-fanen: ugeoversigt og dagens plan
  LoginScreen.jsx           Kun design, ikke koblet på navigationen endnu
  WelcomeScreen.jsx         Kun design, ikke koblet på navigationen endnu
components/
  common/
    EmptyState.jsx          Kort til tomme lister (Saved og My day)
  discover/                 Bruges af DiscoverScreen
    SearchBar.jsx           Søgefeltet
    EventMap.jsx            Kortet med "find mig"-knap
  favorites/                Bruges af FavoritesScreen
    CollectionCard.jsx      Et kort for en liste
    SavedPlaceRow.jsx       En række for et gemt sted
  myday/                    Bruges af MyDayScreen
    WeekStrip.jsx           Ugedagene øverst
    DayPlan.jsx             Hele dagens plan
    DayOverviewCard.jsx     Opsummeringskortet øverst i planen
    PlanStop.jsx            Ét stop i planen
    SettingsSheet.jsx       Indstillingspanelet (tandhjulet)
    SettingsRow.jsx         En række i indstillingerne
constants/
  theme.js                  Farver, fonte, afstande og størrelser (al fælles styling)
  categories.js             Kategorierne med ikon og farve
  map.js                    Kortets startposition og zoom
hooks/
  useUserLocation.js        Brugerens position til kortet
utils/                      Små hjælpefunktioner (datoer, søgning, tekst)
services/
  firebase.js               Firebase-opsætningen
assets/                     Ikoner og billeder, opdelt efter skærm
```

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
