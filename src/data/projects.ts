export type Category = "Backend" | "Frontend" | "Fullstack" | "UX";
export const categories: Category[] = [
  "Backend",
  "Frontend",
  "Fullstack",
  "UX",
];
export type CategoryFilter = "Alla" | Category;

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  categories: Category[];
  year: number;
  summary: string;
  description: string;
  role: string;
  features: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  images?: ProjectImage[];
  thumbnail?: ProjectImage;
}

export const projects: Project[] = [
  {
    slug: "biografen-regalia",
    title: "Biografen Regalia",
    categories: ["UX", "Backend", "Frontend", "Fullstack"],
    year: 2026,

    summary:
      "En komplett biografwebbplats med filmvisningar, biljettbokning och administrationsgränssnitt. Utvecklad som ett fullstackprojekt i grupp.",

    description:
      "Biografen Regalia är ett skolprojekt där vi utvecklade en komplett webbapplikation för en fiktiv biograf. Projektet omfattade hela utvecklingsprocessen, från design och prototyper i Figma till frontend, backend och databashantering. Frontend byggdes med React och TypeScript, medan backend utvecklades med Node.js och Express med en MySQL-databas. Mitt huvudsakliga arbete låg inom databashantering i MySQL med DBeaver, utveckling och underhåll av Express-routes samt frontendens hero-sektion och administrationssida. Projektet är publicerat och tillgängligt online.",

    role: "Fullstackutvecklare i projektgrupp: Figma-design, MySQL, Express-routes, hero-sektion och administrationssida",

    features: [
      "Biografwebbplats med presentation av filmer och visningar",
      "Filmvisningar med information om tillgängliga föreställningar",
      "Biljettbokningsflöde med hantering av bokningar",
      "Hantering av tillgängliga platser och biljettkategorier",
      "Användarhantering och autentisering",
      "Administrationssida för biografens administrativa funktioner",
      "Responsivt frontendgränssnitt byggt med React",
      "REST API med Node.js och Express",
      "MySQL-databas med relationsbaserad datamodell",
      "Design och prototyper framtagna i Figma",
    ],

    tech: [
      "Figma",
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "Node.js",
      "Express",
      "MySQL",
      "DBeaver",
      "Bootstrap",
      "React Bootstrap",
      "SCSS",
    ],

    liveUrl: "https://bioregalia.se/",
    repoUrl: "https://github.com/noiralba/Regalia",
    thumbnail: {
      src: "/projects/regalia/thumbnail_regalia.gif",
      alt: "bild på biografen Regalia hero-sektion",
    },
    images: [
      { src: "/projects/regalia/bild1.png", alt: "" },
      { src: "/projects/regalia/bild2.png", alt: "" },
      { src: "/projects/regalia/bild3.png", alt: "" },
      { src: "/projects/regalia/bild4.png", alt: "" },
      { src: "/projects/regalia/bild5.png", alt: "" },
    ],
  },
  {
    slug: "rhythm-game",
    title: "Rhythm Game",
    categories: ["Frontend"],
    year: 2026,
    summary:
      "Ett rytmspel där spelaren ska träffa noter i takt med musiken och samla poäng genom precisa knapptryckningar.",
    description:
      "Ett interaktivt rytmspel byggt med React och TypeScript. Spelet analyserar ljudfiler för att uppskatta låtens BPM och genererar noter som faller i takt med musiken. Spelaren kan välja mellan olika svårighetsgrader, spela med förvalda låtar eller ladda upp egna MP3-filer. Under spelets gång registreras träffsäkerhet, poäng, kombinationer och spelarens hälsa.",
    role: "Ensam utvecklare. Ansvarade för design och implementation av hela applikationen.",
    features: [
      "Spela med förvalda låtar eller ladda upp egna ljudfiler",
      "Analysera ljudfiler med Web Audio API för att uppskatta BPM",
      "Automatisk generering av noter utifrån låtens tempo",
      "Tre svårighetsgrader: Easy, Medium och Hard",
      "Spela med piltangenterna eller genom att klicka på knapparna",
      "Poängsystem med PERFECT-, GOOD- och MISS-bedömningar",
      "Kombinationssystem med poängmultiplikator",
      "Hälsosystem som påverkas av missade noter",
      "Resultatskärm med slutpoäng, högsta kombo och träffstatistik",
      "Möjlighet att spela om eller välja en annan låt",
    ],
    tech: ["React", "TypeScript", "Vite", "SCSS", "Web Audio API"],
    liveUrl: "https://tacokrydda.github.io/rhythm_games_app/",
    repoUrl: "https://github.com/TacoKrydda/rhythm_games_app",
    thumbnail: {
      src: "/projects/rhythm_games_app/rhythm.gif",
      alt: "gif på rhythm_games_app",
    },
    images: [
      {
        src: "projects/rhythm_games_app/rhythm1.png",
        alt: "bild på rhythm_games_app",
      },
      {
        src: "projects/rhythm_games_app/rhythm2.png",
        alt: "bild på rhythm_games_app",
      },
    ],
  },
  {
    slug: "whack-a-mole",
    title: "Whack-a-Mole",
    categories: ["Frontend"],
    year: 2026,
    summary:
      "Ett reaktionsbaserat arkadspel där spelaren ska samla poäng genom att klicka på mål och undvika bomber.",
    description:
      "Ett spel byggt med React och TypeScript där spelaren ska klicka på mål som dyker upp slumpmässigt på en spelplan. Varje träff ger poäng, medan klick på bomber gör att spelaren förlorar ett liv. Spelet pågår i 30 sekunder och spelaren har tre liv. Ju högre poäng spelaren får, desto snabbare dyker nya mål upp.",
    role: "Ensam utvecklare. Ansvarade för design och implementation av hela applikationen.",
    features: [
      "Spelplan med 4 × 4 rutor",
      "Slumpmässig placering av mål och bomber",
      "Poängsystem där varje träff ger 100 poäng",
      "Tre liv som minskar vid träff på en bomb",
      "Nedräkning på 30 sekunder",
      "Ökande speltempo baserat på spelarens poäng",
      "Möjlighet att starta om spelet efter avslutad spelomgång",
    ],
    tech: ["React", "TypeScript", "Vite", "SCSS"],
    liveUrl: "https://tacokrydda.github.io/whack-a-mole_app/",
    repoUrl: "https://github.com/TacoKrydda/whack-a-mole_app",
    thumbnail: {
      src: "/projects/whack-a-mole_app/whack-a-mole.gif",
      alt: "gif på whack-a-mole_app",
    },
    images: [
      {
        src: "projects/whack-a-mole_app/whack-a-mole.png",
        alt: "bild på whack-a-mole_app",
      },
    ],
  },
  {
    slug: "pokemon-explorer",
    title: "Pokémon Explorer",
    categories: ["Frontend"],
    year: 2026,
    summary:
      "En Pokémon-applikation där användaren kan bläddra bland, söka efter och utforska olika Pokémon.",
    description:
      "En applikation byggd med React och TypeScript som hämtar Pokémon-data från PokéAPI. Användaren kan bläddra bland Pokémon i en paginerad lista, söka efter specifika namn och öppna en detaljvy med officiella bilder, typer, längd, vikt och grundstatistik. Applikationen använder TanStack Query för datahämtning och cachning. Sökning, sidnummer och vald Pokémon sparas även i URL:en.",
    role: "Ensam utvecklare. Ansvarade för design och implementation av hela applikationen.",
    features: [
      "Bläddra bland Pokémon i en paginerad lista",
      "Söka efter Pokémon via namn",
      "Visa officiella Pokémon-bilder och information om typer, längd och vikt",
      "Öppna en detaljvy med Pokémonens grundstatistik",
      "Visualisera statistik med hjälp av staplar",
      "Spara sökning, aktuell sida och vald Pokémon i URL:en",
      "Hämta och cacha data med TanStack Query",
    ],
    tech: ["React", "TypeScript", "Vite", "TanStack Query", "SCSS", "PokéAPI"],
    liveUrl: "https://tacokrydda.github.io/pokemon_app/",
    repoUrl: "https://github.com/TacoKrydda/pokemon_app",
    thumbnail: {
      src: "/projects/pokemon_app/pokemon.gif",
      alt: "gif på pokemon_app",
    },
    images: [
      {
        src: "projects/pokemon_app/pokemon1.png",
        alt: "bild på pokemon_app",
      },
      {
        src: "projects/pokemon_app/pokemon2.png",
        alt: "bild på pokemon_app",
      },
    ],
  },
  {
    slug: "baguette-builder",
    title: "Baguette Builder",
    categories: ["Frontend", "UX"],
    year: 2026,
    summary:
      "En interaktiv baguettebyggare där användaren kan välja ingredienser och se priset uppdateras direkt.",
    description:
      "En React-applikation där användaren kan skapa sin egen baguette genom att välja bröd, fyllning, grönsaker och såser. Applikationen visar en visuell förhandsvisning av valda ingredienser, beräknar totalpriset automatiskt och presenterar en sammanfattning innan beställningen bekräftas.",
    role: "Ensam utvecklare. Ansvarade för design och implementation av hela applikationen.",
    features: [
      "Välj mellan olika sorters bröd",
      "Lägg till och ta bort fyllningar, grönsaker och såser",
      "Visuell förhandsvisning som uppdateras utifrån valda ingredienser",
      "Automatisk beräkning av totalpriset",
      "Bekräftelsedialog med sammanfattning av valen",
    ],
    tech: ["React", "TypeScript", "Vite", "SCSS"],
    liveUrl: "https://tacokrydda.github.io/baguettebuilder_app/",
    repoUrl: "https://github.com/TacoKrydda/baguettebuilder_app",
    thumbnail: {
      src: "/projects/baguettebuilder_app/baguette.gif",
      alt: "gif på baguettebuilder_app",
    },
    images: [
      {
        src: "projects/baguettebuilder_app/baguette.png",
        alt: "bild på baguettebuilder_app",
      },
    ],
  },
  {
    slug: "password-generator",
    title: "Password Generator",
    categories: ["Frontend"],
    year: 2026,
    summary:
      "En lösenordsgenerator där användaren kan anpassa längd och välja vilka teckentyper som ska ingå.",
    description:
      "En applikation byggd med React och TypeScript där användaren kan generera anpassade lösenord. Det går att välja lösenordets längd och vilka teckentyper som ska användas. Applikationen visar även en uppskattad lösenordsstyrka och gör det möjligt att kopiera det genererade lösenordet till urklipp.",
    role: "Ensam utvecklare. Ansvarade för design och implementation av hela applikationen.",
    features: [
      "Generera lösenord med en längd mellan 6 och 32 tecken",
      "Välja mellan stora och små bokstäver, siffror och specialtecken",
      "Kopiera genererade lösenord till urklipp",
      "Visa en uppskattning av lösenordets styrka",
      "Använda Web Crypto API för att generera slumpmässiga värden",
    ],
    tech: ["React", "TypeScript", "Vite", "SCSS"],
    liveUrl: "https://tacokrydda.github.io/password_generator_app/",
    repoUrl: "https://github.com/TacoKrydda/password_generator_app",
    thumbnail: {
      src: "/projects/password_generator_app/password_generator.gif",
      alt: "gif på password_generator",
    },
    images: [
      {
        src: "projects/password_generator_app/password_generator.png",
        alt: "bild på password_generator",
      },
    ],
  },
  {
    slug: "digital-clock",
    title: "Digital Clock",
    categories: ["Frontend"],
    year: 2026,

    summary:
      "En digital klocka byggd med React och TypeScript som visar aktuell tid och datum med anpassningsbara visningsinställningar.",

    description:
      "Digital Clock är ett personligt projekt där jag utvecklade en digital klocka med React och TypeScript. Applikationen uppdaterar tiden automatiskt varje sekund och visar aktuellt datum med veckodag, månad och år. Användaren kan växla mellan 12- och 24-timmarsformat samt välja om sekunder ska visas. Projektet använder React hooks för tillståndshantering och uppdatering av klockan, medan gränssnittet är stylat med SCSS.",

    role: "Ensam utvecklare: frontend, funktionalitet och gränssnittsdesign",

    features: [
      "Digital klocka som uppdateras automatiskt varje sekund",
      "Visning av aktuellt datum med veckodag, månad och år",
      "Växla mellan 12- och 24-timmarsformat",
      "Möjlighet att visa eller dölja sekunder",
      "Dynamisk formatering av tid och datum",
      "Anpassad mörk design med röda och guldfärgade detaljer",
      "Anpassad layout för olika skärmstorlekar",
    ],

    tech: ["React", "TypeScript", "Vite", "SCSS", "CSS"],

    repoUrl: "https://github.com/TacoKrydda/digital_clock_app",
    liveUrl: "https://tacokrydda.github.io/digital_clock_app/",
    thumbnail: {
      src: "/projects/digital_clock_app/DigitalClock.gif",
      alt: "gif på klock appen",
    },
  },
  {
    slug: "alexander-app",
    title: "Alexander",
    categories: ["Frontend"],
    year: 2026,

    summary:
      "Ett gemensamt frontendprojekt utvecklat i React och TypeScript inför en LIA-ansökan, med fokus på samarbete, komponentbaserad utveckling och kodintegration.",

    description:
      "Alexander är ett samarbetsprojekt som jag utvecklade tillsammans med en vän inför en LIA-ansökan. Syftet var att visa hur vi kan samarbeta, dela upp utvecklingsarbetet och kombinera våra kunskaper i ett gemensamt projekt. Vi delade upp arbetet mellan oss där jag ansvarade för att utveckla komponenter och sidor samt integrera applikationens olika delar. Min vän arbetade med CSS och tog fram datastrukturen och frågorna. När de olika delarna var färdiga ansvarade jag för att sammanfoga vår kod och se till att komponenterna fungerade tillsammans. Projektet gav oss praktisk erfarenhet av samarbete, kodintegration och gemensam frontendutveckling.",

    role: "Frontendutvecklare i par: komponenter, sidor, kodintegration och sammanfogning av gemensam kod",

    features: [
      "Komponentbaserad frontendarkitektur med React",
      "Återanvändbara komponenter för applikationens olika delar",
      "Separata sidor med TypeScript",
      "Integration av gemensam datastruktur och frågelogik",
      "Sammanfogning och integration av kod från två utvecklare",
      "Gemensam utveckling med uppdelade ansvarsområden",
      "CSS-styling och visuell utformning i samarbete",
    ],

    tech: ["React", "TypeScript", "Vite", "CSS"],

    repoUrl: "https://github.com/Eiswohld/winner_stays_app",
    liveUrl: "https://tacokrydda.github.io/winner_stays_app/",
    thumbnail: {
      src: "/projects/alexander/bild1.png",
      alt: "bild på Alexander quiz",
    },
    images: [
      { src: "projects/alexander/bild1.png", alt: "" },
      { src: "/projects/alexander/bild2.png", alt: "" },
      { src: "/projects/alexander/bild3.png", alt: "" },
    ],
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    categories: ["Frontend"],
    year: 2026,

    summary:
      "Responsiv portfolio byggd med React och TypeScript för att presentera min utvecklarprofil, tekniska kompetenser och personliga projekt.",

    description:
      "Personal Portfolio är en webbapplikation som jag utvecklade för att samla och presentera mina projekt och erfarenheter som utvecklare. Webbplatsen innehåller en personlig presentation, information om mina tekniska inriktningar och en projektdel där besökare kan filtrera projekt efter frontend, backend och fullstack. Varje projekt har en egen detaljsida med beskrivning, funktioner och använda tekniker. Jag har byggt applikationen med React och TypeScript, med fokus på komponentbaserad struktur, återanvändbar data, responsiv design och tillgänglighet.",

    role: "Ensam utvecklare: design, frontend, komponentstruktur, routing och deployment",

    features: [
      "Personlig presentationssida med information om mig och mina kompetenser",
      "Projektöversikt med återanvändbara projektkort",
      "Filtrering av projekt efter Frontend, Backend och Fullstack",
      "Separata detaljsidor för varje projekt med dynamisk routing",
      "Centraliserad projektdata med TypeScript",
      "Responsiv navigering för desktop och mobil",
      "Tillgänglighetsanpassning med tangentbordsnavigering och ARIA-attribut",
      "Lazy loading av projektdetaljsidor",
      "Automatisk deployment till GitHub Pages med GitHub Actions",
    ],

    tech: [
      "React",
      "TypeScript",
      "React Router",
      "Vite",
      "CSS",
      "Git",
      "GitHub Actions",
      "GitHub Pages",
    ],

    repoUrl: "https://github.com/TacoKrydda/tacokrydda.github.io.git",
    thumbnail: {
      src: "/projects/portfolio_app/thumbnail.gif",
      alt: "gif på portfolio sidan",
    },
  },
  {
    slug: "authentication-app",
    title: "Authentication API",
    categories: ["Backend"],
    year: 2026,

    summary:
      "Ett REST API för användarautentisering med säker lösenordshantering, JWT och användaradministration.",

    description:
      "Authentication API är ett backendprojekt byggt med Node.js, Express och TypeScript. API:et hanterar registrering, inloggning och användarkonton med JWT-baserad autentisering. Projektet använder bcryptjs för säker lösenordshashning och SQLite för datalagring. Jag har strukturerat backend enligt MVC-principer med separerade controllers, routes och middleware för att skapa en tydlig och underhållbar kodbas.",

    role: "Ensam utvecklare: backend, API, autentisering och databashantering",

    features: [
      "Registrering och inloggning med JWT-autentisering",
      "Säker lösenordshashning med bcryptjs",
      "Skyddade API-rutter med autentiseringsmiddleware",
      "CRUD-operationer för användarprofiler",
      "Möjlighet att uppdatera e-post och lösenord",
      "Kontrollerad datavalidering för e-post och lösenord",
      "SQLite-databas med better-sqlite3",
      "MVC-inspirerad arkitektur med TypeScript",
    ],

    tech: [
      "Node.js",
      "TypeScript",
      "Express",
      "SQLite",
      "better-sqlite3",
      "JWT",
      "bcryptjs",
    ],

    repoUrl: "https://github.com/TacoKrydda/authentication_app",
  },
  {
    slug: "upload-images-app",
    title: "Upload Images App",
    categories: ["Fullstack"],
    year: 2024,

    summary:
      "Webbapplikation för uppladdning och hantering av bilder, med möjlighet att organisera, beskriva och söka bilder med hjälp av taggar.",

    description:
      "Upload Images App är en webbapplikation som jag utvecklade för att hantera och organisera bilder. Användare kan ladda upp flera bilder samtidigt, lägga till beskrivningar och kategorisera dem med taggar. Applikationen har ett bildgalleri, en detaljvy och funktioner för att söka efter bilder baserat på valda taggar. Jag byggde projektet med ASP.NET Core MVC och Entity Framework Core, med en separat servicelösning för bildhantering och databasoperationer.",

    role: "Ensam utvecklare: frontend, backend, bildhantering och databasintegration",

    features: [
      "Ladda upp flera bilder samtidigt",
      "Lägga till beskrivningar och flera taggar till bilder",
      "Bildgalleri för att visa uppladdade bilder",
      "Detaljvy med bildinformation, taggar och uppladdningsdatum",
      "Söka och filtrera bilder baserat på taggar",
      "Dynamiska taggförslag vid sökning",
      "Redigera bildbeskrivningar och taggar",
      "Ta bort bilder och tillhörande filer från servern",
      "Many-to-many-relation mellan bilder och taggar med Entity Framework Core",
    ],

    tech: [
      "C#",
      ".NET 8",
      "ASP.NET Core MVC",
      "Entity Framework Core",
      "SQL Server",
      "Razor Views",
      "Bootstrap",
      "Select2",
    ],

    repoUrl: "https://github.com/TacoKrydda/UploadImagesApp",
    thumbnail: {
      src: "/projects/upload-images-app/bild3.png",
      alt: "bild på när man laddar upp en bild",
    },
    images: [
      { src: "/projects/upload-images-app/bild1.png", alt: "" },
      { src: "/projects/upload-images-app/bild2.png", alt: "" },
      { src: "/projects/upload-images-app/bild3.png", alt: "" },
    ],
  },
  {
    slug: "e-commerce-app",
    title: "E-commerce App",
    categories: ["Fullstack"],
    year: 2025,

    summary:
      "En e-handelsplattform för kläder med React-baserat gränssnitt och ASP.NET Core Web API för produkt-, lager- och orderhantering.",

    description:
      "E-commerce App är ett större personligt projekt som jag utvecklade på fritiden under 2025. Målet var att bygga en komplett e-handelsplattform med produktkatalog, filtrering, produktvarianter och kundvagn. Jag byggde frontend med React och TypeScript samt backend med C# och ASP.NET Core Web API. Projektet innehåller även en separat klassbiblioteksstruktur med Entity Framework Core, DTO:er och servicelager för att hantera data och affärslogik. Projektets omfattning växte dock mer än planerat och utvecklingen avslutades i förtid innan hela köpresan och autentiseringen hann implementeras.",

    role: "Ensam utvecklare: frontend, backend, API-design, databashantering och arkitektur",

    features: [
      "Produktkatalog med produktdetaljer och bildvisning",
      "Produktvarianter baserade på färg och storlek",
      "Filtreringsgränssnitt för produkter",
      "Kundvagn med möjlighet att ändra antal och ta bort produkter",
      "Responsiv navigering för desktop och mobil",
      "REST API för produkter, varumärken, kategorier och lager",
      "Backendfunktioner för kunder, kundvagn och orderhantering",
      "Databashantering med Entity Framework Core och SQL Server",
      "Separata DTO:er, servicelager och interfaces",
      "AutoMapper för objektmappning",
    ],

    tech: [
      "React",
      "TypeScript",
      "React Router",
      "Axios",
      "CSS Modules",
      "C#",
      ".NET 8",
      "ASP.NET Core Web API",
      "Entity Framework Core",
      "SQL Server",
      "AutoMapper",
      "Swagger",
    ],

    repoUrl: "https://github.com/TacoKrydda/E-commerceApp",
    thumbnail: {
      src: "/projects/E-commerceApp/bild1.png",
      alt: "bild på webbshopen",
    },
    images: [
      { src: "/projects/E-commerceApp/bild1.png", alt: "" },
      { src: "/projects/E-commerceApp/bild2.png", alt: "" },
      { src: "/projects/E-commerceApp/bild3.png", alt: "" },
    ],
  },
];

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
