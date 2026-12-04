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
- `navigation/AppNavigator.jsx` definerer de to faner i bunden (React Navigation), tegnet af `navigation/TabBar.jsx`.
- Hver fane viser en skærm fra `screens/`. Skærmen er bygget af komponenterne i mappen med samme navn under `components/`.
- Tandhjulet øverst til højre på Saved åbner indstillingerne (`components/settings/`).

## Struktur

```text
App.js                      Fonte + navigation
navigation/
  AppNavigator.jsx          De to faner: Map og Saved
  TabBar.jsx                Fanebjælken i bunden
screens/
  DiscoverScreen.jsx        Map-fanen: bynavn, søgefelt og kort
  FavoritesScreen.jsx       Saved-fanen: indstillinger, søgefelt og listen over gemte steder
  LoginScreen.jsx           Kun design, ikke koblet på navigationen endnu
  WelcomeScreen.jsx         Kun design, ikke koblet på navigationen endnu
components/
  discover/                 Bruges af DiscoverScreen
    SearchBar.jsx           Søgefeltet
    EventMap.jsx            Kortet, brugerens position og "find mig"-knap
  favorites/                Bruges af FavoritesScreen
    SavedPlaceRow.jsx       En række for et gemt sted
    EmptyState.jsx          Kortet, der vises, når listen er tom
  settings/                 Indstillingspanelet, åbnes fra Saved
    SettingsSheet.jsx       Panelet, der glider ind fra højre
    SettingsRow.jsx         En række i indstillingerne
constants/
  theme.js                  Farver, fonte, afstande og størrelser (al fælles styling)
  categories.js             Appens kategorier og hvilke Billetto-kategorier de dækker
services/
  firebase.js               Firebase-opsætningen
assets/
  tabs/                     Ikoner til fanebjælken
  discover/                 Ikoner til Map-fanen
  categories/               Kategori-ikoner
  settings/                 Tandhjul og pil til indstillinger
```

## Data

Der er ingen data endnu. Skærmene har tomme pladsholdere, som skal erstattes med data fra Firebase:

- `FavoritesScreen`: `favorites` er en tom liste.
- `DiscoverScreen`: kortet viser ingen events.

Kommentaren øverst i `SavedPlaceRow.jsx` beskriver, hvilket dataformat en række forventer. `category` er Billettos kategori, og `constants/categories.js` bestemmer, hvilket ikon og hvilken farve den får.

## Firebase

Firebase er sat op, men **ikke koblet på skærmene endnu**:

- `services/firebase.js` opretter forbindelsen og eksporterer `db` (Firestore). Ingen fil importerer den endnu.
- `.env` indeholder projektets Firebase-nøgler. Den må aldrig committes. `.env.example` viser, hvilke variabler der skal udfyldes.
- `firestore.rules` lukker for al læsning og skrivning, indtil vi åbner for noget.
- `firebase.json` er tom indtil videre.
