# Fra et tryk på Film til en markør på kortet

Forestil jer, at vi vælger **Film**. Billetto kalder kategorien `"film_media"`, mens vores app gemmer valget som `"film"`. Hvordan ved kortet så, at en filmvisning skal med?

**Vi oversætter eventets kategori til vores eget kategori-ID, før vi sammenligner det med brugerens valg.** Det sker på telefonen. Både knapperne og filteret bruger den samme liste i [constants/categories.js](constants/categories.js).

## 1. Hvor mødes brugerens valg og eventets data?

```text
Brugeren trykker på Film              Billetto leverer en filmvisning
          │                                       │
   WelcomeScreen.jsx                    functions/toEvent.js
          │                                       │
   App.js husker ["film"]               Firestore gemmer "film_media"
          │                                       │
   AppNavigator.jsx                     services/events.js henter events
          │                                       │
          └──────────────► DiscoverScreen.jsx ◄────┘
                                 │
                       getCategory("film_media")
                       giver et objekt med id "film"
                                 │
                       Er "film" i ["film"]? Ja.
                                 │
                            EventMap.jsx
```

Vi har ændret velkomstskærmen, gemt valgene i `App.js`, sendt dem gennem navigationen og tilføjet et filter i `DiscoverScreen`. Vi har også givet Music og Film hver sin kategori. Vi genbruger den eksisterende import fra Billetto og kortets måde at tegne markører på.

## 2. Hvor kommer kategorierne fra?

Der er to forskellige svar. **Vi bestemmer selv, hvilke knapper der findes. Billetto fortæller os, hvilken kategori hvert event har.** Derfor kan vi vise knapperne, før telefonen har hentet et eneste event.

### Vores liste over knapper

I [constants/categories.js](constants/categories.js) er `categories` et *array*, altså en liste. Hvert element i listen er et *objekt*, som samler oplysninger om én kategori. `export` gør listen tilgængelig for andre filer via `import { categories }`.

| Tekst på knappen (`label`) | Vores ID (`id`) | Billettos værdier (`billetto`) |
|---|---|---|
| Eat & drink | `food_drink` | `food_drink` |
| Music | `music` | `music` |
| Culture | `culture` | `performing_arts`, `community` |
| Film | `film` | `film_media` |
| Outdoors | `outdoors` | `travel` |

Sådan ser Film ud i listen.

```js
{
  id: "film",
  label: "Film",
  listIcon: require("../assets/categories/stop-film.svg"),
  tint: colors.tintFilm,
  billetto: ["film_media"],
}
```

- `id` er det faste navn, koden bruger til at genkende kategorien. Hver knap skal have sit eget ID.
- `label` er den tekst, brugeren læser. Vi kan ændre teksten til “Film og TV” uden at ændre filteret.
- `listIcon` henter den lokale ikonfil. `tint` henter baggrundsfarven fra [constants/theme.js](constants/theme.js).
- `billetto` er en liste, fordi flere værdier fra Billetto kan høre til samme knap. Culture dækker både `"performing_arts"` og `"community"`.

**Hvorfor gemme ID'et?** Hvis vi gemte knappens plads i listen, kunne en ny rækkefølge få det samme tal til at betyde noget andet. Med `"film"` kan vi flytte knappen og ændre dens tekst. Vi behøver heller ikke gemme hele objektet med ikon og farve for at huske et valg.

Pas på forskellen mellem `event.id` og `category.id`. To filmvisninger har hver sit event-ID, men begge har kategori-ID'et `"film"`. Brugeren vælger en kategori, så ét valg kan vise mange markører.

### Eventets vej fra Billetto til telefonen

1. [functions/index.js](functions/index.js) planlægger `syncEvents` til kl. 06 dansk tid hver dag. Den kører på Firebase, uafhængigt af hvornår nogen åbner appen.
2. [functions/billetto.js](functions/billetto.js) henter events fra Billettos API, 100 ad gangen. `isRelevant` udvælger events i Billettos område “Byen København” fra i dag og 30 dage frem. Det er en afgrænsning på sted og tid. Brugeren har endnu ikke noget med det filter at gøre.
3. [functions/toEvent.js](functions/toEvent.js) kopierer kategorien over i vores eventformat. `syncEvents` gemmer derefter eventet i Firestore, vores database, under `events/{eventets ID}`.

```js
category: billettoEvent.categorization?.category ?? null,
```

Læs linjen fra venstre mod højre. `category:` navngiver feltet i vores objekt. `billettoEvent.categorization` finder Billettos gruppe af kategorioplysninger. `?.category` læser feltet, hvis gruppen findes. Mangler gruppen, får vi `undefined` frem for en fejl. `?? null` bruger `null`, hvis resultatet er `undefined` eller `null`. Det betyder her “ingen kategori oplyst”.

En filmvisning har altså stadig `event.category === "film_media"` i Firestore. Vi oversætter først værdien, når appen skal bruge den.

## 3. Hvordan husker appen et tryk?

I [App.js](App.js) står der to forskellige slags hukommelse, som React kalder *state*.

```js
const [screen, setScreen] = useState("welcome");
const [selectedCategories, setSelectedCategories] = useState([]);
```

`useState` giver to ting tilbage. Med de firkantede parenteser til venstre giver vi dem hver sit navn. Første navn er den aktuelle værdi. Andet navn er funktionen, vi kalder for at ændre værdien og få React til at beregne skærmens indhold igen.

- `screen` starter som `"welcome"` og bestemmer, hvilken skærm vi ser.
- `selectedCategories` starter som `[]`, en tom liste. Efter to valg kan den være `["music", "film"]`.

Valgene ligger i `App`, fordi den bliver ved med at være aktiv, når velkomstskærmen forsvinder. Hvis valgene kun lå i `WelcomeScreen`, ville den lokale hukommelse forsvinde, når React fjernede skærmen. Vi gemmer ikke valgene på telefonens lager eller i Firestore. En helt ny start giver en tom liste.

```jsx
<WelcomeScreen
  selectedCategories={selectedCategories}
  setSelectedCategories={setSelectedCategories}
  onNext={() => setScreen("app")}
/>
```

Disse tre oplysninger kaldes *props*. Det er værdier eller funktioner, en komponent giver videre til en anden komponent.

- I `selectedCategories={selectedCategories}` er venstre side navnet, som `WelcomeScreen` modtager. Højre side i `{}` er værdien fra `App`. De to navne må gerne være ens.
- `setSelectedCategories` giver velkomstskærmen mulighed for at bede `App` om at opdatere listen.
- `onNext` er en funktion, der skifter skærm. `() =>` betyder her “en funktion uden argumenter”. React får funktionen nu og kalder den senere, når brugeren trykker.

## 4. Hvordan bliver ét kategoriobjekt til én knap?

I [screens/WelcomeScreen.jsx](screens/WelcomeScreen.jsx) gennemgår vi listen med `.map()`. Her er de linjer, der styrer valget, med ikon og styling udeladt.

```jsx
{categories.map((category) => {
  const selected = selectedCategories.includes(category.id);
  return (
    <TouchableOpacity
      key={category.id}
      onPress={() => toggleCategory(category.id)}
    >
      <Text>{category.label}</Text>
      {selected && <Text>✓</Text>}
    </TouchableOpacity>
  );
})}
```

1. `categories.map(...)` kalder en funktion én gang for hvert objekt og samler resultaterne i en ny liste. Her giver fem objekter fem knapper.
2. `(category) => { ... }` er funktionen, der arbejder med ét objekt ad gangen. Når vi er nået til Film, er `category` hele Film-objektet fra afsnit 2.
3. `const selected = selectedCategories.includes(category.id)` regner ud, om netop denne knap skal have et flueben.
4. `return` giver knappen tilbage til `.map()`. `key` hjælper React med at genkende samme knap, når listen vises igen. Det er `onPress`, der håndterer trykket.
5. `onPress={() => toggleCategory(category.id)}` venter på et tryk og kalder så `toggleCategory("film")`. Uden den lille funktion ville `onPress={toggleCategory(category.id)}` kalde funktionen med det samme, mens React bygger knappen.
6. `category.label` viser “Film”. `selected && ...` betyder her, at fluebenet kun vises, når `selected` er `true`. Samme værdi fortæller skærmlæseren, om knappen er markeret.

### Hvad betyder `selectedCategories.includes(category.id)` helt præcist?

Læs det som et ja/nej-spørgsmål. **Findes denne kategoris ID i listen over valgte ID'er?**

```js
// Her har vi valgt Music og Film.
const selectedCategories = ["music", "film"];

selectedCategories.includes("film");       // true
selectedCategories.includes("culture");    // false
selectedCategories.includes("Film");       // false
selectedCategories.includes("film_media"); // false
```

Punktummet i `category.id` henter feltet `id` fra objektet. Punktummet før `includes` giver adgang til en funktion på listen. Parenteserne indeholder den værdi, vi leder efter. `includes` sammenligner hele værdier og skelner mellem store og små bogstaver. Den returnerer enten `true` (ja) eller `false` (nej). Den ændrer intet i listen.

`selected` er et svar, vi kan beregne ud fra listen. Derfor behøver vi ikke ekstra state til hvert flueben.

## 5. Hvad sker der, når vi trykker igen?

`toggleCategory` betyder her “skift mellem valgt og fravalgt”. Funktionen ligger i [WelcomeScreen.jsx](screens/WelcomeScreen.jsx).

```js
function toggleCategory(id) {
  if (selectedCategories.includes(id)) {
    setSelectedCategories(selectedCategories.filter((categoryId) => categoryId !== id));
  } else {
    setSelectedCategories([...selectedCategories, id]);
  }
}
```

- `id` er ID'et på den knap, vi lige har trykket på.
- `if (selectedCategories.includes(id))` spørger, om ID'et allerede er valgt. Hvis ja, skal det ud af listen.
- `.filter(...)` laver en ny liste. For hvert element spørger den, om funktionen i parentesen giver `true`. Kun de elementer, der får et ja, kommer med.
- `categoryId` er det element, vi lige nu undersøger. `id` er stadig knappen, der blev trykket på. `!==` betyder “er forskellig fra”. Vi beholder altså alle andre ID'er.
- `else` kører, når ID'et mangler. I `[...selectedCategories, id]` pakker de tre prikker de eksisterende ID'er ud i en ny liste. Derefter tilføjer vi ID'et fra knappen til sidst.
- I begge tilfælde får `setSelectedCategories` en ny liste. React viser skærmen igen med det nye valg. Vi lader den gamle liste være uændret, så React kan se, at det har fået en ny værdi.

| Tryk | Liste før tryk | Var ID'et valgt? | Ny liste |
|---|---|---|---|
| Music | `[]` | Nej | `["music"]` |
| Film | `["music"]` | Nej | `["music", "film"]` |
| Music igen | `["music", "film"]` | Ja | `["film"]` |

Ved sidste tryk er `id` lig med `"music"`. Først tester vi `"music" !== "music"`, som er falsk. Så tester vi `"film" !== "music"`, som er sandt. Derfor er kun `"film"` tilbage.

## 6. Hvordan kommer valget frem til kortet?

På velkomstskærmen står der følgende i knappen, der fører videre.

```jsx
{selectedCategories.length ? "Explore map" : "Show all events"}
```

`.length` tæller valgene. Udtrykket `betingelse ? A : B` vælger A, hvis betingelsen er sand, ellers B. Her tæller `0` som falsk. Med nul valg står der “Show all events”. Med mindst ét valg står der “Explore map”. Begge tekster sidder på den samme knap med `onPress={onNext}`.

Når vi trykker, kalder `onNext` funktionen fra `App.js`. `setScreen("app")` gør betingelsen `screen === "app"` sand. React viser nu `AppNavigator`, som får listen via `selectedCategories={selectedCategories}`. Listen ligger allerede i `App`, så knappen behøver kun at skifte skærm.

I [navigation/AppNavigator.jsx](navigation/AppNavigator.jsx) er Map den første fane.

```jsx
<Tab.Screen name="Map">
  {() => <DiscoverScreen selectedCategories={selectedCategories} />}
</Tab.Screen>
```

Funktionen mellem de to tags fortæller navigationen, hvad den skal vise for Map. Her kan vi give listen videre til `DiscoverScreen`. Når der står `function DiscoverScreen({ selectedCategories })`, henter de krøllede parenteser netop den værdi ud af de props, som skærmen modtog. Skærmen får kun brug for at læse valgene.

## 7. Hvordan finder vi de rigtige events?

### Først henter vi data

I [screens/DiscoverScreen.jsx](screens/DiscoverScreen.jsx) starter `events` som `[]`. Skærmen bruger `useEffect(..., [])` til at starte hentningen, når skærmen åbnes. Den tomme liste her er en liste over afhængigheder. Den betyder, at en almindelig genvisning af skærmen ikke starter en ny hentning.

```js
const result = await getEvents();
setEvents(result);
```

`await` lader funktionen vente på svaret, mens appen kan vise en indikator. [services/events.js](services/events.js) bruger `getDocs(collection(db, "events"))` til at læse hele samlingen. `snapshot.docs.map(...)` laver hvert Firestore-dokument om til et JavaScript-objekt med ID og data. `setEvents(result)` gemmer listen i skærmens state, så React beregner filteret igen med de hentede events.

I [firestore.rules](firestore.rules) tillader `allow read: if true` alle at læse eventdokumenterne, også gæster. `allow write: if false` holder appens brugere fra at oprette, ændre eller slette dem. Reglerne skal være udgivet i Firebase for at gælde der.

### Så oversætter vi Billettos kategori

I [constants/categories.js](constants/categories.js) står der en funktion, vi allerede havde og nu genbruger til kortet.

```js
export function getCategory(billettoCategory) {
  return (
    categories.find((category) => category.billetto.includes(billettoCategory)) ??
    FALLBACK_CATEGORY
  );
}
```

Når vi kalder `getCategory("film_media")`, sker følgende.

1. `billettoCategory` får værdien `"film_media"`.
2. `.find()` prøver vores kategorier i rækkefølge og stopper ved det første objekt, der passer.
3. For Culture bliver testen `["performing_arts", "community"].includes("film_media")`. Svaret er nej, så søgningen fortsætter.
4. For Film bliver testen `["film_media"].includes("film_media")`. Svaret er ja. `.find()` returnerer hele Film-objektet. Vi kan nu læse `.id` og få `"film"`.
5. Hvis intet passer, returnerer `.find()` værdien `undefined`. Så vælger `??` vores reservekategori `FALLBACK_CATEGORY` med ID `"other"`. Det gælder også, hvis eventets kategori er `null`.

Det forklarer, hvorfor vi fjernede `"film_media"` fra Culture, da vi oprettede Film. Hvis begge kategorier havde værdien, ville `.find()` stoppe ved Culture, fordi den står først.

### Til sidst sammenligner vi med brugerens valg

Her er hele kategorifilteret i [DiscoverScreen.jsx](screens/DiscoverScreen.jsx).

```js
const filteredEvents = events.filter((event) => {
  if (selectedCategories.length === 0) return true;

  const category = getCategory(event.category);
  return selectedCategories.includes(category.id);
});
```

1. `events.filter` går gennem de hentede events. `event` er ét event ad gangen. Den nye liste får navnet `filteredEvents`.
2. `=== 0` spørger, om antallet af valg er præcis nul. Hvis ja, betyder `return true` “behold dette event”. Det afslutter kun testen for det ene event. `.filter()` fortsætter med det næste.
3. Hvis der er valg, oversætter `getCategory(event.category)` Billettos værdi til vores kategoriobjekt.
4. `return selectedCategories.includes(category.id)` afgør, om eventet kommer med. Ét match er nok. Vælger vi Music og Film, får vi musik **eller** film.

Læg mærke til, at vi bruger `.includes()` til to forskellige spørgsmål.

| Hvor? | Hvad spørger vi om? | Eksempel |
|---|---|---|
| I `getCategory` | Hører Billettos værdi til denne appkategori? | `["film_media"].includes("film_media")` |
| På velkomstskærmen og kortet | Har brugeren valgt denne appkategori? | `["film"].includes("film")` |

### Hvad får kortet?

```jsx
<EventMap events={filteredEvents} />
```

`events` til venstre er navnet på den prop, som [EventMap.jsx](components/discover/EventMap.jsx) forventer. `filteredEvents` til højre er den liste, vi sender ind. Kortet gennemgår den med `events.map(...)` og laver en markør for hvert event med både breddegrad og længdegrad.

**Filteret sletter ingen events.** På velkomstskærmen bruger vi `.filter()` til at udelade ét ID fra valgene. På kortskærmen bruger vi `.filter()` til at lave en liste over de events, der skal vises. Begge dele foregår i appens hukommelse.

## 8. Prøv at forklare det for hinanden

Forestil jer disse fire events med gyldige koordinater. Brugeren har valgt `["film", "culture"]`. Dæk de to sidste kolonner til, og prøv selv at forudsige resultatet.

| Eksempel | `event.category` | `getCategory(...).id` | Kommer med? |
|---|---|---|---|
| Dokumentar | `"film_media"` | `"film"` | Ja |
| Teater | `"performing_arts"` | `"culture"` | Ja |
| Jazzkoncert | `"music"` | `"music"` | Nej |
| Event uden kategori | `null` | `"other"` | Nej |

**Hvad sker der, hvis vi fravælger alt?** Alle fire kommer med. Den tomme liste betyder “vis alt”. Det er anderledes end at vælge alle fem knapper, for ingen af knapperne har ID'et `"other"`.

**Hvad hvis vi vælger Outdoors?** Ingen af de fire passer. Skærmen viser “No events in your selected categories.” Hvis selve hentningen i stedet gav en tom liste, står der “No events right now.”

**Kan et event bestå filteret uden at få en markør?** Ja. Hvis dokumentaren mangler koordinater, er den stadig i `filteredEvents`, men kortet springer den over. Beskeden om manglende resultater tæller events i listen, ikke synlige markører.

**Hvordan ville I forklare løsningen på 20 sekunder?**

> Vi har en fælles liste, som bestemmer, hvilke knapper vi viser, og hvilke Billetto-kategorier de dækker. Når jeg vælger Film, husker App ID'et “film”. Kortskærmen henter events fra Firestore og slår hvert event op i listen. En filmvisning har værdien “film_media”, som vi oversætter til “film”. Det ID har jeg valgt, så vi sender filmvisningen videre til kortet.
