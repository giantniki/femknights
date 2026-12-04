import type { Block, IncludedGroup, Reward } from "./content";
import { IMG, VIDEO } from "./content";
import * as en from "./content";

/**
 * ─────────────────────────────────────────────────────────────
 *  DUTCH COPY — the same shape as content.tsx, served under /nl.
 *  Titles, statements, slogans and room names stay in English
 *  (Niki: "Titels / statements may stay in english"). Everything
 *  else is Dutch, informal ("je"): it is mostly read by family.
 *  In running text "knight" is "ridder"; names such as Knight
 *  Academy and Knight Discovery Session stay as they are.
 *
 *  Numbers, pictures and films come from content.tsx, so a change
 *  there (money raised, a new photo) lands in both languages.
 * ─────────────────────────────────────────────────────────────
 */

export { IMG, VIDEO, LOGO, KNIGHTS, CONTACT } from "./content";

export const CAMPAIGN = {
  ...en.CAMPAIGN,
  venue: "KOIK Contemporary, Mexico-Stad",
  opens: "6 maart 2027",
  callToAction: "Word een mede-ridder",
};

export const DONORBOX = {
  ...en.DONORBOX,
  language: "nl",
};

/** Slogans stay English. */
export const SLOGANS = en.SLOGANS;

export const DIANA_RINGS = [
  { label: "blanco", href: "/rewards/open-field" },
  { label: "€750,-", href: "/rewards/round-table" },
  { label: "€250,-", href: "/rewards/dressing-room" },
  { label: "€50,-", href: "/rewards/class-room" },
  { label: "beloningen", href: "/rewards" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Mijn verhaal", href: "/story" },
  { label: "De tentoonstelling", href: "/exhibition" },
  { label: "Beloningen", href: "/rewards" },
  { label: "Knight Academy", href: "/academy" },
  { label: "Waar het geld heen gaat", href: "/where-the-money-goes" },
  { label: "Doneer", href: "/donate" },
];

/** ─── Reward tiers ─── */

const FROM_CLASSROOM: IncludedGroup = {
  group: "Uit The Class Room",
  items: [
    "8 Knight Teachings: live in Nederland, live in Mexico-Stad en online",
    "Founding Member van de Knight Academy",
    "Je mag iemand meenemen",
  ],
};

const FROM_DRESSING_ROOM: IncludedGroup = {
  group: "Uit The Dressing Room",
  items: [
    "Eén 1-op-1 Knight Discovery Session van 90 minuten, online of in het echt",
    "Een persoonlijke samenvatting van wat er bovenkwam, om te houden",
  ],
};

const ROUND_TABLE_ITEMS = [
  "Eén plek aan een Round Table: Mexico-Stad of Nederland",
  "Diner, ritueel en je ridderslag",
  "Je relikwie, je gelofte en je geheime missie",
];

const FROM_ROUND_TABLE: IncludedGroup = {
  group: "Uit The Round Table",
  items: ROUND_TABLE_ITEMS,
};

/** The doorway names stay English, like titles; the explanations are Dutch. */
export const SEVEN_DOORWAYS = [
  {
    name: "The calling",
    body: "De trek naar iets wat je niet helemaal kunt uitleggen, en wat je niet kleiner maakt om het geloofwaardiger te laten klinken.",
  },
  {
    name: "Devotion",
    body: "Een banier waar je meer van houdt dan van je zwaard.",
  },
  {
    name: "Conviction",
    body: "Geen idee. Iets wat je leeft, en wat de situaties om je heen begint te vormen.",
  },
  {
    name: "The dressing room",
    body: "De plek voor transformatie en ritueel. Je voorbereiden op het volgende niveau. Je voorbereiden op het ongemakkelijke.",
  },
  {
    name: "The armour",
    body: "Wat je beschermt, en wat het onmogelijk maakt zolang het dat doet.",
  },
  {
    name: "The sword",
    body: "Het deel van jou dat al scherp is, of je het nu al gebruikt hebt of niet.",
  },
  {
    name: "Horse, banners and symbols",
    body: "De zichtbare tekens die een missie verder dragen dan je haar alleen kunt dragen.",
  },
];

export const REWARDS: Reward[] = [
  {
    id: "class-room",
    slug: "class-room",
    name: "The Class Room",
    price: "€50,- of meer",
    min: 50,
    tagline: "Some of us were never made for a small life.",
    body: "Onbeperkt toegang tot het klaslokaal waarin ik mijn diepste lessen over ridderschap geef. Allemaal, terwijl ik ze maak: het onderzoek, de rituelen, het proces, live.",
    perks: [
      "Founding Member van de Knight Academy",
      "8 Knight Teachings, live terwijl ze gebeuren",
      "Deel van een traditie: jouw naam in het werk",
    ],
    rings: 2,
    filledCenter: false,
    cta: "Doe mee als founding member",
    detail: {
      thanks:
        "Als GROOT dankjewel voor je gulheid open ik de deuren naar mijn diepste lessen over ridderschap. Zie dit als je uitnodiging om samen te komen, te leren, vragen te stellen, uit te spreken waar je in gelooft en mee te maken wat er mogelijk wordt als we elkaar serieus durven te nemen.",
      image: IMG.classroom,
      video: VIDEO.classroom,
      doorwaysImage: {
        src: IMG.doorwaysMap,
        alt: "Van de kleedkamer naar het slagveld: de roeping, toewijding, de gelofte, overtuiging, volharding, banieren, paard, harnas en zwaard",
      },
      statement: "Some of us were never made for a small life.",
      lead: "Een klaslokaal in vrouwelijk ridderschap. Een plek om moed, toewijding, overtuiging en een heel bijzonder soort kracht te bestuderen.",
      intro: [
        "Voor de nieuwsgierigen.\nVoor de leerlingen.\nVoor wie de roep voelt.\nVoor de toekomstige ridders.",
        "Elke revolutie heeft haar eerste gelovigen. Jij bent een van de onze.",
      ],
      reframe: {
        title: "Imagine the most extraordinary women in history were your teachers",
        paras: [
          "Het hele jaar volgde één vraag me overal: wat als we de vrouwen die een episch leven leidden echt zouden bestuderen, en van ze zouden leren?",
          "In deze ruimte geef ik je de meest bijzondere, verbluffende dingen door die ik over vrouwelijk ridderschap heb gevonden, na een jaar van totale obsessie. Geïnspireerd. Geactiveerd. Niets aan mij is nog hetzelfde.",
          "Ik moet dit delen. En ik beloof je: het is het kleurrijkste, krachtigste klaslokaal waar je ooit in hebt gezeten. Niet als geschiedenis. Als praktijk.",
          "Het is een klaslokaal voor mensen die al vermoeden dat ze niet gemaakt zijn voor een klein leven. En mijn wens is dat het jou net zo inspireert om groots te worden als het mij deed.",
        ],
      },
      forYouIf: {
        title: "Dit is voor jou als…",
        items: [
          "Je houdt van verhalen over epische vrouwen, en je wilt weten waarom ik al een jaar geobsedeerd ben door één van hen",
          "Je bent benieuwd wat er echt onder de mythe zit: de roeping, de overtuiging, de banier, het zwaard",
          "Je wilt leiden, en je zoekt een nieuw harnas, een nieuwe banier, een nieuw paard",
          "Je bent klaar voor een toegewijdere relatie met je eigen roeping",
          "Een deel van jou weet het al: dit is geen klein leven",
        ],
      },
      story: {
        title: "Mijn verhaal",
        quote:
          "De Knight Teachings zijn geboren op mijn veertigste verjaardag. Ik nodigde mijn mensen in Mexico uit voor een ander soort avond. Een ronde tafel, gewijd aan vrouwelijk ridderschap.",
        paras: [
          "Ik had niet gepland om les te geven. Ik begon gewoon te vertellen over de vrouwen die ik niet kon ophouden te bestuderen. Jeanne d'Arc, natuurlijk. Maar ook Jane Goodall. Frida Kahlo. Björk. Pippi Langkous. Prinses Leia.",
          "Lesgeven was zo leuk. Van de gesprekken daarna genoot ik nog meer.",
          "Zeshonderd jaar geleden liep een meisje van zeventien, zonder titel, zonder leger, zonder opleiding, een koninklijk hof binnen en vertelde een koning dat ze gestuurd was om hem te kronen. Ze had nog nooit in woede een zwaard vastgehouden. Binnen een jaar had ze een honderdjarige oorlog gekeerd. Niet met geweld, maar met overtuiging, een banier waar ze meer van hield dan van haar zwaard, en een aanwezigheid die geharde generaals naast haar deed knielen voor de slag.",
          "Jeanne d'Arc is voor mij geen sprookje. Ze is het bewijs. Bewijs van wat er gebeurt als een vrouw gehoor geeft aan een roeping die ze niet helemaal kan uitleggen, en weigert die kleiner te maken zodat anderen haar makkelijker kunnen geloven.",
          "Terwijl ik haar en de anderen bestudeerde, besefte ik dat ik te veel verhalen had om voor mezelf te houden. Dus bouwde ik er een model van. Zeven deuren, geleend van levens die allesbehalve klein waren, en die bijna iedereen blijken te passen.",
          "Toen bouwde ik een ruimte om het in te onderwijzen. Geen geschiedenisles. Een levende praktijk. En je bent super welkom om mee te doen.",
        ],
      },
      doorways: SEVEN_DOORWAYS,
      included: {
        title: "Wat je krijgt",
        groups: [
          {
            group: "The Class Room",
            items: [
              "8 bijzondere lessen",
              "1 live sessie in Nederland, 1 live sessie in Mexico-Stad, 6 online",
              "Bij elke les kies je je ridder: ik heb een geweldige riddercatalogus",
              "Founding Member van de Knight Academy",
              "Je mag iemand meenemen die een klaslokaal rond vrouwelijk ridderschap zou waarderen",
            ],
          },
        ],
      },
      howItWorks: [
        "Doneer",
        "Kom erbij in het klaslokaal",
        "Kies je ridder",
        "Leer: soms online, soms live",
      ],
      investment: {
        title: "De investering",
        line: "€50,- of meer.",
        note: "Eenmalig, of maandelijks.",
      },
      proof: {
        quote:
          "The female knight night. So inspiring! Creative soul. Happy birthday big sister.",
        cite: "Ana Corredoyra",
      },
      close: {
        lines: [
          "You no longer have to figure it out alone.",
          "Choose your knight.",
        ],
        cta: "Kom erbij in het klaslokaal",
      },
    },
  },
  {
    id: "dressing-room",
    slug: "dressing-room",
    name: "The Dressing Room",
    price: "€250,- of meer",
    min: 250,
    tagline: "Meet the knight already standing in you.",
    body: "Een 1-op-1 Knight Discovery Session. Negentig minuten om je eigen innerlijke ridder te ontdekken: je roeping, je harnas, je zwaard, je banier, en de rituelen die ze dragen.",
    perks: [
      "Alles uit The Class Room",
      "1-op-1 sessie van 90 minuten (online of in het echt)",
      "Een persoonlijke samenvatting, om te houden",
    ],
    rings: 2,
    filledCenter: true,
    cta: "Boek je Knight Discovery Session",
    detail: {
      thanks:
        "Als GROOT dankjewel voor je donatie benoem ik je tot Founding Member van de Knight Academy, en nodig ik je uit in de CLASS ROOM en de DRESSING ROOM voor een 1-op-1 Knight Discovery Session.",
      image: IMG.mirror,
      video: VIDEO.dressingRoom,
      statement: "Some call it personal branding. I call it meeting your knight.",
      lead: "Eén heldere spiegel. Eén scherp zwaard. Eén eerlijke gids. Negentig minuten, en je kunt haar niet meer niet zien.",
      reframe: {
        title: "The dressing room is where we rehearse the future.",
        paras: [
          "Geen persoonlijkheidstest. Geen visionboard.",
          "Negentig minuten waarin ik je lees zoals ik een blauwdruk lees: snel, precies, ongemakkelijk raak. Wat eruit komt is geen advies. Het is de ridder die al in je staat, alleen niet langer onzichtbaar voor jezelf.",
        ],
      },
      forYouIf: {
        title: "Dit is voor jou als…",
        items: [
          "Je hebt een roeping die nog half gevormd is, en je bent het zat om die alleen te dragen",
          "Je wilt een spiegel die scherp genoeg is om je echt iets te laten zien",
          "Je hebt helderheid nodig voor een fotoshoot, een lancering, een verjaardag, een lastig gesprek met je baas",
          "Je ontdekt liever de ridder die al in je staat dan dat je er een vanaf nul bouwt",
          "Je vertrouwt een blauwdruk meer dan een werkboek",
          "Je wilt dat je beste ideeën in de kamer komen, niet drie weken later onder de douche",
        ],
      },
      story: {
        title: "Het verhaal",
        paras: [
          "Ik lees al vijftien jaar blauwdrukken. Van merken, campagnes, mensen. Ik zie wat sterk is, wat ontbreekt, wat klaar is om te groeien: snel, bijna voordat ik het wil.",
          "Vroeger leende ik dat instinct uit aan de missies van anderen. Vijftien jaar lang bouwde ik werelden voor merken, voor klanten, voor zaken die niet de mijne waren. Het leerde me alles over hoe je een idee zijn volle vorm geeft. Het liet me ook verstoppen. Achter een klant kon ik verdwijnen in het werk. Achter mijn eigen naam kan dat niet.",
          "De Knight Discovery Session is hetzelfde instinct, gericht op jou in plaats van op een merk. En voor het eerst ook op mij, zonder een klant tussen ons in.",
          "We gaan zitten en gaan meteen naar wat ertoe doet: je roeping. Je overtuiging. Je vlaggen en je banier. Je harnas, je zwaard, je rituelen. Jij brengt je roeping mee, half gevormd. Ik breng het lezen van blauwdrukken mee. In negentig minuten bouwen we geen ridder vanaf nul. We ontdekken de ridder die al in je staat.",
          "Ik begeleid. Ik stel de vragen die niemand anders stelt. Samen rijden we het veld van onbegrensde mogelijkheden in. Alles wat er in die kamer bovenkomt, is van jou.",
        ],
      },
      walkAway: {
        title: "Wat je meeneemt",
        paras: [
          "Helderheid. Een banier. Een scherper zelfbeeld. Een naam. Een richting. Een ritueel. Een kleur die ineens vanzelfsprekend is. Of gewoon de stille zekerheid dat je weet welke ridder je bent.",
          "Het kan het moodboard worden voor je volgende shoot. Het idee achter je volgende verjaardag. De aanscherping die je nodig hebt voordat je die kamer binnenloopt.",
          "Gooi er een munt in. Laat de verbeeldingsmachine draaien.",
        ],
      },
      included: {
        title: "Wat je krijgt",
        intro:
          "Je stapt de Dressing Room in met ook volledige toegang tot de Class Room: niets staat hier op zichzelf.",
        groups: [
          FROM_CLASSROOM,
          {
            group: "Plus The Dressing Room zelf",
            items: [
              "Eén 1-op-1 Knight Discovery Session van 90 minuten, online of in het echt",
              "Vooraf een korte vragenlijst, zodat we al warm beginnen",
              "Een persoonlijke samenvatting van wat er bovenkwam, om te houden",
            ],
          },
        ],
      },
      howItWorks: [
        "Doneer",
        "Boek je sessie",
        "Vul een korte vragenlijst in",
        "Sessie van 90 minuten",
        "Ontvang je samenvatting",
      ],
      investment: {
        title: "De investering",
        line: "€250,- of meer.",
      },
      close: {
        lines: ["Once you see your knight, you don't unsee her."],
        cta: "Boek de Dressing Room",
      },
    },
  },
  {
    id: "round-table",
    slug: "round-table",
    name: "The Round Table",
    price: "€750,- of meer",
    min: 750,
    presets: [750, 950, 1250],
    tagline: "A table set for giants.",
    body: "Een plek aan de ronde tafel. Twee Knight Nights, twee landen, twee soorten kracht: waar de krachtigste waarheden over vrouwelijk ridderschap hardop gedeeld worden.",
    perks: [
      "Alles uit de kamers hiervoor",
      "Een gereserveerde plek: Mexico-Stad of Nederland",
      "Een artistieke inwijding in het ridderschap",
    ],
    rings: 3,
    filledCenter: true,
    cta: "Reserveer je plek",
    detail: {
      thanks:
        "Als dankjewel voor je gulheid reserveer ik een plek voor je aan de Round Table, waar we samenkomen om onze stoutste ambities te delen, getuige te zijn van elkaars groei en de kunst van het ridderschap hardop door te geven.\nJe plek wacht op je.",
      image: IMG.table,
      video: VIDEO.roundTable,
      statement: "Once a season, we gather.",
      lead: "Eens per seizoen wordt er een tafel gedekt voor reuzen.",
      intro: [
        "Niet de beroemden, de onverschrokkenen of de bijzonder langen. Een reus is iedereen die bereid is de ruimte in te nemen die haar of zijn leven vraagt. Sommigen komen met een volledig gevormd visioen. Anderen met een gedachte die ze nog nooit hardop durfden te zeggen.",
        "In één nacht word je gevoed, uitgedaagd en tot ridder geslagen, met getuigen erbij. Daarna word je teruggestuurd je leven in, met een missie.",
      ],
      reframe: {
        title: "Not a dinner you attend. A night you enter.",
        paras: [
          "Er is een leven dat er van buiten volkomen fatsoenlijk uitziet.\nEn dan is er het leven dat van binnen blijft kloppen. Dat met de buitensporige ambitie, het onhandige verlangen, het onmogelijke idee. De versie van jou die weigert kleiner te worden alleen omdat de kamer zo gebouwd is.",
          "Voor die versie van jou hebben we deze avond gemaakt.",
          "Elke bijeenkomst is een levend kunstwerk. Een geheime ceremonie waar het heilige het belachelijke ontmoet, schoonheid flirt met het groteske, en iedere gast zowel de kunstenaar als het meesterwerk is. Verwacht barokke overdaad, punkroyalty, mythologische glamour en een vleugje prachtige absurditeit. Onmogelijke bloemen, vreemde rituelen, onverwachte bekentenissen, en een feestmaal voor de mensen die van plan zijn het verhaal te herschrijven.",
          "We verzamelen ons rond een tafel zonder hoofd, want niemand komt hier om te knielen. Macht mag parels dragen, een harnas, zijde, pailletten, of iets waar je geen naam voor hebt.",
          "Je bent lang genoeg behapbaar geweest. Laat de kamer zich voor één nacht aan jou aanpassen.",
          "Niet krimpen. Geen valse bescheidenheid. Niet doen alsof je niet wilt wat je wilt.",
        ],
      },
      forYouIf: {
        title: "Dit is voor jou als…",
        items: [
          "Het gewone leven soms voelt als een decor ontworpen door iemand zonder gevoel voor kleur",
          "Je wilt dat je leven een kunstwerk wordt",
          "Je een ambitie hebt die buitensporig klinkt als je hem hardop zegt",
          "Je van tafel wilt gaan met vuur onder je kont",
          "Je gezien wilt worden terwijl je groeit, niet alleen applaus wilt als je er bent",
          "Je jezelf wilt omringen met mensen die je wereld groter, vreemder en levendiger maken",
        ],
      },
      story: {
        title: "Het verhaal",
        quote:
          "Voordat de nacht eindigt, schrijft de tafel samen haar cheer: een strijdkreet, een toost en een preek, één keer uitgesproken, door iedereen.",
        quoteAfter: true,
        paras: [
          "Ik heb er altijd van gedroomd omringd te zijn door buitengewone mensen. Reuzen in alle maten. Mensen die volledig bereid zijn niet klein te blijven. Het soort gezelschap waarna je geïnspireerd, verbonden en een beetje dapperder bent dan toen je binnenkwam.",
          "Dus besloot ik de avond van mijn dromen te maken. Een avond van onberispelijke ceremonie, gewijd aan de gevaarlijke kunst van je niet gedragen. Een geheime bijeenkomst waar we tot ridder worden geslagen, gevoed, uitgedaagd en verbonden aan een missie die ons anders de wereld in stuurt.",
          "Een plek waar het buitengewone besmettelijk wordt.",
          "Jij hielp deze wereld tot leven te brengen. En ik wil je erin.",
        ],
      },
      sections: [
        {
          paras: [
            "Hier hoeft ambitie zich niet te vermommen als bescheidenheid. We spreken uit wat we geleerd hebben te fluisteren, vieren de versies van onszelf die we geleerd hebben te redigeren, en maken ruimte voor de persoon die we nog niet durfden te worden.",
          ],
        },
        {
          title: "Your first night as a knight",
          paras: [
            <>
              Ergens tussen het feestmaal en middernacht gaat er een bel en
              wordt het stil in de kamer. Er wordt je één vraag gesteld:{" "}
              <em>
                waar ben je bereid voor te staan, ook als het je iets kost?
              </em>{" "}
              Je mag hardop antwoorden of het voor jezelf houden. Dan stap je
              naar voren, en het zwaard raakt je schouders, waar iedereen aan
              tafel bij is.
            </>,
          ],
        },
        {
          title: "Then you leave carrying a mission.",
          paras: [
            "Een geheime opdracht. Een stukje van de nacht dat van jou is, en nu iets van je vraagt. Je neemt het mee naar huis met je gelofte, een relikwie van de nacht, en een bondgenoot die je het hoorde zeggen en je eraan zal houden. Volgend seizoen wordt de tafel opnieuw gedekt. Dan kom je terug en vertel je ons wat er gebeurde.",
          ],
        },
        {
          title: "De eerste twee tafels",
          paras: [
            <>
              <strong>Mexico-Stad · 5 maart.</strong> De avond voordat de
              tentoonstelling opent, achter een gesloten deur. De volgende
              ochtend loop je de tentoonstelling binnen, al ridder.
            </>,
            <>
              <strong>Nederland · nog te bepalen.</strong> Met iemand erbij die
              officieel tot ridder is geslagen, met zwaard en al.
            </>,
          ],
        },
      ],
      included: {
        title: "Wat je krijgt",
        groups: [
          FROM_CLASSROOM,
          FROM_DRESSING_ROOM,
          { group: "Plus The Round Table", items: ROUND_TABLE_ITEMS },
        ],
      },
      howItWorks: [
        "Doneer",
        "Kies je tafel",
        "Ontvang je verzegelde uitnodiging",
        "Neem je plaats in",
      ],
      howItWorksNote: "Het aantal plekken per tafel is beperkt. Reiskosten zijn niet inbegrepen.",
      investment: {
        title: "De investering",
        line: "€750,- of meer.",
      },
      close: {
        lines: ["The world can keep its rules.", "We have a table to return to."],
        cta: "Schuif aan bij de riddertafel",
      },
    },
  },
  {
    id: "open-field",
    slug: "open-field",
    name: "The Open Field",
    price: "Noem je bedrag",
    min: 5,
    allowBlank: true,
    tagline: "Where the blank cheque lives.",
    body: "Geen bedrag nodig. Alleen het lef om me er een te geven, en te zien wat ik je teruggeef. Laat je het leeg, dan zie ik het als de blanco cheque en geven we de beloning samen vorm.",
    perks: [
      "Alles uit alle drie de kamers",
      "Een persoonlijk gesprek over wat ik voor je kan bouwen",
      "Een beloning die past bij wat jij durfde",
    ],
    rings: 1,
    filledCenter: false,
    cta: "Ga de uitdaging aan",
    detail: {
      thanks:
        "Ik daag je uit me te vertrouwen. Schrijf de cheque, of laat hem leeg als blanco cheque. Hoe dan ook neem ik contact met je op en bepalen we samen wat je terugkrijgt.",
      image: IMG.nikiSword,
      statement: "I dare you to trust me.",
      lead: "Geen bedrag nodig. Alleen het lef om me er een te geven, en te zien wat ik je teruggeef.",
      reframe: {
        title: "A reward I haven’t invented yet",
        paras: [
          "Geen donatie. Een uitdaging.",
          "Schrijf de cheque. Ik ga erop in, niet in euro's, maar in verbeelding. Wat je ook inlegt, ik geef je iets terug dat alleen voor jou gemaakt is, en net zo groots.",
          "Vul je niets in, dan zie ik het als de blanco cheque: een getekende cheque waarop het bedrag openstaat. Figuurlijk geeft die iemand onbeperkte vrijheid, zeggenschap of middelen om te doen wat nodig is om een doel te bereiken. Een bijzondere betrokkenheid. Ik help je bepalen wat je doneert, en samen maken we een krachtig voorstel voor een beloning op maat.",
        ],
      },
      forYouIf: {
        title: "Dit is voor jou als…",
        items: [
          "Je liever durft dan beslist: je vertrouwt me het bedrag toe in plaats van erover te onderhandelen",
          "Je beantwoord wilt worden, niet bedankt: een gebaar van deze omvang verdient een gebaar terug",
          "Je een probleem, een ruimte, een team of een vraag hebt, en benieuwd bent wat een ridder ermee zou doen",
          "Dit ergens persoonlijk resoneert, en je niet helemaal kunt uitleggen waarom",
          "Je de Class Room, de Dressing Room en de Round Table hebt gelezen, en geen van allen ver genoeg gaat",
        ],
      },
      story: {
        title: "Het verhaal",
        paras: [
          "Vijftien jaar lang leende ik mijn naam aan de missies van anderen. Dit jaar vraag ik voor het eerst aan mensen om die van hen aan de mijne te lenen.",
          "Drie kamers vragen je naar mij toe te komen. The Open Field vraagt iets gedurfders: laat me zien hoeveel je me vertrouwt, en ik laat je zien wat dat vertrouwen waard is.",
          "Dit is de uitdaging, gewoon gezegd. Jij schrijft de cheque: het bedrag is aan jou, niet aan mij om te vragen. Na je gebaar neem ik contact met je op. Samen onderzoeken we wat ik je kan teruggeven.",
          "Ik weet nog niet wat het wordt. Het kan alles zijn. Een probleem, opgelost. Een nieuw idee, vanaf nul gebouwd. Een ritueel, alleen voor jou ontworpen. Het enige wat ik kan beloven: het zit vol verbeelding, kracht en magie.",
          "Dat is geen slag om de arm. Dat is het aanbod.",
        ],
      },
      included: {
        title: "Wat je krijgt",
        intro:
          "The Open Field bevat alles uit de drie kamers ervoor, plus een beloning die ik nog niet heb bedacht, omdat ik die niet alleen kan bedenken. Hij wordt gemaakt om te passen bij wat jij durfde.",
        groups: [
          FROM_CLASSROOM,
          FROM_DRESSING_ROOM,
          FROM_ROUND_TABLE,
          {
            group: "Plus The Open Field zelf",
            items: [
              "Een persoonlijk gesprek met mij, na je gebaar, om te onderzoeken wat ik voor je kan bouwen",
              "Een beloning die past bij je vertrouwen: een opgelost probleem, een nieuw idee, een ritueel alleen voor jou, of iets waar we allebei nog geen naam voor hebben",
              "Direct en doorlopend contact met mij terwijl dit werk gemaakt wordt",
            ],
          },
        ],
      },
      howItWorks: [
        "Ga de uitdaging aan: noem je bedrag, of laat het leeg",
        "Ik neem contact met je op",
        "Samen bepalen we wat je terugkrijgt",
      ],
      investment: {
        title: "De investering",
        line: "Noem je bedrag. Dat is de uitdaging.",
        note: "Laat het bedrag leeg en ik zie het als de blanco cheque.",
      },
      proof: {
        quote:
          "Niki is een notenkraker. Geef haar een uitdaging zo groot als een kokosnoot en ze kraakt hem met precisie. Ze maakt hem open en verandert wat erin zit in iets onverwacht briljants.",
        cite: "Nino Schöningh, CEO Toffey",
      },
      close: {
        lines: [
          "You dare me with a number.",
          "I dare you back with everything I have.",
        ],
        cta: "Ga de uitdaging aan",
      },
    },
  },
];

export const rewardBySlug = (slug: string) =>
  REWARDS.find((r) => r.slug === slug) ?? null;

/* ───────────────────────── HOME ───────────────────────── */

export const HOME_TOPLINE =
  "Mijn eerste solotentoonstelling · Opening 6 maart 2027 · Mexico-Stad";

export const HOME_SHOUT = en.HOME_SHOUT;

export const HOME_INTRO_1 = [
  <>
    Dit jaar word ik ridder.
    <br />
    Geen kostuum. Een roeping.
  </>,
  <>
    Vijftien jaar lang bouwde ik de werelden van anderen. Nu bouw ik mijn
    eigen: de kamer waar een vrouwelijke ridder zich voorbereidt op waar ze
    voor is gekomen. Waar ze bang is, zichzelf bij elkaar raapt en kiest wat ze
    meedraagt. En waar ze daarna het harnas weer neerlegt.
  </>,
  <>
    Acht makers. Acht nieuwe werken. Eén kamer.
    <br />
    Opening bij KOIK Contemporary, Mexico-Stad.
  </>,
  <>
    Ik haal €25.000 op om het goed te bouwen.
    <br />
    Niet om toestemming te vragen. Om de kamer te bouwen.
  </>,
];

export const HOME_ACTIONS = {
  primary: { label: "Word een mede-ridder", href: "/donate" },
  secondary: { label: "Stap de kleedkamer in", href: "/exhibition" },
};

export const HOME_SCALE_LINE = en.HOME_SCALE_LINE;

export const HOME_INTRO_2 = en.HOME_INTRO_2;

export const HOME_STORY: Block[] = [
  { type: "kicker", text: "Mijn verhaal" },
  {
    type: "lead",
    node: (
      <>
        2025 was het zwaarste jaar van mijn leven. Mijn lichaam stortte in. Mijn
        geest volgde. Ik had Toffey losgelaten, het bedrijf dat ik vanaf nul had
        opgebouwd. Human Rights Tattoo, tien jaar van mijn leven. Mijn inkomen,
        mijn identiteit, en de persoon die ik dacht te moeten zijn. Alles vroeg
        me om te stoppen.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Dus stopte ik. En in het donker ging ik op zoek naar een nieuwe bron van
        kracht. Ik vond die in een meisje van zeventien dat een koninklijk hof
        binnenliep en een koning vertelde waarvoor ze gekomen was.
      </>
    ),
  },
  {
    type: "expandable",
    label: "Lees het hele verhaal",
    blocks: [
      {
        type: "p",
        node: <>Jeanne d&rsquo;Arc. Geen titel. Geen opleiding. Geen eigen leger.</>,
      },
      {
        type: "p",
        node: (
          <>
            Wat me raakte was niet het heldenverhaal. Het was haar radicale
            innerlijke overtuiging. Ze geloofde zichzelf voordat iemand anders
            dat deed.
          </>
        ),
      },
      {
        type: "p",
        node: (
          <>
            Dat was precies wat ik had vermeden. Vijftien jaar lang leende ik
            mijn stem aan de missies van anderen. Achter de naam van een klant
            was ik veilig. Achter mijn eigen naam ben ik dat niet.
          </>
        ),
      },
      {
        type: "p",
        node: (
          <>
            Dus stap ik erachter vandaan. Onder mijn eigen naam. Als kunstenaar.
            Als ridder. Dit is het moment dat ik ophoud met me te verstoppen.
          </>
        ),
      },
      {
        type: "p",
        node: (
          <>
            Het hele verhaal gaat dieper: de keuken, het donker, de epische
            vrouwen, en de kamer die ik me steeds maar bleef voorstellen.
          </>
        ),
      },
      { type: "more", label: "Naar mijn verhaal", href: "/story" },
    ],
  },
];

export const HOME_EXHIBITION: Block[] = [
  { type: "kicker", text: "De tentoonstelling" },
  {
    type: "lead",
    node: (
      <>
        Op <strong>6 maart 2027</strong> opent{" "}
        <em>The Dressing Room of a Female Knight</em> bij KOIK Contemporary in
        Mexico-Stad. Een kamer waar je in loopt. Acht nieuwe werken, elk gemaakt
        samen met geweldige kunstenaars. Harnas, kleding, fotografie, video,
        reclame, banieren, woorden, geluid en ritueel.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Niet het slagveld. De kamer ervoor. Een plek om de vrouw te ontmoeten
        die je zou kunnen worden als je je eigen verbeelding serieus nam.
      </>
    ),
  },
  {
    type: "expandable",
    label: "Meer over de tentoonstelling",
    blocks: [
      {
        type: "p",
        node: (
          <>
            Een kleedkamer is een vreemde en prachtige plek. Een plek voor
            pruiken, wapens, zenuwen, lippenstift en gebed. Heilig. Kitsch.
            Kwetsbaar en intimiderend. Waar je alles uittrekt voordat je beslist
            wat je aantrekt.
          </>
        ),
      },
      {
        type: "p",
        node: (
          <>
            Vier vrouwelijke ridders die uit de tarot stappen. Een banier die de
            galerie verlaat en op vijf billboards door Mexico-Stad verschijnt.
            Een bad, een ridderslag, een zwaard op de schouder.
          </>
        ),
      },
      {
        type: "p",
        node: (
          <>
            Eén kamer, met één vraag: wat zou je worden als je jezelf toestemming
            gaf om helemaal te gaan?
          </>
        ),
      },
      { type: "more", label: "Naar de tentoonstelling", href: "/exhibition" },
    ],
  },
];

export const HOME_TRUST = {
  ...en.HOME_TRUST,
  body: [
    "Ik heb dit eerder gedaan. Alleen nooit onder mijn eigen naam.",
    "Tien jaar lang leidde ik samen met Sander van Bussel Human Rights Tattoo: de Universele Verklaring van de Rechten van de Mens, letter voor letter getatoeëerd op 6.773 mensen wereldwijd. Ik bracht het internationale kunstproject van Tilburg naar Hongkong, en van New York naar Rusland. Het won de Red Dot Grand Prix.",
    "Bijna tien jaar was ik artistiek leider van Toffey en bouwde ik werelden voor Kunstbende, het Textielmuseum, Zuidelijk Toneel en Roadburn. Ik gaf Doloris haar naam, en Toffey bouwde het merk eromheen. Het groeide uit tot een internationaal kunstdoolhof.",
    "Ik weet hoe je de verborgen bedrading van een idee vindt, de juiste makers samenbrengt en iets bouwt waar mensen in lopen en wat ze voelen.",
    "Een solotentoonstelling is geen solo-actie. Ik zet de visie neer. Acht makers brengen hun eigen taal mee. Samen bouwen we de kamer.",
  ],
  alt: "Niki in harnas",
};

export const HOME_DONATE = {
  ...en.HOME_DONATE,
  button: { label: "Kies waar je thuishoort", href: "/rewards" },
};

/** The moving bar: short statements, so they stay English. */
export const MARQUEE_ITEMS = [
  "Bring me bigness",
  "Every gift builds the armour",
  "Opening 6 maart 2027",
];

export const HOME_SEAT = {
  ...en.HOME_SEAT,
  items: [
    {
      lead: "Je bent erbij terwijl het gebeurt.",
      body: "Het onderzoek, de experimenten, de rituelen, de twijfels, de beslissingen. Alles wat normaal achter gesloten deuren gebeurt, voordat de lichten aangaan.",
    },
    {
      lead: "Je stapt de Knight Academy in.",
      body: "Bestudeer de vrouwen die vóór jou ten strijde trokken. Loop door de zeven deuren. Bepaal waar je voor wilt opstaan.",
    },
    {
      lead: "Je financiert het echte werk.",
      body: "Productie, materialen en een eerlijke betaling voor acht makers. Niet de goedkopere versie. Het werk zoals het verdient gemaakt te worden.",
    },
  ],
  alt: "Niki met een zwaard",
};

export const HOME_LANDSCAPE = { ...en.HOME_LANDSCAPE, alt: "Niki als centaur" };

export const HOME_OBJECTIONS_TITLE = "Je vraagt je misschien af";

export const HOME_OBJECTIONS = [
  {
    q: "“Waarom doe je dit?”",
    a: "Omdat het moet. Vijftien jaar lang maakte ik anderen zichtbaar. Nu maak ik een transformatie af: diep vrouwelijk, diep krachtig, allebei tegelijk. En ik doe het voor iedereen die vermoedt dat ook zij niet gemaakt is voor een klein leven.",
  },
  {
    q: "“Ik ben geen vrouw. Is dit iets voor mij?”",
    a: "Absoluut. Vrouwelijk ridderschap gaat niet over gender. Het gaat over een roeping die je ergens heen brengt waar nog geen pad lag. Je erft het niet door geboorte of titel. Je geeft er gehoor aan met overtuiging. De roeping is aan jou om te beantwoorden.",
  },
  {
    q: "“Ik weet niks van ridders. Of van kunst.”",
    a: "Het meisje van zeventien dat een koninklijk hof binnenliep en een koning vertelde waarvoor ze kwam ook niet. Dit is geen geschiedenisles. Het is een levende praktijk.",
  },
  {
    q: "“Wat als niemand erin gelooft?”",
    a: (
      <>
        Dat hoeft ook niet.
        <br />
        Ik bouw het toch.
        <br />
        Maar ik zou je er heel graag bij hebben.
      </>
    ),
  },
];

export const HOME_KOIK = {
  ...en.HOME_KOIK,
  body: [
    "Op 12 maart 2026 nodigde Lester Aguirre, oprichter en curator van KOIK Contemporary, me uit voor een residentie van drie maanden en mijn eerste solotentoonstelling in Mexico-Stad. Het was geen open oproep. Het was een persoonlijke uitnodiging, aan een kunstenaar die hij zag voordat ik mezelf hardop zo durfde te noemen.",
    "KOIK is geen commerciële galerie. Het is een onafhankelijk, onderzoeksgedreven platform voor experimenteel werk, en je komt er alleen binnen op uitnodiging.",
    "Iemand zag de ridder voordat ik dat deed. Nu is het mijn beurt.",
  ],
};

export const HOME_CLOSE = {
  ...en.HOME_CLOSE,
  lines: [
    "Je hoeft niet te wachten tot de deuren opengaan. Je kunt nu al helpen de kamer te bouwen. En als ze opengaan, weet je dat een deel van dat harnas van jou is.",
    "Ik vertrouw op 2026. Ik vertrouw op timing. Ik vertrouw op mijn mede-ridders.",
  ],
  primary: { label: "Word ridder", href: "/donate" },
  secondary: { label: "Waar het geld heen gaat", href: "/where-the-money-goes" },
};

/* ───────────────────────── MY STORY ───────────────────────── */
export const STORY: Block[] = [
  { type: "kicker", text: "Big news. The armour is being forged." },
  { type: "title", text: "The Dressing Room of a Female Knight" },
  {
    type: "lead",
    node: (
      <>
        <strong>Dit jaar word ik ridder.</strong> Geen kostuum. Een roeping. Ik
        bouw de kamer waar ze zich voorbereidt, en de kamer waar ze het harnas
        weer neerlegt.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Ik haal €25.000 op om het goed te bouwen. Niet om toestemming te vragen.
        Om de kamer te bouwen. De eerste solotentoonstelling van mijn leven.
      </>
    ),
  },
  { type: "image", src: IMG.knightChild, alt: "Voordat ik mezelf hardop zo noemde" },
  { type: "h2", text: "Mijn verhaal" },
  {
    type: "p",
    node: (
      <>
        <strong>
          2025 was het zwaarste jaar van mijn leven.
          <br />
          Mijn lichaam stortte in. Mijn geest volgde.
        </strong>
        <br />
        Het zat er al een tijdje aan te komen. Ik had Toffey losgelaten, de
        campagnestudio die ik vanaf nul had opgebouwd. Human Rights Tattoo, het
        project dat tien jaar van mijn leven vroeg en de wereld rondreisde. Mijn
        inkomen, mijn identiteit, en de persoon die ik dacht te moeten zijn.
      </>
    ),
  },
  { type: "p", node: <>Alles vroeg me om te stoppen.</> },
  { type: "p", node: <>Dus stopte ik.</> },
  {
    type: "p",
    node: (
      <>
        Het werd donker. Heel donker. Ik verloor mijn levenslust. En ergens in de
        ruimte waar mijn oude leven had gestaan, begon iets onverwachts te
        groeien.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Mijn broer gaf me een baan in een keuken. Ik begon te schilderen. Ik
        leerde VJ&rsquo;en. Ik ging terug naar Mexico-Stad. Ik ging op zoek naar
        een nieuwe bron van kracht.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Ik vond die in vrouwen die een episch leven leidden. De echte. De
        verzonnen. De felle. De vreemde. Vrouwen die weigerden kleiner te worden
        om de wereld comfortabeler te maken.
      </>
    ),
  },
  { type: "p", node: <>En toen was er Jeanne d&rsquo;Arc.</> },
  {
    type: "p",
    node: (
      <>
        Zeventien jaar oud. Geen titel. Geen opleiding. Geen eigen leger. Ze
        liep een koninklijk hof binnen en vertelde een koning waarvoor ze
        gekomen was.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Wat me raakt is niet het heldenverhaal. Het is haar radicale innerlijke
        overtuiging.
      </>
    ),
  },
  { type: "p", node: <>Ze geloofde zichzelf voordat iemand anders dat deed.</> },
  { type: "statement", text: "Deeply feminine. Deeply powerful. Both, at once." },
  {
    type: "p",
    node: (
      <>
        Ik raakte geobsedeerd door één moment. Het moment dat je weet wat je
        moet doen, maar de wereld je nog niet heeft ingehaald.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        En ik begon me een kamer voor te stellen die ik nog nooit had gezien.
        Niet het slagveld. Niet het overwinningsportret. Niet de triomfantelijke
        vrouw die haar zwaard omhooghoudt terwijl iedereen applaudisseert.
      </>
    ),
  },
  { type: "p", node: <>De kamer ervoor.</> },
  {
    type: "p",
    node: (
      <>
        De kleedkamer van een vrouwelijke ridder. Waar ze zich voorbereidt. Waar
        ze nog zichzelf is, nog onzeker, nog mens. Waar ze kiest wat ze
        meedraagt. En waar ze daarna het harnas weer kan afdoen.
      </>
    ),
  },
  { type: "image", src: IMG.armour, alt: "Het harnas, in de maak" },
  {
    type: "quote",
    text: "Vijftien jaar lang leende ik mijn stem aan de missies van anderen. Achter de naam van een klant was ik veilig. Achter mijn eigen naam ben ik dat niet. Dit is het moment dat ik ophoud met me te verstoppen.",
  },
  { type: "h2", text: "Playing it safe rarely leaves a mark." },
  {
    type: "p",
    node: (
      <>
        <strong>
          Ik ben Niki. (Merk)kunstenaar, ridder, ondernemer.
          <br />
          De ziel van een kunstenaar. Het hoofd van een schaker.
        </strong>
        <br />
        Vijftien jaar lang bouwde ik merken, projecten en creatieve werelden
        voor anderen. Nu bouw ik mijn eigen.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Ik hou van het lege doek. Ik hou van ideeën met schaal, kleur, gevoel en
        een beetje lef. Ik bouw werelden met woorden, beelden, bewegend beeld,
        rituelen, billboards, objecten, en de mensen die weten hoe je ze tot
        leven brengt.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Ik werk niet alleen. Ik breng de juiste constellatie van makers samen
        rond een idee, en geef dat idee dan zijn volst mogelijke vorm.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        <em>The Dressing Room of a Female Knight</em> is waar dat allemaal
        samenkomt. Vijftien jaar kamers bouwen voor anderen. Eindelijk een van
        mezelf.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Een persoonlijk experiment in wat er gebeurt als je ophoudt te wachten
        tot je je er klaar voor voelt.
      </>
    ),
  },
  { type: "p", node: <>Ik ben bang.</> },
  { type: "p", node: <>Ik doe het toch.</> },
  { type: "signature", text: "🖤 Niki" },
];

/* ───────────────────────── EXHIBITION ───────────────────────── */
export const EXHIBITION: Block[] = [
  { type: "kicker", text: "De tentoonstelling" },
  { type: "title", text: "Eight new works. One room." },
  { type: "lead", node: <>Geen kostuum. Een wereld op zich.</> },
  {
    type: "loop",
    ...VIDEO.horseHair,
    alt: "The Dressing Room of a Female Knight, geschreven in de manen van een paard",
  },
  {
    type: "p",
    node: (
      <>
        Op <strong>6 maart 2027</strong> opent{" "}
        <em>The Dressing Room of a Female Knight</em> bij KOIK Contemporary in
        Mexico-Stad.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        The Dressing Room is een ruimtelijke tentoonstelling. Een kamer waar je
        binnenstapt. Een universum van harnassen, kleding, fotografie, video,
        projecties, banieren, woorden, geluid en ritueel. Een plek om de vrouw
        te ontmoeten die je zou kunnen worden als je je eigen verbeelding
        serieus nam.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        De uitnodiging kwam van Lester Aguirre, oprichter en curator van KOIK
        Contemporary, een van de briljantste ruimtes voor hedendaagse kunst in
        Mexico-Stad.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Geen open oproep. Geen sollicitatie. Een persoonlijke uitnodiging aan
        een kunstenaar die hij al volgde voordat ik mezelf hardop zo noemde.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Ik zei ja. Drie maanden residentie. Eén solotentoonstelling.
        <br />
        Mijn coming-out. Als kunstenaar. Als ridder.
      </>
    ),
  },
  {
    type: "p",
    node: <strong>Wat gebeurt er als een reclamemaker zichzelf opnieuw uitvindt als kunstenaar?</strong>,
  },
  {
    type: "p",
    node: (
      <>
        Vijftien jaar lang bouwde ik werelden voor anderen. Merken. Campagnes.
        De missies van anderen. Achter een klant hoefde ik nooit vooraan te
        staan. Deze keer is er niemand om me achter te verstoppen.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Dus bouw ik een kamer die ik nog nooit heb gezien, maar me al jaren
        voorstel. De ruimte achter het podium. Waar de ster zich klaarmaakt.
        Waar de ridder zich voorbereidt op de strijd. Zonder maskers. De plek
        waar een roeping vorm krijgt. Vaste grond krijgt. Echt wordt.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Een leven vol obsessies, eindelijk in één kamer. Epische vrouwen. De
        catwalk. Het slagveld. Reuzen. Billboards. Baden. Rituelen.
        Cheerleaders. Toewijding.
      </>
    ),
  },
  { type: "image", src: IMG.nikiCrouch, alt: "Niki in harnas en laarzen" },
  { type: "h2", text: "De acht werken" },
  {
    type: "p",
    node: (
      <strong>
        Een solotentoonstelling is geen solo-actie. Ik zet de visie neer. Ik
        breng de juiste makers samen. Ieder brengt een eigen taal mee. Samen
        bouwen we de kamer. Ik maak acht werken.
      </strong>
    ),
  },
  {
    type: "list",
    items: [
      <>
        <strong>01. The Knights, Reimagined</strong>
        <br />
        De vier ridders uit de tarot, opnieuw verbeeld als vrouwen. Echte
        vrouwen. Epische aanwezigheid. Fotografie met visueel verteller Armando
        Juarez.
      </>,
      <>
        <strong>02. The Mirror</strong>
        <br />
        Reflectie, licht en bewegend beeld. VJ-werk en een spiegelinstallatie.
        Het vertrouwde wordt minder zeker.
      </>,
      <>
        <strong>03. Apotheosis</strong>
        <br />
        Een video over worden. De lol en de strijd van het vinden van je zwaard
        en je harnas.
      </>,
      <>
        <strong>04. The Wall of Words</strong>
        <br />
        Posters, vloerteksten, woordkunst. Met dichter Loes van Rooij. Soms
        verklaren woorden een gevoel niet. Ze ontsluiten het.
      </>,
      <>
        <strong>05. The Banner</strong>
        <br />
        Jeanne d&rsquo;Arc droeg haar banier dichter bij zich dan haar zwaard.
        Een hedendaagse vertaling, ook te zien op vijf billboards door
        Mexico-Stad, mogelijk gemaakt door Publimex.
      </>,
      <>
        <strong>06. The Altar</strong>
        <br />
        Harnas. Zwaard. Kleding. Waar haute couture en macht elkaar ontmoeten.
        Waar pruiken een altaar worden.
      </>,
      <>
        <strong>07. The Ritual</strong>
        <br />
        Een bad. Een ridderslag. Een zwaard op de schouder, als overgang naar
        een nieuwe identiteit.
      </>,
      <>
        <strong>08. The Knights Cheer</strong>
        <br />
        Een strijdkreet. Een toost. Een preek. Preach. Woorden van mijn zus,
        dichter Loes van Rooij.
      </>,
    ],
  },
  {
    type: "p",
    node: (
      <>
        Een kleedkamer is een vreemde en prachtige plek. Intiem. Privé. Soms
        belachelijk. Een plek voor pruiken, wapens, zenuwen, lippenstift, gebed
        en existentiële crises op het laatste moment. Waar je alles uittrekt
        voordat je beslist wat je aantrekt.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Waar je je voorbereidt om gezien te worden. En even niet gezien hoeft te
        worden.
      </>
    ),
  },
  { type: "p", node: <>Heilig. Kitsch. Kwetsbaar en intimiderend.</> },
  {
    type: "p",
    node: (
      <>
        Stel je een vrouw voor die uit een klassiek schilderij stapt, de
        garderobe van een rockster steelt, de koning uitdaagt, en er
        spectaculair uitziet terwijl ze dat doet.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Hier hoeft vrouwelijkheid niet mooi, meegaand of makkelijk te begrijpen
        te zijn. Macht mag extravagant zijn. Kwetsbaarheid mag een schitterende
        garderobe hebben.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Een leven vol obsessies, eindelijk aan dezelfde tafel. Epische vrouwen.
        Catwalks. Slagvelden. Reuzen. Rocksterren. Cheerleaders. Altaren.
        Baden. Toewijding. En het heerlijke theater van het leven.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Ik wil een kamer bouwen die vorm geeft aan het moment vóór het worden.
        De geladen, onzekere, heerlijk private ruimte tussen wie je bent geweest
        en wie je zou durven zijn.
      </>
    ),
  },
  {
    type: "p",
    node: <>Jij kiest de jurk. Jij maakt het harnas vast. Jij pakt het zwaard op.</>,
  },
  {
    type: "quote",
    text: "Een kamer die een vraag stelt die ik mezelf al jaren stel: wat zou je worden als je jezelf toestemming gaf om helemaal te gaan?",
  },
  {
    type: "images",
    items: [
      { src: IMG.jeanneBanner, alt: "Jeanne d'Arc en haar banier" },
      { src: IMG.armourGown, alt: "Een jurk van harnas" },
    ],
  },
  { type: "h2", text: "Waarom €25.000?" },
  {
    type: "lead",
    node: <>Omdat ambitie meer verdient dan een uitgeklede versie van zichzelf.</>,
  },
  {
    type: "p",
    node: (
      <>
        Jouw bijdrage betaalt productie, materialen en een eerlijke vergoeding
        voor acht makers. Niet het idee kleiner maken tot het betaalbaar is.
        Niet de mensen die het mogelijk maken vragen om voor minder te werken
        dan ze waard zijn.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Ik haal geen geld op om te vragen of dit mag bestaan. Ik haal het op om
        het de ruimte te geven die het nodig heeft.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Ik heb de uitnodiging. Ik heb de visie. Ik heb de makers verzameld.
      </>
    ),
  },
  { type: "p", node: <strong>Nu heb ik jou nodig.</strong> },
  {
    type: "p",
    node: (
      <>
        Help een wereld te bouwen waarin een vrouw extravagant mag zijn in haar
        ambities, vreemd in haar schoonheid en volkomen onredelijk over de
        omvang van haar dromen.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Je kunt toekijken hoe een vrouw ridder wordt.
        <br />
        Of je kunt helpen de kamer te bouwen waar het gebeurt.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Stap de Knight Academy in, waar het onderzoek doorgaat met iedereen die
        meedoet. Een klaslokaal. Een kleedkamer. Een ronde tafel. Een open
        veld. Kies waar je thuishoort.
      </>
    ),
  },
  {
    type: "p",
    node: <>Ik kan niet wachten om je een zwaard te geven. Een banier. Een kroon.</>,
  },
  { type: "signature", text: "🖤 Niki" },
];

/* ───────────────────────── KNIGHT ACADEMY ───────────────────────── */
export const ACADEMY_INTRO: Block[] = [
  { type: "kicker", text: "Knight Academy" },
  {
    type: "title",
    text: "A classroom built around the obsession I couldn't put down.",
  },
  {
    type: "lead",
    node: (
      <>
        Een bedankje dat uitgroeit tot een eigen wereld. Een school voor je
        stoutste roeping. Omdat we bedoeld zijn om een episch leven te leiden.
        Samen.
      </>
    ),
  },
  {
    type: "h2",
    text: "You help me become a knight. I help you become yours. Welcome to the Knight Academy.",
  },
  {
    type: "p",
    node: (
      <>
        Elke ridder heeft een plek nodig om te trainen. En om zich aan te
        kleden. De Academy is het levende onderzoek achter{" "}
        <em>The Dressing Room of a Female Knight</em>: een plek om ridderschap
        te bestuderen, harnassen, zwaarden en banieren te passen, en je af te
        vragen waar je voor wilt opstaan.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Het is een school voor iedereen die vermoedt nooit gemaakt te zijn voor
        een klein leven. Voor iedereen die weigerde te krimpen, maar nog niet
        helemaal weet hoe je ruimte inneemt op je eigen voorwaarden.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Een academie om de heldin te worden van je eigen onafgemaakte verhaal.
        Bestudeer de vrouwen die vóór jou ten strijde trokken. Verken de zeven
        deuren van het ridderschap. Vind je look, ontdek waar je tegenover
        staat, en leer de strijd aan te gaan voordat de angst weg is.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Er is een klaslokaal, een kleedkamer, een ronde tafel en een open veld.
        Vier manieren om deze wereld in te gaan. Vier manieren om mee te doen.
        Stap binnen.
      </>
    ),
  },
  { type: "h2", text: "You fund an exhibition. You inherit a quest." },
  {
    type: "p",
    node: (
      <>
        Ik heb gemerkt dat wat ik vind te groot is om voor mezelf te houden. Ik
        wil dat je dichtbij komt. Dat je instapt.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Jouw bijdrage helpt deze wereld van kunst, harnassen, beelden en ritueel
        tot leven te brengen. Maar ik heb dit niet allemaal gebouwd zodat jij
        er buiten blijft staan om het te bewonderen. Ik wil je in de kamer. Ik
        wil dat je het harnas past, je kleuren kiest, je banier vindt en
        beslist waar je klaar voor bent om voor te vechten. Het podium is ook
        van jou.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Want ridderschap gaat niet over onaantastbaar zijn. Het gaat over
        beslissen wat belangrijk genoeg is om voor op te staan. Wat je bereid
        bent te riskeren. Wat je meeneemt de strijd in, ook als die strijd
        alleen van jou is.
      </>
    ),
  },
  {
    type: "p",
    node: (
      <>
        Elke donatie opent een kamer in de Knight Academy. Lessen. Een
        privésessie. Een plek aan tafel. Een beloning die alleen voor jou
        gemaakt is.
      </>
    ),
  },
  { type: "p", node: <strong>Every door you open, you keep.</strong> },
  {
    type: "p",
    node: (
      <>
        Je neemt een risico met mij. Dus geef ik alles terug wat ik heb
        gevonden. En meer. Want het betekent de wereld voor me om je steun te
        krijgen. Ik kan niet wachten om je er een zwaard voor terug te geven.
        Een banier. Een kroon.
      </>
    ),
  },
  {
    type: "p",
    node: <>Ik bouw deze wereld. En ik wil dat jij erin stapt.</>,
  },
  { type: "signature", text: "🖤 Niki" },
  {
    type: "h2",
    text: "Every donation opens a different room. Choose where you belong.",
  },
];

export const ACADEMY_DOORWAYS = {
  title: en.ACADEMY_DOORWAYS.title,
  lead: "De verborgen bedrading. Het stille ritme. De zielscode onder de oppervlakte. Ik ontdekte een blauwdruk voor vrouwelijk ridderschap: zeven deuren, ontleend aan de levens, verhalen en ervaringen van buitengewone vrouwen.",
};

export const ACADEMY_KNIGHTS = {
  title: en.ACADEMY_KNIGHTS.title,
  lead: "Jeanne d'Arc die overtuiging leert. Lady Gaga die heruitvinding leert. Vivienne Westwood die rebellie leert. Jane Goodall die toewijding leert. Pippi Langkous die je leert leven zonder de grote mensen om toestemming te vragen.",
  button: { label: "Kies waar je thuishoort", href: "/rewards" },
};

/* ───────────────────────── REWARDS INDEX ───────────────────────── */
export const REWARDS_INTRO = {
  kicker: "Beloningen",
  title: en.REWARDS_INTRO.title,
  paras: [
    "Je gulheid verdient een grootse entree. Elke gift helpt deze wereld tot leven te brengen. En ik wil je niet bedanken met een beleefd buiginkje. Ik wil je echt belonen.",
    "Elke beloning is een kans om verder het beeld in te stappen. Kies hoe betrokken je wilt zijn. Neem je honger naar het onverwachte mee. Help me iets te maken wat niet te negeren is.",
    "Je steun betekent de wereld voor me.",
  ],
  signature: "🖤 Niki.",
};

/* ───────────────────────── DONATE ───────────────────────── */
export const DONATE_INTRO = {
  kicker: "Doneer",
  title: en.DONATE_INTRO.title,
  paras: [
    "Elke gift helpt me het harnas te bouwen, de tentoonstelling tot leven te brengen en de deuren van de Knight Academy te openen. Grotere bijdragen openen andere deuren, maar geen bijdrage is te klein om ertoe te doen.",
    "Kies je niveau. Vind je kamer. Ontdek wat je daarbinnen wacht.",
    "Ik bouw deze wereld, en ik wil jou erin. Dankjewel. Dankjewel. Dankjewel.",
  ],
  signature: "🖤 Niki.",
};

/* ───────────────────────── THANK YOU (after payment) ───────────────────────── */
export const THANK_YOU = {
  title: "Dankjewel, uit de grond van mijn hart. 🖤",
  paras: [
    "Je steun betekent de wereld voor me. Ik ben zo blij dat we dit samen doen. Te weten dat jij deze wereld met mij instapt, maakt het nog specialer.",
    "Je betaling wordt verwerkt. Zodra die rond is, ontvang je je betalingsbewijs.",
    "Dankjewel dat je hierin gelooft en me helpt het tot leven te brengen.",
  ],
  closing: "Liefs,",
  signature: "🖤 Niki.",
};

/* ───────────────────────── WHERE THE MONEY GOES ───────────────────────── */
export const BUDGET = [
  {
    label: "Productie & materialen",
    pct: 40,
    note: "Harnas, banieren, kleedkamer, drukwerk",
  },
  {
    label: "Eerlijke vergoeding: 8 makers",
    pct: 35,
    note: "Fotograaf, VJ, dichter, ontwerpers, muzikanten",
  },
  {
    label: "Locatie & opbouw bij KOIK",
    pct: 15,
    note: "Mexico-Stad, opening 6 maart 2027",
  },
  {
    label: "Reis naar Nederland",
    pct: 10,
    note: "De show naar een tweede ruimte brengen",
  },
];

export const MONEY: Block[] = [
  { type: "kicker", text: "Waar het geld heen gaat" },
  {
    type: "title",
    text: "Not a donation into a void. A seat inside the process.",
  },
  {
    type: "lead",
    node: (
      <>
        Dit is geen liefdadigheid. Het is een uitnodiging om samen iets
        onmiskenbaars te bouwen. Elke euro gaat rechtstreeks naar de kamer, en
        je ziet precies waarheen.
      </>
    ),
  },
];

/* ───────────────────────── SITE LABELS ───────────────────────── */
export const UI: typeof en.UI = {
  langName: "Nederlands",
  meta: {
    title: "Studio Niki — The Dressing Room of a Female Knight",
    titleTemplate: "%s — Studio Niki",
    description:
      "Dit jaar word ik ridder. Geen kostuum. Een roeping. Help de eerste solotentoonstelling van mijn leven te bouwen, bij KOIK Contemporary in Mexico-Stad. Opening 6 maart 2027.",
    ogTitle: "The Dressing Room of a Female Knight",
    ogDescription:
      "Acht makers. Eén wereld. Ik haal €25.000 op om de kamer te bouwen. Opening bij KOIK Contemporary, Mexico-Stad, 6 maart 2027.",
    story: "Mijn verhaal — The Female Knight",
    exhibition: "De tentoonstelling — Female Knight",
    academy: "Knight Academy",
    rewards: "Beloningen — The Female Knight",
    money: "Waar het geld heen gaat",
    donate: "Doneer — The Female Knight",
    donateFlow: "Doneer",
    reward: "Beloning",
  },
  header: { close: "Sluiten ✕" },
  menu: {
    open: "Menu openen",
    close: "Menu sluiten",
    nav: "Hoofdmenu",
    foot: (title, opens, venue) => `${title} — opening ${opens} bij ${venue}`,
  },
  footer: {
    opening: (opens, venue) => `Opening ${opens} · ${venue}`,
    email: "E-mail",
    phone: "Tel",
    insta: "Insta",
  },
  switchTo: { label: "EN", aria: "View this page in English" },
  expandableClose: "Sluiten",
  video: { soundOn: "Geluid aan", soundOff: "Geluid uit" },
  diana: {
    hint: "doneer",
    menu: "Donatiemenu",
    open: "Open het donatiemenu",
    close: "Sluit het donatiemenu",
    all: "Alle beloningen",
    blank: "Blanco — noem je eigen bedrag",
    amount: (label) => `Doneer ${label} of meer`,
  },
  home: {
    heroAlt: "The Dressing Room of a Female Knight — de crowdfundingfilm",
    raisedOf: "opgehaald van",
    knights: "mede-ridders",
    funded: "gefinancierd",
    learnMore: "Meer lezen →",
  },
  reward: {
    selected: "Jouw gekozen beloning",
    theRoom: "de kamer",
    doorways: "De zeven deuren van vrouwelijk ridderschap",
    catalogueTitle: "De riddercatalogus",
    catalogueLead: "Bij elke les kies je je ridder. Dit zijn er een paar.",
    howItWorks: "Hoe het werkt",
    proof: "Wat anderen zeggen",
    otherRooms: "De andere kamers",
    learnMore: "Meer lezen →",
  },
  intake: {
    donation: "Jouw donatie",
    blank: "Blanco cheque",
    blankPlaceholder: "laat leeg om me uit te dagen",
    min: (min) => `Deze beloning begint bij €${min}.`,
    blankHint:
      "Leeg dus. Ik zie het als de blanco cheque en neem contact met je op om samen te bepalen wat je terugkrijgt.",
    howOften: "Hoe vaak",
    once: "Eenmalig",
    onceSub: "Eén gift",
    monthly: "Maandelijks",
    monthlySub: (n) => `${n} maanden lang`,
  },
  catalogueTitle: "Kies je ridder",
  academy: { enterRoom: "Stap deze kamer in →" },
  story: { primary: "Steun de ridder", secondary: "Bekijk de tentoonstelling" },
  exhibition: { primary: "Help de kamer bouwen", secondary: "Doe mee met de Knight Academy" },
  money: { goal: "Doel", cta: "Stop een euro in de kamer" },
  donate: {
    compare: "← Vergelijk de kamers uitgebreid",
    progress: "Voortgang van je donatie",
    steps: ["Kies je kamer", "Jouw bericht", "Betaling"],
    yourReward: "Jouw beloning",
    yourDonation: "Jouw donatie",
    blank: "Blanco cheque",
    perMonth: (n) => ` / maand · ${n} maanden`,
  },
  message: {
    kicker: "Heel erg bedankt",
    title: "Dankjewel dat je de kamer binnenstapt.",
    lead: "Je hebt net geholpen het harnas te bouwen. Laat voordat je betaalt iets achter: een zin, een naam, een reden. Het gaat het werk in, niet ernaast.",
    change: "Wijzigen",
    message: "Jouw bericht",
    messagePlaceholder: "Zeg iets tegen Niki, of tegen de ridder die je aan het worden bent.",
    firstName: "Voornaam",
    firstNamePlaceholder: "De naam die in het werk komt",
    lastName: "Achternaam",
    email: "E-mail",
    emailPlaceholder: "Voor je betalingsbewijs en je uitnodiging",
    next: "Door naar betalen",
    back: (name) => `← Terug naar ${name}`,
  },
  pay: {
    kicker: "Betaling",
    title: "Seal it.",
    lead: "Je donatie en je gegevens zijn al ingevuld. Alleen de betaling nog.",
    form: "Donatieformulier",
    finished: "Klaar met het formulier?",
    toThanks: "Door naar je bedankje →",
    demo: "Prototype: de betaling wordt hier nagespeeld. Zet de Donorbox-campagne in content.tsx en het echte formulier verschijnt hier.",
    paying: "Bezig met betalen…",
    payNow: "Nu betalen",
    back: "← Terug naar je bericht",
  },
  complete: {
    inRoom: (name) => (name ? `${name}, je bent in de kamer` : "Je bent in de kamer"),
    home: "Terug naar de campagne",
    academy: "Stap de Knight Academy in",
  },
};
