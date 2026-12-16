// Reading notes for the A2 Writing exam grammar sections (order follows the
// InburgeringOnline "Writing A2 → B: Grammatica" course; examples are drawn
// from that course's exercises).

export interface GrammarTable {
  headers: string[]
  rows: string[][]
}

export interface GrammarTopic {
  id: string
  title: string
  intro: string
  rules: string[]
  examples: string[]
  table?: GrammarTable
}

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'artikel',
    title: 'Artikel — de of het?',
    intro:
      'Roughly 70% of all Dutch nouns take de. Every noun takes one of the two articles — always learn each noun together with its article (de tafel, het boek).',
    rules: [
      'All plural nouns take de: de tafels, de boeken.',
      'All diminutives (-je) take het: het kopje, het meisje, het broodje.',
      'Infinitives used as nouns take het: het fietsen, het koken.',
      'Languages take het: het Nederlands, het Engels.',
      'Most words starting with ge- take het: het gezin, het gebouw.',
      'Words ending in -ing, -heid, -nis, -schap take de: de opleiding, de mogelijkheid.',
      'Professions take de: de docent, de dokter.',
            'For everything else, memorise the article with the word.',
      'Adjective + -e everywhere EXCEPT after een + het-word: een mooi boek (het), maar een mooie fiets (de), de mooie fiets, mooie fietsen.',
    ],
    examples: [
      'de tafel → de tafels',
      'het boek → de boeken',
      'het meisje (diminutief)',
      'de opleiding (-ing)',
      'het fietsen (infinitief)',
    ],
  },
  {
    id: 'pronomina-subject',
    title: 'PRONOMEN — Subject',
    intro:
      'Subject pronouns replace the person or thing doing the action. Match the pronoun to the person: one man = hij, one woman = zij, a group = zij/wij, talking TO someone = jij/jullie/u.',
    rules: [
      'One name or one person = hij/zij. Two or more names = wij/zij (plural).',
            'u takes the same verb form as hij (u komt); jullie takes the plural form (jullie komen).',
      'wij/we and zij/ze are the same words: wij/zij are STRESSED (emphasis), we/ze is everyday speech — both always correct.',
      'Things take their pronoun from the ARTICLE: de-words → hij, het-words → het, plurals → ze. De fiets? Hij is duur. Het boek? Het is leuk.',
    ],
    examples: [
      'Dat is Prajeet. Hij komt uit India.',
      'Mijn naam is Berry. Ik kom uit Nederland.',
      'Ik zie daar Lucie en Chantalle. Zij komen uit Frankrijk.',
      'Goedemorgen meneer De Koning. Waar komt u vandaan?',
    ],
    table: {
      headers: ['Person', 'Singular', 'Plural'],
      rows: [
        ['1st person', 'ik', 'wij / we'],
        ['2nd person', 'jij / je · u (formal)', 'jullie'],
        ['3rd person (people)', 'hij · zij / ze', 'zij / ze'],
        ['3rd person — de-words', 'hij', 'ze'],
        ['3rd person — het-words', 'het', 'ze'],
      ],
    },
  },
  {
    id: 'pronomina-possessief',
    title: 'PRONOMEN — Possessief',
    intro: 'Possessive pronouns say who something belongs to.',
    rules: [
            'ons before a het-word (ons huis); onze before a de-word or a plural (onze fiets, onze kinderen).',
      'Things also take zijn: De tafel? Zijn poot is kapot.',
            'jouw is often shortened to je — both are correct; je is the everyday form.',
      'uw is the FORMAL possessive of jouw: Meneer De Koning, uw suite.',
      'ons/onze: ons before a het-word (ons huis), onze before a de-word or plural (onze fiets, onze kinderen).',
      'After a name you also use a possessive: Berry en zijn vrouw.',
    ],
    examples: [
      'Wat is jouw adres?',
      'Dat is Berry en zijn vrouw heet Samantha.',
      'Berry en Samantha zijn met hun vrienden in het café.',
      'Meneer De Koning, uw suite is op de tweede verdieping.',
    ],
    table: {
      headers: ['Person', 'Singular', 'Plural'],
      rows: [
        ['1st person', 'mijn', 'ons / onze'],
        ['2nd person', 'jouw / je · uw (formal)', 'jullie'],
        ['3rd person (people)', 'zijn (he) · haar (she)', 'hun'],
        ['3rd person — things (de/het-words)', 'zijn', 'hun'],
      ],
    },
  },
  {
    id: 'pronomina-object',
    title: 'PRONOMEN — Object',
    intro: 'Object pronouns replace the person or thing receiving the action. They stand after the verb or preposition.',
    rules: [
      'Ik zie haar. · Ik kan ze nergens vinden.',
      'After a preposition: voor mij, met hem, naar ons.',
      'mij/me and jou/je: stressed vs unstressed — both correct (me/je is everyday speech).',
      'Things take their pronoun from the ARTICLE: de-words → hem, het-words → het, plurals → ze.',
      'hun/hen: formal standard is hen (direct object) and hun (indirect), but informal Dutch uses ze or hun everywhere.',
    ],
    examples: [
      'Hoi Ali, mag ik jou iets vragen?',
      'Mijn man geeft mij bloemen op mijn verjaardag.',
      'We hebben een vraag. Wie kan ons helpen?',
      'Ik moet naar zaal 2.3 maar ik kan hem niet vinden.',
    ],
    table: {
      headers: ['Person', 'Singular', 'Plural'],
      rows: [
        ['1st person', 'mij / me', 'ons'],
        ['2nd person', 'jou / je · u (formal)', 'jullie'],
        ['3rd person (people)', 'hem (he) · haar (she)', 'hen · ze (informal)'],
        ['3rd person — de-words', 'hem', 'ze'],
        ['3rd person — het-words', 'het', 'ze'],
      ],
    },
  },
  {
    id: 'verbum-regular',
    title: 'VERBUM — Regular (present tense)',
    intro: 'The present tense is built from the stem (infinitive minus -en): werken → werk.',
    rules: [
      'ik = stem · jij/hij/u = stem + t · wij/jullie/zij = full infinitive.',
      'If the stem already ends in -t, add nothing: hij zet, hij kost.',
      'Questions invert verb and subject: Waar kom jij vandaan?',
    ],
    examples: ['Ik werk thuis. · Jij werkt in de supermarkt.', 'Wij beginnen om negen uur.', 'Hij zet de tas op de tafel.'],
    table: {
      headers: ['Person', 'werken', 'zetten'],
      rows: [
        ['1st person sg — ik', 'werk', 'zet'],
        ['2nd person sg — jij/u', 'werkt', 'zet'],
        ['3rd person sg — hij', 'werkt', 'zet'],
        ['1st person pl — wij', 'werken', 'zetten'],
        ['2nd person pl — jullie', 'werken', 'zetten'],
        ['3rd person pl — zij', 'werken', 'zetten'],
      ],
    },
  },
  {
    id: 'verbum-hebben-zijn',
    title: 'VERBUM — Hebben / Zijn',
    intro: 'hebben (to have) and zijn (to be) are irregular — memorise them; you need them constantly, also for the perfectum.',
    rules: ['Hoe gaat het? — Het gaat goed. (zijn in questions)', 'Mijn verjaardag is in oktober.'],
    examples: ['Ik heb een vraag.', 'Hij heeft bruin haar.', 'Wij zijn met vrienden in het café.'],
    table: {
      headers: ['Person', 'hebben', 'zijn'],
      rows: [
        ['1st person sg — ik', 'heb', 'ben'],
        ['2nd person sg — jij/u', 'hebt', 'bent'],
        ['3rd person sg — hij', 'heeft', 'is'],
        ['1st person pl — wij', 'hebben', 'zijn'],
        ['2nd person pl — jullie', 'hebben', 'zijn'],
        ['3rd person pl — zij', 'hebben', 'zijn'],
      ],
    },
  },
  {
    id: 'verbum-modalaal',
    title: 'VERBUM — Modaal verbum',
    intro:
      'Modal verbs (kunnen, moeten, willen, mogen, zullen) come first in the sentence; the other verb goes to the END as a full infinitive.',
    rules: [
      'Structure: subject + MODAL + rest + INFINITIVE at the end.',
      'kunnen = can · moeten = must · willen = want to · mogen = may · zullen = will.',
      'The three strong modals switch between WITH -t (after jij) and WITHOUT -t (after hij/zij): jij kunt but hij kan · jij wilt but hij wil · jij zult but hij zal.',
      'Extra: in questions the -t also drops when jij follows the verb — Kan jij goed Engels spreken? · Wil jij een biertje? · Zul jij thuis blijven?',
      'moeten and mogen are regular — always -t: jij moet, hij moet · jij mag, hij mag.',
      'Formal u takes the same form as jij: u kunt, u wilt, u zult, u moet, u mag.',
    ],
    examples: [
      'Hij kan goed Engels spreken.',
      'Jij kunt heel hard werken.',
      'Jij zult vandaag in je huis blijven.',
      'Jullie moeten naar school gaan.',
      'Wij mogen vanavond feest vieren.',
    ],
    table: {
      headers: ['Person', 'kunnen', 'moeten', 'willen', 'mogen', 'zullen'],
      rows: [
        ['1st sg — ik', 'kan', 'moet', 'wil', 'mag', 'zal'],
        ['2nd sg — jij/u', 'kunt', 'moet', 'wil', 'mag', 'zult'],
        ['3rd sg — hij', 'kan', 'moet', 'wil', 'mag', 'zal'],
        ['1st pl — wij', 'kunnen', 'moeten', 'willen', 'mogen', 'zullen'],
        ['2nd pl — jullie', 'kunnen', 'moeten', 'willen', 'mogen', 'zullen'],
        ['3rd pl — zij', 'kunnen', 'moeten', 'willen', 'mogen', 'zullen'],
      ],
    },
  },
  {
    id: 'sentence-structure',
    title: 'Sentence structure — Time · Manner · Place',
    intro:
      'A main clause is Subject + Verb + Time (when) + Manner (how) + Place (where). Manner = HOW it happens: adverbs (snel, rustig, graag), transport or tools (met de trein, met een pen), accompaniment (samen, met mijn vriend). Manner is not the OBJECT — what and to whom have their own positions (see the next section).',
    rules: [
      'Standard order: Subject + Verb + Time + Manner + Place.',
      'Ik ga morgen [time] met de trein [manner] naar Amsterdam [place].',
      'A second verb goes to the very END: Ik wil vandaag [time] rustig [manner] thuis [place] werken [verb 2].',
      'Verb-Second (V2): the conjugated verb is ALWAYS position 2 — if Time, Manner or Place starts the sentence, the subject moves right after it: Morgen ga ik met de trein naar Amsterdam.',
      'Questions invert the same way: Ga jij morgen naar Amsterdam?',
    ],
    examples: [
      'Ik ga morgen met de trein naar Amsterdam.',
      'Ik wil vandaag rustig thuis werken.',
      'Hij werkt in de supermarkt met zijn beste vriend.',
      'De man luistert om acht uur naar de radio.',
    ],
    table: {
      headers: ['Position', 'Example 1 (Ik ga …)', 'Example 2 (Ik wil …)'],
      rows: [
        ['Subject', 'Ik', 'Ik'],
        ['Verb (position 2)', 'ga', 'wil'],
        ['Time (when)', 'morgen', 'vandaag'],
        ['Manner (how)', 'met de trein', 'rustig'],
        ['Place (where)', 'naar Amsterdam', 'thuis'],
        ['Second verb (end)', '—', 'werken'],
      ],
    },
  },
  {
    id: 'objecten',
    title: 'Objecten — Direct & Indirect',
    intro:
      'The indirect object (the PERSON, "to whom") and the direct object (the THING, "what") have fixed positions. Pronouns jump forward right after the verb; definite objects come before Time–Manner–Place, indefinite ones after.',
    rules: [
      'Two nouns (no preposition): person FIRST, thing second — Wij geven een goede vriend [indirect] een groot cadeau [direct].',
      'With aan or voor: thing FIRST, then aan/voor + person — Wij geven een groot cadeau [direct] aan een goede vriend [indirect].',
      'One pronoun + one noun: the short pronoun (het, hem, haar, ze, mij, jou) jumps right after the verb — Wij geven hem een groot cadeau. · Wij geven het aan een goede vriend.',
      'Two pronouns: the direct-object pronoun (het, ze) comes before the indirect-object pronoun (hem, haar, mij) — Wij geven het hem. (or: Wij geven het aan hem.)',
      'Combining with Time–Manner–Place: DEFINITE objects (het cadeau, mijn vriend, hem) go BEFORE Time–Manner–Place — Ik geef het cadeau morgen graag.',
      'INDEFINITE objects (een cadeau) go AFTER time and manner — Ik geef morgen graag een cadeau.',
    ],
    examples: [
      'Wij geven hem een groot cadeau.',
      'Wij geven het aan een goede vriend.',
      'Ik geef het cadeau morgen graag.',
      'Ik geef morgen graag een cadeau.',
    ],
  },
  {
    id: 'inversie',
    title: 'Inversie',
    intro:
      'If Time, Manner or Place starts the sentence, the conjugated VERB must still be the SECOND word — the subject moves right after it.',
    rules: [
      'Vanavond + zal + ik + … (verb stays in position 2).',
      'The starting phrase gets a comma in writing: Morgen, werk ik de hele dag thuis.',
      'Questions work the same way: verb first, then subject.',
    ],
    examples: [
      'Vanavond zal ik met mijn vrienden eten.',
      'In de zomer is hij altijd in Frankrijk.',
      'Op zaterdag wil ik naar een concert gaan.',
    ],
    table: {
      headers: ['Position 1', 'Verb', 'Subject', 'Rest'],
      rows: [
        ['Vanavond', 'zal', 'ik', 'met mijn vrienden eten'],
        ['Morgen', 'werk', 'ik', 'de hele dag thuis'],
        ['In oktober', 'is', 'het', 'mijn verjaardag'],
      ],
    },
  },
  {
    id: 'verbum-perfectum',
    title: 'VERBUM — Perfectum',
    intro:
      'The perfectum talks about the past: hebben or zijn + participle, and the participle stands at the END of the sentence.',
    rules: [
      'Regular participles: ge- + stem + t (werken → gewerkt) or ge- + stem + d (horen → gehoord) — the same t-kofschip rule as the past tense.',
      'Motion or change of state verbs take zijn: zijn → geweest, gaan → gegaan, komen → gekomen, verhuizen → verhuisd.',
            'All other verbs take hebben.',
      'A few verbs accept BOTH: rennen, vluchten, klimmen (heeft gerend / is gerend — both correct).',
      'willen in the past: wilde/wilden or wou/wouden — both spellings are correct.',
      'Structure: subject + heb/ben + rest + PARTICIPLE at the end.',
    ],
    examples: [
      'Ik heb niet zo lang voor mijn examen gestudeerd.',
      'Ik heb vandaag een uur naar de Nederlandse radio geluisterd.',
      'Jeffry is vorige week van Amsterdam naar Haarlem verhuisd.',
    ],
    table: {
      headers: ['Person', 'hebben + gewerkt', 'zijn + gegaan'],
      rows: [
        ['1st person sg — ik', 'ik heb gewerkt', 'ik ben gegaan'],
        ['2nd person sg — jij/u', 'jij hebt gewerkt', 'jij bent gegaan'],
        ['3rd person sg — hij', 'hij heeft gewerkt', 'hij is gegaan'],
        ['1st person pl — wij', 'wij hebben gewerkt', 'wij zijn gegaan'],
        ['2nd person pl — jullie', 'jullie hebben gewerkt', 'jullie zijn gegaan'],
        ['3rd person pl — zij', 'zij hebben gewerkt', 'zij zijn gegaan'],
      ],
    },
  },
  {
    id: 'verbum-separabel',
    title: 'VERBUM — Separabel',
    intro:
      'Separable verbs (scheidbare werkwoorden) are made of a preposition/particle + a verb, forming a new meaning: stappen → instappen (get in), uitstappen (get out). They split in the sentence: the verb goes in position 2, the particle goes to the END.',
    rules: [
      'Present tense: the particle goes to the END of the sentence — Hij stapt bij het Centraal Station in. · Hij neemt de plattegrond mee.',
      'Middle parts (time, place) stand between the verb and the particle: Ik neem mijn broodje mee.',
      'Simple past: the verb goes to the past and the particle stays at the END — Kirsten stapte bij het Centraal Station in. · Hij nam de plattegrond mee.',
      'Perfectum: the particle wraps around ge- in front of the participle — regular: stappen → gestapt → ingestapt; irregular: nemen → genomen → meegenomen. Hij is bij het Centraal Station ingestapt.',
      'With a modal verb: the infinitive stays ONE word at the end — U kunt direct instappen. · U mag de plattegrond meenemen.',
      'With hoeven + te: te stands between the particle and the verb — U hoeft nog niet in te stappen. · U hoeft de plattegrond niet mee te nemen.',
      'Imperative: stem at the START, particle at the END — Stap nog niet in! Polite with u: stem + t — Neemt u de plattegrond maar mee.',
      'Questions: Hoe laat spreken wij morgen af?',
    ],
    examples: [
      'Daar komt hij net aan. (aankomen)',
      'Ik ben Kirsten in Amsterdam tegengekomen. (tegenkomen)',
      'Ik reken de koffie af. (afrekenen)',
      'U hoeft alleen maar de straat over te steken. (oversteken)',
      'Hij belt in de avond altijd zijn broer op.',
      'Zij leveren morgen de opdracht in.',
      'Kom je ' + "'s" + ' ochtends of ' + "'s" + ' middags op Schiphol aan?',
    ],
    table: {
      headers: ['Form', 'meenemen', 'instappen'],
      rows: [
        ['Infinitive', 'meenemen', 'instappen'],
        ['Present (ik)', 'ik neem mee', 'ik stap in'],
        ['Present (jij)', 'jij neemt mee', 'jij stapt in'],
        ['Present (wij)', 'wij nemen mee', 'wij stappen in'],
        ['Past (ik/wij)', 'nam mee / namen mee', 'stapte in / stapten in'],
        ['Perfectum', 'heeft meegenomen', 'is ingestapt'],
        ['Modal (infinitive)', 'U mag het meenemen', 'U kunt direct instappen'],
        ['Met hoeven + te', 'U hoeft het niet mee te nemen', 'U hoeft nog niet in te stappen'],
        ['Imperative', 'Neemt u de plattegrond maar mee', 'Stap nog niet in!'],
      ],
    },
  },
  {
    id: 'conjuncties-1',
    title: 'Conjuncties 1 — maar · en · dus · of · want',
    intro:
      'These five conjunctions connect two HOOFDZINNEN (main clauses). They do NOT change the word order: both halves keep subject + verb, and the conjunction itself stands between them.',
    rules: [
      'en = and · maar = but · dus = so · of = or · want = because',
      'Both halves keep their own subject + verb: Ik ben moe, dus ik ga slapen.',
      'want gives a reason: Ik leer Nederlands, want ik wil het examen goed doen.',
      'These are the only five in this course — the full set that joins two main clauses.',
    ],
    examples: [
      'Zomerhitte is Nederlands gesproken en de film is ondertiteld.',
      'Het spijt me, maar No Country for Old Men is al om kwart voor acht begonnen.',
      'Ik heb veel dorst, dus ik drink een glas water.',
      'Ik ga op vakantie naar Engeland of ik ga op vakantie naar Frankrijk.',
      'Ik leer Nederlands, want ik wil het examen goed doen.',
    ],
  },
  {
    id: 'conjuncties-2',
    title: 'Conjuncties 2 — subjunctions (verb at the END)',
    intro:
      'These conjunctions (subjunctions) connect a HOOFDZIN (main clause) with a BIJZIN (sub-clause). The bijzin sends its conjugated verb to the END: conjunction + subject + rest + conjugated verb (+ other verbs).',
    rules: [
      'omdat = because · hoewel = although · terwijl = while · nadat = after · als = if · dat = that · voordat = before · zodra = as soon as · toen = when (past).',
      'Bijzin word order: CONJUNCTION + subject + rest + VERB at the end: Ik denk eraan, omdat ik een nieuwe portemonnee heb.',
      'No other verbs in the bijzin? The conjugated verb is the last word: … nadat mijn portemonnee gestolen is.',
      'Past perfect bijzin: ending with the conjugated verb OR the past participle are both correct: … nadat mijn portemonnee gestolen was / … nadat mijn portemonnee gestolen is geweest.',
      'Modal + infinitive inside the bijzin keeps its order at the end: … omdat we moeten wachten. · … als ik kan helpen.',
      'Bijzin FIRST? Then the main clause uses INVERSIE: Omdat ik een nieuwe portemonnee heb, denk ik er echt goed aan.',
      'want vs omdat — both mean "because", but the word order differs: Ik leer Nederlands, want ik wil het examen goed doen. · Ik leer Nederlands, omdat ik in Nederland wil werken.',
    ],
    examples: [
      'Ik leer Nederlands omdat ik in Nederland wil werken.',
      'Ik heb het meteen gedaan, hoewel het eigenlijk niet praktisch was.',
      'De portemonnee is gestolen terwijl mijn collega op het toilet was.',
      'Ik ga naar de politie nadat mijn portemonnee gestolen is.',
      'Ik ga naar de politie als mijn portemonnee gestolen is.',
      'Voordat we naar huis gaan, willen we nog wat drinken in dat café.',
    ],
  },
  {
    id: 'conjuncties-3',
    title: 'Conjuncties 3 — overview table',
    intro:
      'Two families, one table. LEFT: joins two main clauses — both keep subject + verb (Conjuncties 1). RIGHT: starts a bijzin — the conjugated verb goes to the END of the bijzin (Conjuncties 2). The meaning can be identical and the word order still differs: want vs omdat.',
    rules: [
      'Main-clause side: both halves keep subject + verb — Ik leer Nederlands, want ik wil het examen goed doen.',
      'Bijzin side: verb moves to the end — Ik leer Nederlands, omdat ik in Nederland wil werken.',
      'Bijzin first? Then the main clause inverts: Omdat ik in Nederland wil werken, leer ik Nederlands.',
    ],
    examples: [
      'Ik blijf thuis, omdat ik ziek ben.',
      'Ik luister naar muziek terwijl ik huiswerk maak.',
      'Ik ga naar de politie als mijn portemonnee gestolen is.',
    ],
    table: {
      headers: ['Joins two main clauses (verb stays position 2)', 'Subclause — verb goes to the END'],
      rows: [
        ['en (and)', 'omdat (because)'],
        ['maar (but)', 'hoewel (although)'],
        ['dus (so)', 'als (if)'],
        ['of (or)', 'dat (that)'],
        ['want (because)', 'terwijl (while)'],
        ['', 'nadat (after) · voordat (before)'],
        ['', 'zodra (as soon as) · toen (when, past)'],
      ],
    },
  },
  {
    id: 'pluralis',
    title: 'Pluralis',
    intro:
      'Dutch plurals fall into three groups: -en, -s, and irregular forms. With numbers (time, hours, weight, measures) the noun often keeps its SINGULAR form: ik woon hier al 20 jaar · twee uur les · twee kilo.',
    rules: [
      'GROUP 1 — the regular -en ending: de boodschap → de boodschappen (double the consonant) · de tomaat → de tomaten (drop one vowel) · de persoon → de personen.',
      'GROUP 2 — the -s ending, used for words ending in an unstressed l, m, n, r, e or -je: de buitenlander → buitenlanders · de komkommer → komkommers · de aardappel → aardappels · het spekje → spekjes · de kantine → kantines.',
      'GROUP 2 (continued) — after a, i, o, u or y, insert an apostrophe: de paprika → paprika\'s · de auto → auto\'s · het menu → menu\'s · de hobby → hobby\'s.',
      'GROUP 3 — irregular plurals to memorise: de stad → de steden · het kind → de kinderen · het ei → de eieren.',
      'With numbers, measurement nouns keep the singular: ik woon hier al 20 jaar (not jaren) · twee uur les · twee kilo · drie kilometer.',
    ],
    examples: [
      'Ik heb een dochter → ik heb twee dochters.',
      'Mag ik alsjeblieft een kleine courgette, twee gele paprika\'s en zes mooie tomaten?',
      'Ik woon hier al 20 jaar. (geen meervoud)',
      'Ik heb twee uur les — dat is dan 8 euro.',
    ],
    table: {
      headers: ['Rule', 'Singular', 'Plural'],
      rows: [
        ['-en (regular)', 'boodschap · persoon', 'boodschappen · personen'],
        ['drop one vowel', 'boot · school · tomaat', 'boten · scholen · tomaten'],
        ['double consonant', 'bal · mat · pot', 'ballen · matten · potten'],
        ['mixed vowels (no doubling)', 'boek · wiel', 'boeken · wielen'],
        ['unstressed l/m/n/r/e → -s', 'aardappel · komkommer · kantine', 'aardappels · komkommers · kantines'],
        ['-je → -s', 'spekje · kopje', 'spekjes · kopjes'],
        ["a/i/o/u/y → -'s", 'paprika · auto · hobby', "paprika's · auto's · hobby's"],
        ['irregular (memorise)', 'stad · kind · ei', 'steden · kinderen · eieren'],
      ],
    },
  },
  {
    id: 'comparatief-superlatief',
    title: 'Comperatief / Superlatief',
    intro: 'Comparative (-r, than…) compares two things; superlative (-st, the most) says which one tops the list.',
    rules: [
      'Comparative: adjective + r + dan (groot → groter dan · snel → sneller dan).',
      'Superlative: adjective + st, usually with de/het: de grootste.',
      'Spelling: koud → kouder (extra r after d), dik → dikker.',
      'Adjectives ending in -r insert -d: duur → duurder → duurst.',
      'het + superlative = "the biggest": het grootst · De roze trui past het best.',
      'Comparative or superlative before a noun takes -e: een leukere kleur · de leukste.',
      'Comparing equal things: even / net zo + adjective + als — Mijn kamer is even groot als jouw kamer.',
      'graag → liever → liefst: Ik eet het liefst spaghetti.',
      'dan = than · even/net zo … als = as … as.',
    ],
    examples: [
      'Mijn zus is langer dan mijn broer.',
      'Zeven uur huiswerk per dag is meer.',
      'Australië is nog verder weg.',
    ],
    table: {
      headers: ['Adjective', 'Comparatief', 'Superlatief'],
      rows: [
        ['groot', 'groter', 'grootst'],
        ['snel', 'sneller', 'snelst'],
        ['goed', 'beter', 'best'],
        ['veel', 'meer', 'meest'],
        ['weinig', 'minder', 'minst'],
      ],
    },
  },
  {
    id: 'negatie',
    title: 'Negatie — niet of geen',
    intro:
      'Dutch has two ways to negate: niet (like English "not") and geen (like "no"). geen REPLACES the indefinite article een; niet negates everything else.',
    rules: [
      'geen replaces een (and the article slot) before a noun: Heb je een balkon? — Nee, ik heb geen balkon. · Ik heb geen geld. · Zij heeft geen grote kamer.',
      'niet comes BEFORE adjectives: De kamer is niet groot. · Ik vind kip niet lekker.',
      'niet comes BEFORE set phrases with verbs: John houdt niet van koffie. · Ik heb dit boek niet nodig.',
      'niet comes at the END of the sentence when negating the whole rest: Ik betaal het eten niet.',
      'niet before preposition phrases: De flat is niet ver van het centrum. · Ik ga niet naar het feest.',
    ],
    examples: [
      'Ik heb geen idee.',
      'De kamer is niet zonnig.',
      'Ik betaal het eten niet.',
      'We hebben geen tuin en geen balkon.',
      'Dit is niet mijn fiets.',
    ],
  },
  {
    id: 'demonstratief',
    title: 'Demonstratief — dit · deze · dat · die',
    intro:
      'Demonstratives point at something: near (hier) vs far (daar), and de-word vs het-word. They follow the same pattern as the articles.',
    rules: [
      'Memory trick: DE-words get an E (deze · die); HET-words get a T (dit · dat).',
      'Plurals always take deze/die (de-words): deze boeken · die tafels.',
      'They also work WITHOUT a noun — the noun is implied because you are pointing at it or it was mentioned earlier: Dat is mooi. · Die is van mij.',
    ],
    examples: [
      'Deze broek is te wijd. (de, hier)',
      'Pak je deze rode paprika of die groene? (de, hier/daar)',
      'Wie is die docent daar in de kantine? (de, daar)',
      'dit geld (het, hier) · dat buurthuis (het, daar)',
    ],
    table: {
      headers: ['Noun type', 'hier (near)', 'daar (far)'],
      rows: [
        ['de-word', 'deze', 'die'],
        ['het-word', 'dit', 'dat'],
        ['plural', 'deze', 'die'],
      ],
    },
  },
]
