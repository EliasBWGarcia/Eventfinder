# EventFinder

EventFinder er en mobilapp til at finde events i København på et kort. Gæster kan søge og læse om events. Med en konto kan man også gemme events, skrive noter på dem og have en profil.

Appen er bygget med Expo (SDK 58), React Native, almindelig JavaScript og Firebase.

## Kom i gang

```bash
npm install
cp .env.example .env   # udfyld med værdierne fra Firebase-konsollen
npx expo start         # åbn appen i Expo Go
npx expo lint          # tjek koden
```

`.env` må aldrig committes.

## Appens to faner

- **Kort:** events som markører. Man kan søge på titel og filtrere på kategori og periode. Et tryk på en markør viser en pop op, som åbner detaljesiden. Har stedet flere events, trækker man pop op'en til siden for at skifte mellem dem.
- **Gemte:** login for gæster og listen over gemte events for brugere. Profilbilledet øverst åbner Konto, hvor man kan ændre navn, fødselsdag og billede og logge ud.

Før fanerne vises en velkomstskærm, hvor man kan vælge kategorier.

## Sådan hænger koden sammen

Appens skærme taler aldrig direkte med Firebase. Det gør filerne i `services/`:

```text
screen → (hook) → service → Firebase
```

**Events fra kilde til skærm**

```text
Billetto og Københavns Biblioteker
  → syncEvents (Cloud Function, hver dag kl. 06)
  → Firestore: events
  → services/events.js → kortet → detaljesiden
```

Begge kilder laves om til det samme eventformat, så appen ikke kender forskel på dem. Bibliotekerne oplyser kun en adresse, så Geoapify finder koordinaterne. Formatet står i `docs/KANBAN.md`.

**Gem et event**

```text
"Gem event" på detaljesiden
  → services/favorites.js
  → Firestore: users/{uid}/favorites/{eventId}
  → Gemte, som lytter med onSnapshot og opdaterer sig selv
```

## Struktur

```text
index.js            Starter appen
src/
  App.js            Skrifttype, velkomstskærm og navigation
  navigation/       De to faner og en stack i hver fane
  screens/          En fil pr. skærm
  components/       Mindre dele, i en mappe pr. skærm
  hooks/useAuth.js  Fortæller en skærm, hvem der er logget ind
  services/         Al kontakt med Firebase: auth, events, favorites og profile
  constants/        Farver, størrelser og kategorier
  utils/            Formatering af datoer og tekst, og beregning af perioder
functions/          Cloud Function'en syncEvents
firebase/           Regler for Firestore og Storage
docs/KANBAN.md      Opgaver og eventformat
```

## Adgang

- Alle kan læse events. Kun `syncEvents` kan skrive dem.
- En bruger kan kun læse og skrive sin egen profil, sine egne favoritter og sit eget profilbillede.
- Et profilbillede skal være en billedfil på under 5 MB.

## Deploy

```bash
firebase deploy --only functions
firebase deploy --only firestore:rules
firebase deploy --only storage
```

Nøglerne til Billetto og Geoapify ligger som Firebase secrets, ikke i koden.

## Kendte begrænsninger

- Events uden koordinater vises ikke på kortet.
- Events, der startede før i dag, kommer ikke med, selvom de stadig er i gang.
