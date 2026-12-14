# EventFinder – Kanban-board

Boardet bygger på kravspecifikationen (7. december 2026). Kravene står som F1–F21 og NF1–NF11 i kravspecifikationen, og hvert issue herunder henviser til dem.

**Aflevering:** Obligatorisk 2 senest **fredag 18. december 2026**. Eksamen 12.–15. januar 2027.

## Sådan bruger vi boardet

- Flyt et issue ved at flytte dets id mellem kolonnerne i oversigten.
- Ansvarlig laver opgaven. Reviewer tester den på sin egen telefon og skal kunne forklare koden, før issuet må flyttes til **Færdig**.
- Et issue er først færdigt, når alle acceptkriterier er krydset af, og `npx expo lint` går igennem.
- Den ansvarlige skal kunne forklare sin del til eksamen (NF3).

## Oversigt

| Backlog | Uge 50 (7.–13. dec) | I gang | Review | Færdig |
| --- | --- | --- | --- | --- |
| K4 Filtre på kortet | K1 Firebase-opsætning | K6 Login-flow (Magnus har lavet skærmskiftet) | | |
| K8 Profilbillede | K2 syncEvents | | | |
| K11 Saved-listen | K3 Events på kortet | | | |
| K12 Note på favorit | K5 Opret konto og log ind | | | |
| K13 Swipe for at slette | K7 Rules | | | |
| K15 EAS-build | K9 Pop op og detaljeside | | | |
| K16 Test og lint | K10 Gem og fjern favorit | | | |
| K17 README og eksamen | K14 Åbne beslutninger | | | |

Uge 51 (14.–18. dec) er resten af backloggen. K4, K8, K11 og K12 er Skal-krav og skal være færdige 18. december.

## Appens eventformat

Sådan ser et dokument ud i `events/{billettoId}`. `toEvent()` i `functions/toEvent.js` laver Billettos data om til dette format, og appen læser kun disse felter.

| Felt | Type | Fra Billetto |
| --- | --- | --- |
| `id` | tekst | `id` |
| `title` | tekst | `title` |
| `description` | tekst eller `null` | `description` |
| `url` | tekst | `url` |
| `imageUrl` | tekst eller `null` | `image_link` |
| `category` | tekst, fx `"music"` | `categorization.category` |
| `startsAt` | Firestore-dato | `startdate` |
| `endsAt` | Firestore-dato | `enddate`. Mangler den, er det `startsAt` + 3 timer |
| `location.name` | tekst | `location.location_name` |
| `location.latitude` | tal eller `null` | `location.coordinates.latitude` |
| `location.longitude` | tal eller `null` | `location.coordinates.longitude` |

`category` beholder Billettos navn. `constants/categories.js` laver det om til appens kategorier. Events uden koordinater får `null` og vises ikke på kortet.

## Fordeling

Fordelingen følger de tildelinger, der allerede stod på GitHub (login til Elias, Cloud Functions til Magnus, kort til Jacob). Hver person har et sammenhængende område at forklare til eksamen. Issues ligger også som GitHub Issues med samme K-nummer i titlen.

| Person | Område | Issues | Pensum at forklare |
| --- | --- | --- | --- |
| Magnus | Backend og favoritter i Firestore | K1, K2, K14, K10, K11 | Cloud Functions, API-brug, CRUD, onSnapshot, FlatList |
| Jacob | Kort og eventdetaljer | K3, K4, K9, K12 | Kort, GPS (F2), multitouch (F20), navigation, pop op, redigérbar detaljeside |
| Elias | Login, adgang og billeder | K5, K6, K7, K8, K13, K15 | Brugeradministration, adgangsstyring, kamera, fillagring, animation (F16, F19), EAS |
| Alle | Test og aflevering | K16, K17 | |

**Uoverensstemmelse i kravspecifikationen:** I tabellerne står F8 (tids-slider) og F17–F18 (kamera og billeder) som **Skal**. Under "Åbne beslutninger" står de som Kan og Bør, og optællingen "15 Skal, 5 Bør, 1 Kan" passer heller ikke med tabellerne. Boardet følger tabellerne. Ret kravspecifikationen, så de to steder siger det samme.

---

## Magnus: Backend og favoritter i Firestore

### K1 · Firebase-projektet klar til resten
**Krav:** NF6, NF11 · **Ansvarlig:** Magnus · **Reviewer:** Jacob · **Afhænger af:** –

**Formål:** Alle andre issues bruger Auth, Storage eller Cloud Functions. Projektet skal være sat op først, så ingen sidder fast.

**Trin:**
1. Skift Firebase-projektet til Blaze, og opret en budgetalarm på 25 kr.
2. Slå Authentication (e-mail og adgangskode) og Storage til i Firebase-konsollen.
3. Kør `firebase init` for Functions, Firestore og Storage, så `functions/`, `firebase.json`, `firestore.rules` og `storage.rules` hænger sammen.
4. Gem Billettos Api-Keypair som Firebase secret.
5. Lav ny Billetto-nøgle først, hvis den gamle har været delt.
6. Udvid `services/firebase.js` med `auth` og `storage` ved siden af `db`.
7. Del de opdaterede `.env`-værdier i gruppen privat.

**Leverance:**
- Opdateret `firebase.json`.
- Tom `functions/`-mappe, der kan deployes.
- `services/firebase.js` eksporterer `db`, `auth` og `storage`.

**Acceptkriterier:**
- [ ] Projektet står på Blaze, og budgetalarmen på 25 kr. findes.
- [ ] `firebase deploy --only functions` virker.
- [ ] Billetto-nøglen findes kun som secret. `git grep` finder den ikke nogen steder.
- [ ] Appen starter stadig, og alle tre i gruppen kan køre den.

### K2 · syncEvents henter events fra Billetto til Firestore
**Krav:** F1 (backend), NF6 · **Ansvarlig:** Magnus · **Reviewer:** Jacob · **Afhænger af:** K1

**Formål:** Appen må aldrig tale med Billetto. En Cloud Function henter events én gang i døgnet og gemmer dem i Firestore i appens eventformat.

**Trin:**
1. Lav en planlagt funktion `syncEvents` i `functions/`, der kører kl. 06:00 dansk tid.
2. Hent alle sider fra Billettos Public Event Search ved at følge `next_url`. Der er omkring 12 sider af 100 events.
3. Behold kun events i København, der starter fra i dag og 30 dage frem.
   - Filtrér ikke kun på `location.city === "København"`. Så forsvinder fx Frederiksberg og Vanløse.
   - Brug `location.subregion` eller en afgrænsning på koordinaterne.
4. Skriv `toEvent()`, som omsætter Billettos felter til appens format:
   - `startdate` → `startsAt` (Firestore-dato)
   - `enddate` → `endsAt` (Firestore-dato). Mangler den, bruges `startsAt` + 3 timer.
   - `image_link` → `imageUrl`
   - `categorization.category` → `category`
   - `location.location_name` → `location.name`
   - `location.coordinates.latitude`/`longitude` → `location.latitude`/`longitude`
   - `id`, `title`, `description` og `url` bevares som de er
5. Gem hvert event under `events/{billettoId}`.
6. Slet events, der er overstået.
7. Log, hvilke Billetto-kategorier der findes i København. Det bruges i K14.

**Leverance:**
- `syncEvents` deployet.
- `events`-samlingen i Firestore er fyldt.

**Acceptkriterier:**
- [ ] "Force run" i Cloud Scheduler fylder `events` uden fejl i loggen.
- [ ] Et dokument har præcis felterne fra "Appens eventformat" og ikke andet.
- [ ] En ny kørsel overskriver eksisterende events i stedet for at lave dubletter.
- [ ] Ingen events ligger uden for København eller uden for perioden.

### K14 · Åbne beslutninger: kategorier og synkroniseringsperiode
**Krav:** Åbne beslutninger i kravspecifikationen · **Ansvarlig:** Magnus · **Reviewer:** Alle · **Afhænger af:** K2

**Formål:** K4 og K2 kan ikke gøres færdige, før gruppen har besluttet, hvilke kategorier brugeren ser, og hvor langt frem der hentes.

**Trin:**
1. Brug loggen fra K2 til at se, hvilke Billetto-kategorier der findes i København, og hvor mange events hver har.
2. Foreslå 3–5 overordnede kategorier, og fordel Billetto-kategorierne i `constants/categories.js`.
3. Hvis en ny kategori skal have sit eget ikon, så hent det fra Figma.
4. Beslut, om `syncEvents` beholder 30 dage, eller kun henter i dag og i morgen.
5. Skriv begge beslutninger ind i kravspecifikationen, og kryds dem af der.

**Leverance:**
- Opdateret `constants/categories.js`.
- Beslutningerne er skrevet ind i kravspecifikationen.

**Acceptkriterier:**
- [ ] Hele gruppen har sagt ja til kategorierne.
- [ ] Hvert event i København får en af kategorierne eller "Andet".
- [ ] Synkroniseringsperioden er besluttet og står i kravspecifikationen.

### K10 · Gem og fjern et event som favorit
**Krav:** F12 · **Ansvarlig:** Magnus · **Reviewer:** Elias · **Afhænger af:** K5, K7, K9

**Formål:** Brugeren skal kunne gemme events til senere. Det dækker create og delete i Firestore.

**Trin:**
1. Lav `services/favorites.js` med `addFavorite` og `removeFavorite`.
2. En favorit gemmes under `users/{uid}/favorites/{eventId}` med `title`, `category`, `location`, `startsAt` og `savedAt`.
3. Tilføj en bogmærke-knap på detaljesiden, der viser, om eventet allerede er gemt.

**Leverance:**
- `services/favorites.js`.
- Bogmærke-knap på detaljesiden.

**Acceptkriterier:**
- [ ] Tryk gemmer dokumentet i Firestore, og et nyt tryk sletter det.
- [ ] Knappen viser den rigtige tilstand, når detaljesiden åbnes igen.
- [ ] Favoritten ligger under den rigtige brugers `uid`.

### K11 · Saved-listen opdateres live og kan søges i
**Krav:** F13, F15, NF9 · **Ansvarlig:** Magnus · **Reviewer:** Jacob · **Afhænger af:** K10

**Formål:** Saved skal altid vise brugerens aktuelle favoritter uden genindlæsning.

**Trin:**
1. Erstat den tomme `favorites = []` i `FavoritesScreen` med en `onSnapshot`-lytter på brugerens favoritter i `services/favorites.js`.
2. Afmeld lytteren i `useEffect`'s oprydning (NF9).
3. Skift `.map()` ud med en `FlatList`.
4. Tilpas `SavedPlaceRow` til appens format: `location.name` og `startsAt`.
5. Filtrér listen på titel ud fra søgefeltet.

**Leverance:**
- Saved-skærmen viser rigtige favoritter.

**Acceptkriterier:**
- [ ] Gemmes en favorit på detaljesiden, dukker den op på Saved uden genindlæsning.
- [ ] Søgning på en del af titlen viser kun matchende favoritter, og tom søgning viser alle.
- [ ] Har brugeren ingen favoritter, vises tom-tilstanden.
- [ ] Lytteren afmeldes, når skærmen lukker eller brugeren logger ud.

---

## Jacob: Kort og eventdetaljer

### K3 · Events vises som markører på kortet
**Krav:** F1, F6, NF8 · **Ansvarlig:** Jacob · **Reviewer:** Magnus · **Afhænger af:** K2, K5, K7

**Formål:** Kortet er appens forside, så det skal vise de rigtige events.

**Trin:**
1. Opret `services/events.js` med en funktion, der henter alle dokumenter i `events`.
2. Hent events i `DiscoverScreen`, når Map-fanen åbner, og send dem til `EventMap`.
3. Tegn en `Marker` pr. event med koordinater. Spring events uden koordinater over.
4. Vis en loading-tilstand, mens der hentes. Vis en tom tilstand, hvis der ingen events er, og en fejltilstand, hvis hentningen fejler.

**Leverance:**
- `services/events.js`.
- Markører på kortet.
- De tre tilstande.

**Acceptkriterier:**
- [ ] Markørerne ligger de rigtige steder i København.
- [ ] Events uden koordinater giver ingen fejl og ingen markør.
- [ ] Slås nettet fra, vises fejltilstanden. Er `events` tom, vises tom-tilstanden.
- [ ] Kun `services/events.js` importerer Firestore. Skærmen gør ikke.

### K4 · Søgning, kategorifilter og tids-slider på kortet
**Krav:** F5, F7, F8 · **Ansvarlig:** Jacob · **Reviewer:** Elias · **Afhænger af:** K3, K14

**Formål:** Brugeren skal hurtigt kunne finde de events, der passer til lige nu.

**Trin:**
1. **Søgning (F5):** filtrér markørerne på titel, mens der skrives i `SearchBar`. Ingen forskel på store og små bogstaver.
2. **Kategorier (F7):** lav en række kategori-knapper ud fra `constants/categories.js` (efter K14). Tryk vælger eller fravælger en kategori. En "All"-knap viser alle events. Knapperne deler valget med velkomstskærmen.
3. **Tids-slider (F8):**
   - Den går fra kl. 00:00 til 23:30 i halve timer og gælder brugerens dag i dag.
   - Den starter på den aktuelle halve time, når appen åbnes.
   - Vis et event fra `startsAt` til `endsAt`, altså kun hvis det kører på det valgte tidspunkt. På den aktuelle halve time bruges det præcise klokkeslæt, ellers starten af den halve time (fx 19:30).
   - Kræver `endsAt` i eventformatet (se K2 og "Appens eventformat").
   - Kendt begrænsning: synkroniseringen (K2) henter og beholder kun events, der starter fra i dag. Events, der startede før i dag (over midnat eller over flere dage), kommer ikke med. Det tages op senere.
4. Kombinér de tre filtre, så de virker samtidig.

**Leverance:**
- Søgning, kategori-knapper og slider på Map-fanen.
- Designet bruger farver og størrelser fra `theme.js`.

**Acceptkriterier:**
- [ ] Når der skrives "jazz", vises kun events med "jazz" i titlen.
- [ ] Når en kategori vælges, forsvinder alle andre kategorier fra kortet.
- [ ] Slider på kl. 21 viser kun events, der kører kl. 21 i dag. Flyttes den til 22, skifter markørerne.
- [ ] Et event fra 18 til 21 vises kl. 18, 19 og 20, men ikke kl. 21.
- [ ] Ved åbning står slideren på den aktuelle halve time.

### K9 · Pop op og detaljeside for et event
**Krav:** F3, F4 · **Ansvarlig:** Jacob · **Reviewer:** Elias · **Afhænger af:** K3 (kan startes med et testdokument)

**Formål:** Brugeren skal kunne se, hvad et event er, og komme videre til Billetto. Detaljesiden er også der, hvor favoritter gemmes (K10) og noter skrives (K12).

**Trin:**
1. Indtil K3 er færdig, kan du oprette et testdokument i `events` manuelt i Firebase-konsollen med felterne fra "Appens eventformat".
2. Tryk på en markør viser en pop op med titel, tidspunkt og sted.
3. Tilføj en stack-navigator i Map-fanen, så pop op'en kan åbne en `EventDetailScreen` med tilbage-knap.
   - Installér `@react-navigation/native-stack` med `npx expo install`.
4. Detaljesiden viser alle felter, billede og en knap, der åbner `url` i browseren.
5. Komponenter lægges i `components/eventdetail/` eller `components/discover/` (NF4).

**Leverance:**
- Pop op på kortet.
- `screens/EventDetailScreen.jsx`.

**Acceptkriterier:**
- [ ] Tryk på en markør viser titel, tidspunkt og sted.
- [ ] Fra pop op'en åbnes detaljesiden, og tilbage-knappen fører til kortet med samme udsnit.
- [ ] Billetto-knappen åbner eventet på billetto.dk.
- [ ] Et event uden billede ser stadig pænt ud.

### K12 · Note på en favorit
**Krav:** F14 · **Ansvarlig:** Jacob · **Reviewer:** Magnus · **Afhænger af:** K11

**Formål:** Viser en redigérbar detaljeside med "Gem" (uge 37) og update i CRUD (uge 38).

**Trin:**
1. Tryk på en favorit i Saved åbner detaljesiden fra K9.
2. Er eventet gemt, vises et tekstfelt til en note og en "Gem"-knap.
3. "Gem" opdaterer `note` på favoritten med `updateDoc`.

**Leverance:**
- Notefelt på detaljesiden for gemte events.

**Acceptkriterier:**
- [ ] Noten gemmes og står der stadig efter genstart.
- [ ] Notefeltet vises ikke for events, der ikke er gemt.

---

## Elias: Login, adgang og billeder

### K5 · Opret konto, log ind og log ud med Firebase Auth
**Krav:** F9, F10 · **Ansvarlig:** Elias · **Reviewer:** Magnus · **Afhænger af:** K1

**Formål:** Favoritter og profilbillede hører til en bestemt bruger, så brugeren skal kunne have en konto.

**Trin:**
1. Lav et `services/auth.js` med `signUp`, `logIn` og `logOut`, der kalder Firebase Auth.
2. Brug det fra Login-skærmen, og tilføj en måde at oprette en konto på.
3. Brugeren skal forblive logget ind efter genstart.
   - Følg vejledningen i kommentaren i `services/firebase.js` (`initializeAuth` med `getReactNativePersistence`).
   - Installér pakker med `npx expo install`.
4. Vis en forståelig fejlbesked ved forkert login, fx "Forkert e-mail eller adgangskode", ikke Firebases fejlkode.
5. Lad "Log out" i indstillinger kalde `logOut`.

**Leverance:**
- `services/auth.js`.
- Login-skærmen kan oprette konto og logge ind.

**Acceptkriterier:**
- [ ] En ny konto kan oprettes og ses under Authentication i Firebase-konsollen.
- [ ] Forkert adgangskode giver en dansk eller engelsk fejltekst, ikke en kode som `auth/invalid-credential`.
- [ ] Lukkes appen helt og åbnes igen, er brugeren stadig logget ind.
- [ ] "Log out" logger ud.

### K6 · Vis Welcome og Login eller fanerne ud fra login-status
**Krav:** F11 · **Ansvarlig:** Elias · **Reviewer:** Jacob · **Afhænger af:** K5 · **Status:** I gang (Magnus har lavet skærmskiftet, Elias bygger videre)

**Formål:** Kun indloggede brugere må se Map og Saved. Lige nu skifter `App.js` skærm med `useState`, men den ved ikke, om brugeren faktisk er logget ind.

**Trin:**
1. Lyt på `onAuthStateChanged` i `App.js`. Er brugeren logget ind, vises fanerne. Ellers vises Welcome og Login.
2. Fjern `onLogin`- og `onLogout`-callbacks, der kun skifter skærm. Login-status styrer nu, hvad der vises.
3. Vis ingenting, eller en splash, mens Firebase finder ud af, om brugeren er logget ind, så Login ikke blinker op.

**Leverance:**
- `App.js` styres af login-status.

**Acceptkriterier:**
- [ ] Ikke logget ind: Welcome vises, og man kan ikke komme til Map uden at logge ind.
- [ ] Logget ind: appen åbner direkte på Map, også efter genstart.
- [ ] Log out fører tilbage til Welcome eller Login.
- [ ] Lytteren på `onAuthStateChanged` afmeldes i `useEffect`'s oprydning.

### K7 · Rules for Firestore og Storage
**Krav:** NF7 · **Ansvarlig:** Elias · **Reviewer:** Magnus · **Afhænger af:** K1

**Formål:** I dag lukker `firestore.rules` alt, så appen kan ikke læse noget. Rules skal åbne præcis det, der er brug for.

**Trin:**
1. `events`: kan læses af indloggede brugere og kan ikke skrives fra appen. Cloud Function'en skriver uden om rules.
2. `users/{uid}` og alt under det: kun brugeren med samme `uid` kan læse og skrive.
3. Opret `storage.rules`. Kun brugeren selv må læse og skrive `profile-images/{uid}.jpg`.
4. Deploy rules.

**Leverance:**
- `firestore.rules` og `storage.rules` deployet.

**Acceptkriterier:**
- [ ] En indlogget bruger kan læse `events`, men et forsøg på at skrive giver "permission denied".
- [ ] Bruger A kan ikke læse bruger B's favoritter. Test det i Rules Playground i konsollen.
- [ ] Ikke-indloggede brugere kan ikke læse noget.

### K8 · Profilbillede med kamera og Firebase Storage
**Krav:** F17, F18 · **Ansvarlig:** Elias · **Reviewer:** Jacob · **Afhænger af:** K5, K7

**Formål:** Viser pensum om kamera (uge 40) og cloud-fillagring (uge 39).

**Trin:**
1. Installér `expo-image-picker` med `npx expo install`, og tjek SDK 58-dokumentationen for den.
2. Tilføj en profil-række øverst i indstillinger, hvor brugeren kan tage et billede eller vælge et fra biblioteket.
3. Upload billedet til `profile-images/{uid}.jpg` i Storage.
4. Gem filnavnet som `photoFileName` på `users/{uid}`.
5. Hent og vis billedet i indstillinger.

**Leverance:**
- Profilbillede i indstillinger.
- Upload-kode i `services/`.

**Acceptkriterier:**
- [ ] Billedet kan tages med kamera og vælges fra biblioteket, på både iOS og Android.
- [ ] Filen ligger i Storage, og `photoFileName` står i Firestore.
- [ ] Billedet vises stadig efter log ud og log ind.
- [ ] Afviser brugeren adgang til kamera, crasher appen ikke.

### K13 · Swipe en favorit til siden for at slette
**Krav:** F16 (Bør) · **Ansvarlig:** Elias · **Reviewer:** Magnus · **Afhænger af:** K11

**Formål:** Viser bevægelser og animation (uge 45) på en anden måde end indstillingspanelet.

**Trin:**
1. Gør hver række i Saved swipebar mod venstre.
   - Tag udgangspunkt i, hvordan `SettingsSheet` bruger `PanResponder` og `Animated`.
2. Swipes rækken langt nok, glider den ud og slettes med `removeFavorite`.

**Leverance:**
- Swipe-for-at-slette i Saved.

**Acceptkriterier:**
- [ ] En kort swipe glider tilbage, og en lang swipe sletter med animation.
- [ ] Favoritten forsvinder også i Firestore.
- [ ] Almindelige tryk på rækken virker stadig.

### K15 · EAS preview-build til testere
**Krav:** F21 (Bør) · **Ansvarlig:** Elias · **Reviewer:** Jacob · **Afhænger af:** K3, K5

**Formål:** Undervisere og testere skal kunne installere appen via QR-kode uden Expo Go.

**Trin:**
1. Opret `eas.json` med en `preview`-profil til intern distribution.
2. Kør `npx eas-cli@latest build --profile preview` til Android, og til iOS hvis gruppen har en Apple-udviklerkonto.
3. Firebase-værdierne fra `.env` skal være sat som EAS-miljøvariabler.

**Leverance:**
- `eas.json`.
- Et link eller en QR-kode til et build.

**Acceptkriterier:**
- [ ] En person uden for gruppen kan installere appen fra linket og logge ind.

---

## Alle: Test og aflevering

### K16 · Test på telefoner og lint
**Krav:** NF1, NF10 · **Ansvarlig:** Alle, Elias samler · **Afhænger af:** K3–K12

**Formål:** Appen skal virke på både iOS og Android til afleveringen.

**Trin:**
1. Gennemgå hele flowet: opret konto → kort → filtre → detalje → gem → Saved → note → slet → profilbillede → log ud.
2. Gør det på mindst én fysisk telefon og én emulator eller simulator, både iOS og Android.
3. Skriv fejl ned som nye issues her på boardet.
4. Kør `npx expo lint` og `npx expo-doctor`.

**Leverance:**
- En kort testliste i README med hvad der er testet, på hvilke enheder, og resultatet.

**Acceptkriterier:**
- [ ] Hele flowet virker på både iOS og Android.
- [ ] `npx expo lint` går igennem uden fejl.
- [ ] Ingen kendte fejl i Skal-kravene.

### K17 · README og eksamensforberedelse
**Krav:** NF3, NF4 · **Ansvarlig:** Alle, Jacob samler · **Afhænger af:** K16

**Formål:** README skal beskrive den færdige app, og hver person skal kunne forklare sin del.

**Trin:**
1. Opdatér README med den faktiske struktur. Den nævner i dag ingen events, `functions/` eller `services/auth.js`.
2. Hver person øver forklaringen af sine issues og de krav, der allerede findes:
   - Jacob: F2 og F20.
   - Elias: F19.
3. Lav en gennemgang af demoen, hvor hver person viser sin del.

**Leverance:**
- Opdateret README.
- Én gennemført prøve-demo.

**Acceptkriterier:**
- [ ] README passer med koden.
- [ ] Hver person kan uden noter forklare dataflowet i sin egen del, fra skærm til Firebase.
