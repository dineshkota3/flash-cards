// Reading notes for the A2 Writing exam grammar sections (order follows the
// InburgeringOnline "Writing A2 → B: Grammatica" course; examples are drawn
// from that course's exercises).

export interface GrammarTopic {
  id: string
  title: string
  intro: string
  rules: string[]
  examples: string[]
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
      'Professions take de: de docent, de doctor.',
      'For everything else, memorise the article with the word.',
    ],
    examples: ['de tafel → de tafels', 'het boek → de boeken', 'het meisje (diminutief)', 'de opleiding (-ing)', 'het fietsen (infinitief)'],
  },
  {
    id: 'pronomina-subject',
    title: 'PRONOMEN — Subject',
    intro:
      'Subject pronouns replace the person or thing doing the action. Match the pronoun to the person: one man = hij, one woman = zij, a group = zij/wij, talking TO someone = jij/jullie/u.',
    rules: [
      'ik (I) · jij / je (you, informal) · u (you, formal) · hij (he) · zij / ze (she) · het (it)',
      'wij / we (we) · jullie (you, plural) · zij / ze (they)',
      'One name or one person = hij/zij. Two or more names = wij/zij (plural).',
      'u takes the same verb form as hij (u komt), jullie takes the plural form (jullie komen).',
    ],
    examples: [
      'Dat is Prajeet. Hij komt uit India.',
      'Mijn naam is Berry. Ik kom uit Nederland.',
      'Ik zie daar Lucie en Chantalle. Zij komen uit Frankrijk.',
      'Hoi Ali, hoi Farah. Waar komen jullie vandaan?',
      'Goedemorgen meneer De Koning. Waar komt u vandaan?',
    ],
  },
  {
    id: 'pronomina-possessief',
    title: 'PRONOMEN — Possessief',
    intro: 'Possessive pronouns say who something belongs to: mijn, jouw, zijn, haar, ons/onze, jullie, hun.',
    rules: [
      'ik → mijn · jij → jouw (short: je) · hij → zijn · zij → haar',
      'wij → ons / onze · jullie → jullie · zij (plural) → hun',
      'ons before a het-word (ons huis) · onze before a de-word or a plural (onze fiets, onze kinderen).',
      'After a name you also use a possessive: Berry en zijn vrouw.',
    ],
    examples: [
      'Hoi Ali en Farah, wat is jouw adres?',
      'Dat is Berry en zijn vrouw heet Samantha.',
      'Ik ben Yuki, mijn man heet Hiro en onze dochter heet Miki.',
      'Berry en Samantha zijn met hun vrienden in het café.',
      'Meneer De Koning, uw suite is op de tweede verdieping.',
    ],
  },
  {
    id: 'pronomina-object',
    title: 'PRONOMEN — Object',
    intro: 'Object pronouns replace the person or thing receiving the action: mij, jouw, hem, haar, ons, jullie, hen.',
    rules: [
      'ik → mij (me) · jij → jou (je) · hij → hem · zij → haar',
      'wij → ons · jullie → jullie · zij (plural) → hen',
      'Object pronouns stand after the verb or preposition: Ik zie haar. Ik kan ze nergens vinden.',
    ],
    examples: [
      'Hoi Ali, mag ik jou iets vragen?',
      'Mijn man geeft mij bloemen op mijn verjaardag.',
      'We hebben een vraag. Wie kan ons helpen?',
      'Ik moet naar zaal 2.3 maar ik kan hem niet vinden.',
    ],
  },
  {
    id: 'verbum-regular',
    title: 'VERBUM — Regular (present tense)',
    intro: 'The present tense is built from the stem (infinitive minus -en).',
    rules: [
      'ik = stem (werken → ik werk)',
      'jij / hij / zij / u = stem + t (jij werkt, hij werkt)',
      'wij / jullie / zij (plural) = full infinitive (wij werken)',
      'If the stem ends in -t, jij/hij add nothing extra: hij zet, hij kost.',
      'Question order: Verb + subject? (Waar kom jij vandaan? / Kom jij vandaag?)',
    ],
    examples: ['Ik werk thuis. · Jij werkt in de supermarkt.', 'Wij beginnen om negen uur.', 'Hij zet de tas op de tafel.'],
  },
  {
    id: 'verbum-hebben-zijn',
    title: 'VERBUM — Hebben / Zijn',
    intro: 'hebben (to have) and zijn (to be) are irregular — memorise them; you need them constantly, also for the perfectum.',
    rules: [
      'hebben: ik heb · jij hebt · hij heeft · wij hebben',
      'zijn: ik ben · jij bent · hij is · wij zijn',
      'Hoe gaat het? — Het gaat goed. (zijn in questions)',
    ],
    examples: ['Ik heb een vraag.', 'Hij heeft bruin haar.', 'Wij zijn met vrienden in het café.', 'Mijn verjaardag is in oktober.'],
  },
  {
    id: 'verbum-modalaal',
    title: 'VERBUM — Modaal verbum',
    intro:
      'Modal verbs (kunnen, moeten, willen, mogen, zullen) come first in the sentence; the other verb goes to the END as a full infinitive.',
    rules: [
      'kunnen = can · moeten = must/have to · willen = want to · mogen = may/be allowed to · zullen = will (future/promise)',
      'Structure: subject + MODAL + rest + INFINITIVE at the end.',
      'Irregular present: ik kan, jij kunt, hij kan · ik wil, jij wil, hij wil · ik mag, jij mag',
      'Formal: u moet / u kunt (same as hij).',
    ],
    examples: [
      'Hij kan goed Engels spreken.',
      'Jullie moeten naar school gaan.',
      'Ik wil een biertje drinken.',
      'Wij mogen vanavond feest vieren.',
      'U moet de rekening betalen.',
    ],
  },
  {
    id: 'sentence-structure',
    title: 'Sentence structure — the Rest',
    intro:
      'A basic sentence is Subject + Verb + the Rest. The Rest has its own order: TIME comes first, then PLACE, then the other details (manner, with whom…).',
    rules: [
      'Subject + Verb + TIME + PLACE + rest: Hij werkt in de supermarkt met zijn beste vriend.',
      'De man luistert om acht uur naar de radio. (time first)',
      'Het meisje slaapt op de kamer met haar zusje. (place, then with whom)',
      'Wij geven aan een goede vriend een groot cadeau.',
    ],
    examples: [
      'Ik eet vanavond met mijn vrienden. (time)',
      'Jullie beginnen om zes uur met eten.',
      'Ik woon al twee jaar in een dorp.',
    ],
  },
  {
    id: 'inversie',
    title: 'Inversie',
    intro:
      'If the sentence starts with something other than the subject (time, place…), the VERB must still be the SECOND word — the subject moves after the verb. This is inversion.',
    rules: [
      'Vanavond + zal + ik + … (verb stays in position 2)',
      'The starting phrase gets a comma in writing: Morgen, werk ik de hele dag thuis.',
      'Questions work the same way: verb first, then subject.',
    ],
    examples: [
      'Vanavond zal ik met mijn vrienden eten.',
      'In de zomer is hij altijd in Frankrijk.',
      'Morgen werk ik de hele dag thuis.',
      'Op zaterdag wil ik naar een concert gaan.',
    ],
  },
  {
    id: 'verbum-perfectum',
    title: 'VERBUM — Perfectum',
    intro:
      'The perfectum talks about the past: hebben or zijn + participle, and the participle stands at the END of the sentence.',
    rules: [
      'Regular participles: ge- + stem + t (werken → gewerkt) or ge- + stem + d (horen → gehoord) — the same t-kofschip rule as the past tense.',
      'Motion or change of state verbs take zijn: zijn (geweest), gaan (gegaan), komen (gekomen), verhuizen (verhuisd).',
      'All other verbs take hebben.',
      'Structure: subject + heb/ben + rest + PARTICLE at the end.',
    ],
    examples: [
      'Ik heb niet zo lang voor mijn examen gestudeerd.',
      'Ik heb vandaag een uur naar de Nederlandse radio geluisterd.',
      'We hebben in het café een cappuccino besteld.',
      'Jeffry is vorige week van Amsterdam naar Haarlem verhuisd.',
    ],
  },
  {
    id: 'verbum-separabel',
    title: 'VERBUM — Separabel',
    intro:
      'Separable verbs (meenemen, opbellen, uitstappen…) split in the sentence: the verb goes in position 2, the particle goes to the END.',
    rules: [
      'Present: Ik stap altijd bij de Herenstraat uit. · Wij doen met het evenement mee.',
      "The middle parts (time, place) stand between the verb and the particle: Ik neem 's ochtends mijn broodje mee.",
      'In the perfectum the particle wraps around ge-: meegenomen, opgebeld, ingestapt.',
      'Questions: Hoe laat spreken wij morgen af?',
    ],
    examples: [
      'Hij belt in de avond altijd zijn broer op.',
      'Zij leveren morgen de opdracht in.',
      "Kom je 's ochtends of 's middags op Schiphol aan?",
    ],
  },
  {
    id: 'conjuncties-1',
    title: 'Conjuncties 1 — maar · en · dus · of · want',
    intro:
      'These five conjunctions connect two complete sentences. They do NOT change the word order: both sentences keep subject + verb.',
    rules: [
      'en = and · maar = but · dus = so · of = or · want = because',
      'Both halves keep their own subject + verb: Ik ben moe, dus ik ga slapen.',
      'want gives a reason: Ik leer Nederlands, want ik wil het examen goed doen.',
    ],
    examples: [
      'Ik heb veel dorst, dus ik drink een glas water.',
      'Hij woont in Nederland, maar zijn broer woont in Polen.',
      'Ik wil op vakantie, maar ik heb geen geld.',
      'Ik ga naar het park, of ik ga zwemmen.',
    ],
  },
  {
    id: 'conjuncties-2',
    title: 'Conjuncties 2',
    intro:
      'The second set of conjunctions (omdat, dat, als, terwijl…) push the verb of that clause to the END of the clause — the opposite of Conjuncties 1.',
    rules: [
      'omdat = because (reason): Ik blijf thuis, omdat ik ziek ben. (verb ben at the end)',
      'dat = that: Ik denk dat hij vandaag komt.',
      'als = if/when: Als ik tijd heb, ga ik met je mee.',
      'In the main clause the word order stays normal.',
    ],
    examples: [
      'Ik blijf thuis, omdat ik ziek ben.',
      'Ik denk dat hij vandaag komt.',
    ],
  },
  {
    id: 'pluralis',
    title: 'Pluralis',
    intro: 'Most plurals take -en; spelling decides the exact form.',
    rules: [
      'Two vowels in the singular? Drop one in the plural: boot → boten · school → scholen · tomaat → tomaten.',
      'One vowel + one consonant? Double the consonant: bal → ballen · mat → matten · pot → potten.',
      'Exception (mixed vowels, no doubling): boek → boeken · wiel → wielen.',
      'Words ending in -je take -s: kopje → kopjes. Loanwords often take -s: computer → computers.',
    ],
    examples: [
      'Ik heb een dochter → ik heb twee dochters.',
      'Ik heb een tafel → ik heb twee tafels.',
      'Ik heb een buurman → ik heb twee buren.',
    ],
  },
  {
    id: 'comparatief-superlatief',
    title: 'Comperatief / Superlatief',
    intro: 'Comparative (-r than…) compares two things; superlative (-st, the most) says which one tops the list.',
    rules: [
      'Comparative: adjective + r + dan (groot → groter dan · snel → sneller dan).',
      'Superlative: adjective + st (groot → grootst · snel → snelst), usually with de/het: de grootste.',
      'Irregular: goed → beter → best · veel → meer → meest · weinig → minder → minst.',
      'Adjectives ending in -d/-t add -r/-st with doubling: koud → kouder, maar: dik → dikker.',
    ],
    examples: [
      'Mijn zus is langer dan mijn broer.',
      'Zeven uur huiswerk per dag is meer.',
      'Een diamant is duurder.',
      'Australië is nog verder weg.',
    ],
  },
  {
    id: 'negatie',
    title: 'Negatie — niet of geen',
    intro: 'Dutch has two ways to negate: geen negates an indefinite noun, niet negates everything else.',
    rules: [
      'geen + noun without an article: Ik heb geen geld. · Hij heeft geen tijd.',
      'niet for verbs, adjectives, and definite nouns: Ik werk niet. · Het is niet duur. · Ik drink de koffie niet.',
      'niet usually stands after the direct object / rest, and before preposition phrases: Ik ga niet naar het feest.',
    ],
    examples: [
      'Ik heb geen geld.',
      'Ik werk niet op zaterdag.',
      'Dit is niet mijn fiets.',
    ],
  },
  {
    id: 'demonstratief',
    title: 'Demonstratief — dit · deze · dat · die',
    intro: 'Demonstratives point at something: near (hier) vs far (daar), and de-word vs het-word.',
    rules: [
      'de-word + hier → deze: deze tafel · de-word + daar → die: die tafel.',
      'het-word + hier → dit: dit boek · het-word + daar → dat: dat boek.',
      'Plurals always take deze/die (de-words): deze boeken · die tafels.',
    ],
    examples: [
      'de tafel (hier) → deze tafel',
      'het boek (daar) → dat boek',
      "de collega's (hier) → deze collega's",
    ],
  },
]
