// The techniques behind the « Techniques » tab. Same shape as the glossary:
// id, three terms, a drawing key (drawings/techniques.js), a French and an
// English explanation, and at least one source id. Add an entry here and it
// appears; no other file has to change.

export const TECHNIQUES = [
  {
    id: 'sous-solage',
    term: { fr: 'Sous-solage', de: 'Untergrundlockerung', en: 'Subsoiling' },
    drawing: 't-sous-solage',
    body: {
      fr: 'Le sous-solage fend le sol en profondeur, sous la couche labourée, sans le retourner. Il rétablit la circulation de l’eau et de l’air, et casse les semelles de labour ou les compactions. Il se pratique avec une sous-soleuse, de préférence sur un sol sec, et coûte beaucoup d’énergie.',
      en: 'Subsoiling cracks the soil deep down, below the plough layer, without turning it over. It restores water and air movement and breaks plough pans or compaction. It is done with a subsoiler, preferably on dry soil, and takes a lot of power.',
    },
    sources: ['wiki-sous-soleuse'],
  },
  {
    id: 'decompactage',
    term: { fr: 'Décompactage', de: 'Tiefenlockerung', en: 'Deep loosening' },
    alt: { fr: 'ameublissement profond', en: 'decompaction' },
    unsure: ['en'],
    drawing: 't-decompactage',
    body: {
      fr: 'Le décompactage ameublit le sol en profondeur sans le retourner, sur 25 à 45 cm selon les sources, à l’endroit où s’est formée une semelle ou une zone tassée. Il se pratique avec un décompacteur, un fissurateur ou un ripper, quand le tassement est réel et plutôt sur sol sec. Il se distingue du labour, qui retourne la couche arable, et du sous-solage, qui fend plus bas, sous la couche labourée.',
      en: 'Decompaction loosens the soil deep down without turning it over, to 25–45 cm depending on the source, where a plough pan or a compacted layer has formed. It is done with a decompactor, a fissurer or a ripper, when compaction is really there and preferably on dry soil. It differs from ploughing, which turns the topsoil over, and from subsoiling, which cracks deeper, below the plough layer.',
    },
    note: {
      fr: 'La frontière avec le sous-solage reste subjective : le décompactage travaille dans la couche cultivée, le sous-solage descend sous elle.',
      en: 'The boundary with subsoiling remains subjective: decompaction works within the cultivated layer, subsoiling goes below it.',
    },
    sources: ['wiki-decompacteur', 'tracteur-decompacteur', 'wiki-sous-soleuse'],
  },
  {
    id: 'labour',
    term: { fr: 'Labour', de: 'Pflügen', en: 'Ploughing' },
    alt: { fr: 'labourage' },
    drawing: 't-labour',
    body: {
      fr: 'Le labour, ou labourage, retourne la couche arable avec une charrue pour préparer un lit de semence et enfouir résidus et amendements. Le retournement désigne l’inversion de la bande de terre, pas l’opération entière. Dans la charrue à socs, le soc coupe la bande et le versoir la retourne ; une sous-soleuse, elle, n’a ni soc ni versoir et fend le sol sans le retourner. On distingue les labours légers (10 à 15 cm), moyens (15 à 30 cm), profonds (30 à 40 cm) et, au-delà de 40 cm, le défoncement. C’est le travail du sol le plus profond et le plus énergivore. Répété à la même profondeur, il peut créer une semelle compacte que le sous-solage devra ensuite casser.',
      en: 'Ploughing, or labourage in French, turns the topsoil over with a plough to prepare a seedbed and bury residues and amendments. “Retournement” names the inversion of the furrow slice, not the whole operation. In a mouldboard plough, the share cuts the slice and the mouldboard turns it; a subsoiler, by contrast, has neither share nor mouldboard and cracks the soil without turning it. French distinguishes light ploughing (10–15 cm), medium (15–30 cm), deep (30–40 cm) and, beyond 40 cm, défoncement. It is the deepest and most energy-hungry tillage operation. Repeated at the same depth, it can create a compact pan that subsoiling then has to break.',
    },
    sources: ['wiki-labour', 'wiki-charrue'],
  },
  {
    id: 'travail-du-sol',
    term: { fr: 'Travail du sol', de: 'Bodenbearbeitung', en: 'Tillage' },
    drawing: 't-travail-du-sol',
    body: {
      fr: 'Le travail du sol regroupe toutes les opérations qui préparent ou entretiennent la couche cultivée : labour, déchaumage, hersage, fraisage, buttage. On distingue le travail profond, le travail superficiel et, depuis peu, les méthodes sans retournement qui laissent la structure en place.',
      en: 'Tillage covers every operation that prepares or maintains the cultivated layer: ploughing, stubble work, harrowing, rotary tilling, ridging. Deep tillage, shallow tillage and the more recent no-inversion methods that keep the structure in place are distinguished.',
    },
    sources: ['wiki-travail-sol'],
  },
  {
    id: 'dechaumage',
    term: { fr: 'Déchaumage', de: 'Stoppelbearbeitung', en: 'Stubble cultivation' },
    alt: { fr: 'déchaumer' },
    drawing: 't-dechaumage',
    body: {
      fr: 'Le déchaumage est un travail superficiel du sol réalisé après la récolte, pour casser et enfouir les chaumes et les résidus de la culture précédente. Il accélère la décomposition des pailles, fait lever les graines d’adventices que l’on détruit ensuite, et limite certains ravageurs. Un travail trop profond (plus de 5 à 7 cm) dessèche le sol ; les passages répétés consomment du carburant et peuvent tasser le sol.',
      en: 'Stubble cultivation is a shallow soil-working pass made after harvest to break up and bury the stubble and residues of the previous crop. It speeds up straw decomposition, brings weed seeds up to germinate so they can be destroyed, and limits some pests. Working too deep (more than 5–7 cm) dries the soil; repeated passes use fuel and can compact the ground.',
    },
    sources: ['wiki-dechaumage', 'wiki-grubber'],
  },
  {
    id: 'composter',
    term: { fr: 'Composter', de: 'Kompostieren', en: 'Composting' },
    drawing: 't-compost',
    body: {
      fr: 'Composter, c’est laisser des déchets végétaux et de cuisine se décomposer à l’air, en tas ou en bac, jusqu’à obtenir un amendement riche en humus. Les micro-organismes font monter la température vers 40–45 °C, puis 60–70 °C. Un compost mûr demande en général de six mois à un an.',
      en: 'Composting lets plant and kitchen waste break down in air, in a heap or a bin, into a humus-rich amendment. Micro-organisms raise the temperature to about 40–45 °C, then 60–70 °C. A mature compost usually takes six months to a year.',
    },
    sources: ['wiki-compost'],
  },
  {
    id: 'faux-semis',
    term: { fr: 'Faux semis', de: 'Falsches Saatbett', en: 'Stale seedbed' },
    unsure: ['de'],
    drawing: 't-faux-semis',
    body: {
      fr: 'Le faux semis consiste à travailler la surface (1 à 5 cm) comme pour semer, puis à laisser germer les graines d’adventices et à détruire les plantules avant la vraie culture. On sème ou on plante trois à quatre semaines plus tard. L’opération peut être répétée, ce qui réduit le stock de graines du sol.',
      en: 'A stale seedbed means working the surface (1–5 cm) as if sowing, then letting weed seeds germinate and destroying the seedlings before the real crop. Sowing or planting follows three to four weeks later. The operation can be repeated, which reduces the soil’s seed bank.',
    },
    sources: ['wiki-faux-semis'],
  },
  {
    id: 'engrais-verts',
    term: { fr: 'Engrais verts', de: 'Gründüngung', en: 'Green manure / cover crop' },
    alt: { en: 'cover crop' },
    drawing: 't-engrais-verts',
    body: {
      fr: 'Un engrais vert est une culture semée pour couvrir le sol entre deux cultures principales, puis enfouie ou laissée en paillis. Il limite l’érosion, améliore la structure et capture les nutriments. Les légumineuses (trèfle, vesce, luzerne) fixent l’azote de l’air grâce à des bactéries vivant sur leurs racines.',
      en: 'A green manure is a crop sown to cover the soil between two main crops, then buried or left as mulch. It limits erosion, improves structure and catches nutrients. Legumes (clover, vetch, lucerne) fix nitrogen from the air with bacteria living on their roots.',
    },
    sources: ['wiki-engrais-vert'],
  },
  {
    id: 'broyat',
    term: { fr: 'Broyat', de: 'Mulch / Holzhackschnitzel', en: 'Mulch / wood chips' },
    drawing: 't-broyat',
    body: {
      fr: 'Le broyat est le matériau obtenu en broyant branches et déchets verts. Étendu sur le sol, il forme un paillis qui limite l’évaporation, freine les adventices et protège la surface de l’érosion. Il peut aussi être incorporé au compost ou laissé au pied des arbres et des haies.',
      en: 'Mulch or wood chips come from shredding branches and green waste. Spread on the soil, they form a mulch that limits evaporation, slows weeds and protects the surface from erosion. They can also go into the compost or be left around trees and hedges.',
    },
    sources: ['wiki-paillage', 'wiki-broyeur'],
  },
  {
    id: 'goutte-a-goutte-technique',
    term: { fr: 'Irrigation goutte-à-goutte', de: 'Tröpfchenbewässerung', en: 'Drip irrigation' },
    drawing: 't-goutte',
    body: {
      fr: 'L’irrigation goutte-à-goutte apporte l’eau directement aux racines, à faible débit, par des goutteurs régulièrement espacés. La technique moderne naît en Israël en 1959. Enterrée, elle permettrait jusqu’à 30 % d’économie d’eau et d’azote, et se contente d’une pression d’un bar au lieu d’environ cinq pour l’aspersion.',
      en: 'Drip irrigation brings water straight to the roots, at a low rate, through regularly spaced emitters. The modern technique was born in Israel in 1959. Buried, it can save up to 30% of water and nitrogen, and needs only one bar of pressure instead of about five for sprinkling.',
    },
    sources: ['wiki-goutte'],
  },
  {
    id: 'travail-superficiel',
    term: { fr: 'Travail superficiel', de: 'Flache Bodenbearbeitung', en: 'Shallow tillage' },
    alt: { de: 'Sekundärbodenbearbeitung' },
    drawing: 't-travail-superficiel',
    body: {
      fr: 'Le travail superficiel agit sur une dizaine de centimètres, parfois jusqu’à 15 cm, sans descendre sous la couche labourée. Il prépare le lit de semence, casse les mottes, nivelle la surface et enfouit légèrement les résidus. On l’effectue avec une herse, un déchaumeur, une rotative ou un rouleau. En allemand, la préparation du lit de semence (Saatbettbereitung) se limite en général aux 10 cm supérieurs.',
      en: 'Shallow tillage works the top ten centimetres or so, sometimes up to 15 cm, without going below the plough layer. It prepares the seedbed, breaks clods, levels the surface and lightly buries residues. It is done with a harrow, a stubble cultivator, a rotary harrow or a roller. In German, seedbed preparation (Saatbettbereitung) is generally limited to the top 10 cm.',
    },
    sources: ['wiki-travail-sol', 'wiki-herse', 'wiki-bodenbearbeitung'],
  },
  {
    id: 'hersage',
    term: { fr: 'Hersage', de: 'Eggen', en: 'Harrowing' },
    drawing: 't-hersage',
    body: {
      fr: 'Le hersage est le passage de la herse sur un sol déjà travaillé. Il casse les mottes, nivelle la surface, recouvre légèrement les semis et arrache les jeunes adventices. La herse classique travaille sur moins de 10 cm ; la herse étrille sert au désherbage mécanique des cultures. Un hersage trop énergique peut déchausser les plantules et favoriser l’érosion.',
      en: 'Harrowing is the pass of a harrow over already-worked soil. It breaks clods, levels the surface, lightly covers seed and pulls up young weeds. A conventional harrow works to less than 10 cm; a tine weeder is used for mechanical weeding of crops. Harrowing too hard can lift seedlings out of the soil and encourage erosion.',
    },
    sources: ['wiki-herse', 'wiki-bodenbearbeitung'],
  },
  {
    id: 'fraisage',
    term: { fr: 'Fraisage', de: 'Fräsen', en: 'Rotary tillage' },
    alt: { en: 'rototilling' },
    drawing: 't-fraisage',
    body: {
      fr: 'Le fraisage émiette la couche superficielle avec des lames ou des dents entraînées par la prise de force. Le rotavator tourne autour d’un axe horizontal ; la herse rotative, autour de rotors verticaux. Le fraisage prépare rapidement un lit de semence fin en un seul passage, mais un usage répété peut dégrader la structure et tasser le sol juste sous la zone travaillée.',
      en: 'Rotary tillage crumbles the top layer with blades or tines driven by the power take-off. A rotavator turns about a horizontal axis; a rotary harrow about vertical rotors. Rotary tillage prepares a fine seedbed quickly in one pass, but repeated use can damage structure and compact the soil just below the worked layer.',
    },
    note: {
      fr: 'À distinguer du hersage : le fraisage est animé par la prise de force, le hersage est un simple passage d’outils à dents.',
      en: 'Not to be confused with harrowing: rotary tillage is powered by the power take-off, while harrowing is a simple pass of tined implements.',
    },
    sources: ['wiki-motoculteur', 'wiki-rotary-tiller', 'wiki-bodenbearbeitung'],
  },
  {
    id: 'billonnage',
    term: { fr: 'Billonnage', de: 'Dammkultur', en: 'Ridge tillage' },
    alt: { fr: 'buttage, culture sur billons', en: 'hilling' },
    drawing: 't-billonnage',
    body: {
      fr: 'Le billonnage consiste à former des billons, des bandes de terre surélevées d’environ 15 à 20 cm, séparées par des sillons. On sème ou on plante sur le sommet aplati. Il convient aux sols humides ou argileux, car les racines restent au-dessus de l’eau, et facilite la récolte des pommes de terre, de l’asperge et du raifort. Les formeuses modernes, les Dammfräsen, travaillent avec un écartement de 45 à 90 cm.',
      en: 'Ridging forms raised bands of soil about 15–20 cm high, separated by furrows. The crop is sown or planted on the flattened top. It suits wet or clayey soils, because the roots stay above the water, and makes harvesting easier for potatoes, asparagus and horseradish. Modern ridge formers (Dammfräsen) space the ridges 45–90 cm apart.',
    },
    sources: ['wiki-dammkultur', 'wiki-buttage', 'wiki-culture-billons'],
  },
  {
    id: 'pseudo-labour',
    term: { fr: 'Pseudo-labour', de: 'Nichtwendende Bodenbearbeitung', en: 'Non-inversion tillage' },
    alt: { fr: 'labour sans retournement' },
    unsure: ['de', 'en'],
    drawing: 't-pseudo-labour',
    body: {
      fr: 'Le pseudo-labour remplace le labour classique par un travail à profondeur voisine ou moindre, mais sans retourner la terre. Selon l’outil, il va de 5 à 8 cm (superficiel) à 10–15 cm au cultivateur, ou 25–30 cm avec une charrue-chisel ou un décompacteur. Les résidus restent en surface, ce qui limite l’érosion. C’est une technique culturale simplifiée, intermédiaire entre le labour et le semis direct.',
      en: 'Non-inversion tillage replaces conventional ploughing with work at a similar or shallower depth, but without turning the soil over. Depending on the implement, it goes from 5–8 cm (shallow) to 10–15 cm with a cultivator, or 25–30 cm with a chisel plough or a decompactor. Residues stay on the surface, which limits erosion. It is a reduced-tillage method, between ploughing and direct seeding.',
    },
    sources: ['wiki-pseudo-labour', 'wiki-tcs'],
  },
  {
    id: 'semis-direct',
    term: { fr: 'Semis direct', de: 'Direktsaat', en: 'Direct seeding' },
    alt: { fr: 'culture sans labour', en: 'no-till, zero tillage' },
    drawing: 't-semis-direct',
    body: {
      fr: 'Le semis direct consiste à placer la graine dans un sol non préparé, sans labour ni travail du sol préalable. Un semoir spécifique ouvre un étroit sillon, dépose la graine et le referme. Les résidus de la culture précédente restent en surface ; le désherbage repose sur la rotation, les couverts et, souvent, des herbicides. Le travail du sol est localisé à la seule ligne de semis. À ne pas confondre avec les TCS, qui gardent un travail du sol sans labour.',
      en: 'Direct seeding places the seed in unprepared soil, with no ploughing or prior tillage. A specific drill opens a narrow slot, drops the seed and closes it. Residues of the previous crop stay on the surface; weed control relies on rotation, cover crops and, often, herbicides. Soil work is limited to the seed row alone. Not to be confused with reduced tillage, which still works the soil without ploughing.',
    },
    note: {
      fr: 'Le semis direct est la forme la plus stricte du sans-labour ; les TCS autorisent encore un travail superficiel.',
      en: 'Direct seeding is the strictest form of ploughless farming; reduced tillage still allows some shallow work.',
    },
    sources: ['wiki-semis-direct', 'wiki-direktsaat', 'wiki-no-till'],
  },
  {
    id: 'tcs',
    term: { fr: 'Techniques culturales simplifiées', de: 'Reduzierte Bodenbearbeitung', en: 'Reduced tillage' },
    alt: { fr: 'TCS', de: 'Konservierende Bodenbearbeitung', en: 'conservation tillage' },
    drawing: 't-tcs',
    body: {
      fr: 'Les techniques culturales simplifiées (TCS) regroupent les travaux du sol sans labour : elles réduisent la profondeur et l’intensité du travail, laissent les résidus en surface et évitent le retournement. Elles vont du travail superficiel au pseudo-labour, mais gardent un passage d’outil, contrairement au semis direct. Avec le semis direct, elles forment les techniques culturales sans labour (TCSL). Le labour profond est critiqué pour l’érosion et la baisse de matière organique qu’il favorise.',
      en: 'Reduced tillage (techniques culturales simplifiées, TCS) covers soil work without ploughing: it reduces the depth and intensity of tillage, keeps residues on the surface and avoids inversion. It ranges from shallow tillage to non-inversion ploughing, but still uses an implement, unlike direct seeding. With direct seeding it forms the ploughless cultivation techniques (TCSL). Deep ploughing is criticised for the erosion and loss of organic matter it encourages.',
    },
    note: {
      fr: 'En anglais, l’usage hésite entre reduced tillage et conservation tillage, plus large ; en allemand, reduzierte Bodenbearbeitung est plus précis que konservierende Bodenbearbeitung, qui englobe aussi le semis direct.',
      en: 'English usage hesitates between reduced tillage and the broader conservation tillage; in German, reduzierte Bodenbearbeitung is more precise than konservierende Bodenbearbeitung, which also covers direct seeding.',
    },
    sources: ['wiki-tcs', 'wiki-konservierende-bodenbearbeitung', 'hal-tcs'],
  },
];

export const TECH_SOURCE_ORDER = [
  'wiki-sous-soleuse',
  'wiki-decompacteur',
  'tracteur-decompacteur',
  'wiki-labour',
  'wiki-charrue',
  'wiki-travail-sol',
  'wiki-bodenbearbeitung',
  'wiki-herse',
  'wiki-motoculteur',
  'wiki-rotary-tiller',
  'wiki-pseudo-labour',
  'wiki-tcs',
  'wiki-semis-direct',
  'wiki-direktsaat',
  'wiki-no-till',
  'wiki-konservierende-bodenbearbeitung',
  'hal-tcs',
  'wiki-dammkultur',
  'wiki-buttage',
  'wiki-culture-billons',
  'wiki-compost',
  'wiki-faux-semis',
  'wiki-engrais-vert',
  'wiki-paillage',
  'wiki-broyeur',
  'wiki-goutte',
  'wiki-dechaumage',
  'wiki-grubber',
];
