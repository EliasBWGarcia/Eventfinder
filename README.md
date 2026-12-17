# EventFinder

EventFinder er en mobilapp til at finde events i København på et kort. Alle kan søge i events og læse om dem. Med en konto kan man også gemme events, skrive noter på dem og have en profil.

Appen er vores aflevering i Mobile Development. Opgaver, krav og fordeling i gruppen står i [docs/KANBAN.md](docs/KANBAN.md).

## Det kan appen

| Skærm      | Funktioner                                                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Velkomst   | Vælg de kategorier, kortet skal starte med.                                                                                                      |
| Kort       | Se events som markører, find din egen position, søg på titel, og filtrér på kategori og periode. Har et sted flere events, swiper man mellem dem. |
| Detaljer   | Læs om eventet, gem det, skriv en note, og åbn eventets side hos Billetto eller biblioteket.                                                     |
| Gemte      | Opret konto, log ind eller nulstil adgangskoden. Derefter vises de gemte events, som man kan søge i, åbne og fjerne.                              |
| Konto      | Ret navn og profilbillede (kamera eller album), og log ud.                                                                                        |

## Teknologi

- **App:** Expo SDK 58, React Native og JavaScript
- **Navigation:** React Navigation med to faner og en stack i hver
- **Kort og position:** `react-native-maps` og `expo-location`
- **Backend:** Firebase Authentication, Firestore, Storage og Cloud Functions
- **Eksterne API'er:** Billetto, Københavns Biblioteker og Geoapify

## Kom i gang

Du skal bruge Node.js, Expo Go på telefonen (eller en simulator) og værdierne fra gruppens Firebase-projekt.

```bash
npm install
cp .env.example .env
```

Udfyld `.env` med værdierne fra Firebase-konsollen, og start appen:

```bash
npx expo start
```

Scan QR-koden med telefonen. `.env` må aldrig committes.

Cloud Function'en kører på Firebase, så man behøver ikke starte den for at bruge appen.

| Kommando         | Formål                      |
| ---------------- | --------------------------- |
| `npx expo lint`  | Tjekker koden for fejl      |
| `npm run format` | Formaterer koden (Prettier) |

## Sådan hænger koden sammen

Skærme og komponenter taler aldrig direkte med Firebase. Det gør kun filerne i `src/services/`.

```text
skærm eller komponent → (hook) → service → Firebase
```

### Fra kilde til kort

```text
Billetto og Københavns Biblioteker
  → syncEvents (Cloud Function, hver dag kl. 06)
  → Firestore: events/{id}
  → services/events.js
  → kortet → detaljesiden
```

`syncEvents` henter events, der starter inden for de næste 30 dage, og sletter dem, der startede før i dag. Begge kilder laves om til [samme eventformat](docs/KANBAN.md#appens-eventformat), så appen ikke behøver kende kildernes egne formater. Bibliotekerne oplyser kun en adresse, så Geoapify finder koordinaterne.

Kortet henter alle events én gang. Søgning og filtre kører derefter på telefonen.

### Gem et event

```text
"Gem event" på detaljesiden
  → services/favorites.js
  → Firestore: users/{uid}/favorites/{eventId}
  → Gemte, som lytter med onSnapshot og opdaterer sig selv
```

En favorit er en kopi af de felter, listen viser. Derfor bliver den i Gemte, også når eventet er overstået og slettet fra `events`.

### Data i Firebase

| Sted                              | Indhold                                 | Adgang                                        |
| --------------------------------- | --------------------------------------- | --------------------------------------------- |
| `events/{id}`                     | Events fra begge kilder                 | Alle kan læse. Kun `syncEvents` kan skrive.   |
| `users/{uid}`                     | Navn og billedets filnavn               | Kun brugeren selv                             |
| `users/{uid}/favorites/{eventId}` | Gemte events og noter                   | Kun brugeren selv                             |
| Storage: `profile-images/{uid}.jpg` | Profilbillede                         | Kun brugeren selv. Skal være under 5 MB.      |

Reglerne ligger i `firebase/`.

## Mappestruktur

```text
index.js            Starter appen
src/
  App.js            Skrifttype, velkomstskærm og navigation
  navigation/       De to faner og deres stacks
  screens/          En fil pr. skærm
  components/       Mindre dele, samlet efter hvor de bruges
  hooks/            useAuth fortæller, hvem der er logget ind
  services/         Al kontakt med Firebase
  constants/        Farver, størrelser og kategorier
  utils/            Datoer, perioder, tekst og gruppering af events
assets/             Billeder og ikoner
functions/          Cloud Function'en syncEvents
firebase/           Adgangsregler for Firestore og Storage
docs/KANBAN.md      Opgaver, krav og eventformat
```

## Deploy af backend

Kræver Firebase CLI og adgang til projektet.

```bash
npm install --prefix functions
firebase deploy --only functions
firebase deploy --only firestore:rules,storage
```

Nøglerne til Billetto og Geoapify ligger som Firebase secrets og ikke i koden. De sættes sådan:

```bash
firebase functions:secrets:set BILLETTO_API_KEYPAIR
firebase functions:secrets:set GEOAPIFY_API_KEY
```

## Kendte begrænsninger

- Events uden koordinater vises ikke på kortet.
- Events, der startede før i dag, kommer ikke med, selvom de stadig er i gang.
- Er et gemt event slettet fra `events`, står det stadig i Gemte, men detaljesiden kan ikke vise det.
