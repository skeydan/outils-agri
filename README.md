# outils-agri

A small illustrated reference of farm tools, machines and techniques, in
French, with the terms also given in German and English. Four tabs, hand-drawn
SVG sketches and credited photos, light and dark, works on phones. A static
site: no backend, no build step, no tracking (language and theme are kept in
the browser’s local storage, nothing else). Every factual statement and number
comes from a source cited at the bottom of its tab.

Planned address: <https://agri.divergences.xyz> (GitHub Pages).

## What is on the page

A tab bar at the top with four tabs:

- **Outils et machines** (`#outils`): a glossary of **30 tools and machines**,
  each filed in a single category so that no tool appears twice, grouped into
  four categories:
  - **Travail du sol** (12): sous-soleuse, décompacteur, fissurateur,
    rotavator, herse, épierreuse, rouleau, déchaumeur, rotative, charrue,
    soc, chisel.
  - **Broyage et fauche** (3): broyeur de végétaux, gyrobroyeur, tronçonneuse.
  - **Outils à main** (10): grelinette, râteau (Harke/Rechen), tournevis,
    bêche, scie à onglet, équerre, visseuse, griffe (Handgrubber), binette,
    sarclette.
  - **Irrigation et eau** (5): goutte-à-goutte, vanne électrique, borne
    d’irrigation, forage, nappe phréatique.

  28 of the 29 physical entries have credited photos. Two cards keep a
  hand-drawn SVG: the fissurateur, for which no suitable free photo was
  validated, and the abstract groundwater-table notion. Every card has an explanation in
  French (and a shorter English version), the three terms **FR / DE / EN**,
  and its source. A `?` marks a German or English equivalent that still needs
  checking; the list is in the report of the build and in the data file.
- **Techniques** (`#techniques`): 17 techniques — sous-solage, décompactage,
  labour, travail du sol, travail superficiel, hersage, fraisage, billonnage,
  pseudo-labour, semis direct, techniques culturales simplifiées (TCS),
  déchaumage, composter, faux semis, engrais verts, broyat, irrigation
  goutte-à-goutte — each with its own sketch, explanation and three terms.
- **Engrais verts** (`#engraisverts`): 12 green manures and service plants —
  phacélie, vesce commune, vesce velue, consoude, tournesol, topinambour,
  raifort, ray-grass, moutarde blanche, seigle, sarrasin, trèfle incarnat.
  Each card has a credited photo (Wikimedia Commons, see *Source credits*),
  the three terms **FR / DE / EN**, the family, the
  C/N ratio, the nitrogen behaviour, the sowing window and a short chemistry
  text. The sunflower (*Helianthus annuus*) and the Jerusalem artichoke
  (*Helianthus tuberosus*) are kept as two distinct entries of the same genus.
- **Esquisses thématiques** (`#esquisses`): 13 large drawings, each with a
  numbered legend and a text naming the tools in play. The first three show a
  process from start to finish; the next ten show a machine, a gesture or a
  technique in context:
  1. *Préparer un sol sans le retourner* — sous-soleuse, semelle compacte,
     grelinette, engrais vert, vers de terre.
  2. *Le faux semis en action* — travail superficiel, levée des adventices,
     herse étrille, semis de la culture, passage répété.
  3. *L’irrigation goutte-à-goutte, du captage au goutteur* — forage, nappe
     phréatique, pompe, vanne électrique, borne d’irrigation, rampe de
     goutteurs.
  4. *La sous-soleuse au champ* — tracteur, dents, semelle fendue derrière
     l’outil, semelle intacte devant.
  5. *Le décompacteur* — diagnostic du tassement, fosse d’observation,
     comparaison des profondeurs avec la sous-soleuse.
  6. *Du branchage au paillis* — branches, broyeur, broyat, paillis ou compost.
  7. *Le rotavator et le lit de semence* — couche fraisée, lit de semence,
     couche compactée sous la zone travaillée.
  8. *Le bulbe du goutteur* — goutteur, volume réellement mouillé, racines,
     sol resté sec ; complète l’esquisse 3.
  9. *Le labour* — retournement de la bande, résidus enfouis, semelle à la
     profondeur du soc.
  10. *Le compost* — montée en température, retournements, compost mûr.
  11. *Le sous-solage sur sol sec* — semelle continue avant, fissures et
      infiltration après.
  12. *Le cycle du couvert* — semis, couverture, destruction, enfouissement ;
      s’appuie sur les plantes de l’onglet engrais verts.
  13. *Planter : avec quoi, et qu’est-ce qu’on met ?* — pelle, tarière, planteuse
      (« avec quoi ») ; tuteur, piquet, T-bar, pergola, fils de fer (« ce qu’on met ») ;
      le mot « proxy » expliqué en mots simples.

The interface is French/English (browser language, with a switch). The
explanations are French; English versions are provided for the glossary and
technique cards, and the sketch texts are translated too. The three-term
labels of the scene sketches (title, lead, legend) are also given in German,
ready for the interface. Terms are always shown in the three languages.

## Adding an entry

Everything is data-driven. Add an object to `site/data/glossary.js` (or
`site/data/techniques.js`) with:

```js
{
  id: 'unique-id',
  term: { fr: '…', de: '…', en: '…' },
  unsure: ['de'],              // optional, shows a « ? »
  categories: ['sol'],         // glossary only
  photo: {                     // glossary only; omit when using a drawing
    file: 'unique-id.jpg',     // in site/img/outils/
    credit: 'photo-outil-unique-id',
    cap: { fr: '…', en: '…' },
  },
  // drawing: 'tool-drawing-key', // SVG fallback instead of `photo`
  body: { fr: '…', en: '…' },
  sources: ['source-id'],
}
```

For a glossary entry, use either a `photo` block or a `drawing` key. Add the
photo to `site/img/outils/`, or the SVG to `site/drawings/tools.js`. Techniques
keep their drawings from `site/drawings/techniques.js`. If the documentary or
photo-credit source is new, add it to `site/data/sources.js` and to the tab’s
`SOURCE_ORDER`; a photo credit needs its author, license, license URL, Commons
file page and a note about modifications. No rendering code changes. `npm test`
checks that every entry has three terms, both explanations, a credited photo
or a drawing, and the listed sources. Green manures use the same `photo`
pattern, with files in `site/img/engraisverts/`.

## URLs

The tab is in the hash, so any tab can be linked and the back button works:

```
#outils         the glossary (default)
#techniques     the techniques
#engraisverts   the green manures
#esquisses      the large sketches
```

Citations (`[3]`) scroll to the source list of the tab without changing the
URL. The source ids are namespaced per tab (`#src-outils-…`,
`#src-techniques-…`, `#src-engraisverts-…`, `#src-esquisses-…`), so the tabs
can cite the same document without clashing.

## Run locally

Any static file server works:

```bash
python3 -m http.server 9417 --directory site     # or: npm run serve
# open http://localhost:9417/
```

or with Docker (the same image as for deployment):

```bash
docker build -t outils-agri .
docker run --rm -p 9418:8080 outils-agri
# open http://localhost:9418/   (the container listens on $PORT, default 8080)
```

All paths inside the site are relative, so it also works from a sub-path.

## Tests

```bash
npm test               # unit tests, plain Node (no dependencies)
npm i && npm run e2e   # browser checks with Playwright, BASE=http://localhost:9417 by default
```

- `tests/glossary.test.mjs`: every glossary entry has its three terms, a
  French and an English explanation, a credited photo whose file exists or a
  hand-drawn SVG, and at least one source; ids and categories are valid; the
  four categories have the expected entries; every listed source exists, is
  https, and is cited, including photo credits. The 28 photo ids and two
  intentional SVG fallbacks are pinned, and no unused tool SVG may remain.
- `tests/content.test.mjs`: same checks for the techniques; every sketch has
  a drawing, a numbered legend (1..n), both texts and sources; the nine scene
  sketches also carry French, German and English labels; every `[n]`
  citation in a sketch points to a source number that exists, and every
  listed source is cited.
- `tests/engraisverts.test.mjs`: every green manure has its three terms, a
  scientific name, a family, a credited photo whose file exists, both
  portraits, both chemistry texts and a listed source; ids and service keys
  are valid; the sunflower and the Jerusalem artichoke remain two distinct
  *Helianthus* entries.
- `tests/router.test.mjs`: parsing and writing the hash, default sections,
  fallbacks for unknown routes and citation hashes.
- `scripts/e2e.mjs`: screenshots of the four tabs (desktop and phone, light
  and dark, French and English, into `/tmp/agri-shots`); the tab bar and hash
  routing; three terms and a source on every glossary card, and no tool card
  duplicated across categories; every tool and green-manure photo, its alt
  text, credit and actual loading; the seventeen technique drawings and
  thirteen thematic sketches kept as SVG; citations; language and theme
  switches. Fails on any console error or warning or any horizontal overflow.

## Layout

```
site/
  index.html              the page: header, tab bar, four empty panels, footer
  app.js                  tab list, tab bar, hash routing, language and theme shell
  assets/router.js        parse and write the hash (pure, tested)
  assets/site.js          language and theme
  assets/site.css         shared tokens and layout
  assets/ui.js            small DOM helpers
  css/agri.css            cards, term tables, sketches, SVG colours
  data/glossary.js        the tools and 4 categories
  data/techniques.js      the 17 techniques
  data/engraisverts.js    the 12 green manures, services and source order
  data/sketches.js        the 13 large sketches (titles, legends, texts)
  data/sources.js         every source, by id
  drawings/tools.js       hand-drawn SVG fallbacks for glossary entries
  drawings/techniques.js  one hand-drawn SVG per technique
  drawings/sketches.js    the thirteen large drawings
  img/outils/             the credited photos of tools and machines
  img/engraisverts/       the credited photos of the green manures
  tabs/glossary.js        renders the glossary
  tabs/techniques.js      renders the techniques
  tabs/engraisverts.js    renders the green manures
  tabs/sketches.js        renders the sketches
  tabs/common.js          source numbering, citations, term block, source list
deploy/default.conf.template   nginx config
tests/                    node:test unit tests
scripts/e2e.mjs           browser checks
```

## Deploy

Published at <https://agri.divergences.xyz/>: every push to `main` publishes
`site/` on GitHub Pages (`.github/workflows/publish.yml`, no build step).

The Docker image is an alternative: nginx with a strict content security
policy (`deploy/default.conf.template`), listening on `$PORT` (default 8080).

## Sources and respect

Texts and drawings are original. The tool and green-manure photos are
third-party images from Wikimedia Commons, credited with author, license,
license URL and source page in the tab’s source list. The tool photos were
optimised for the web without cropping; each credit states whether the image
was reduced or only re-encoded at its original dimensions. Facts come from the
documents listed at the bottom of each tab: French and German
Wikipedia pages, the AFNOR catalogue entry for EN 14267 (irrigation hydrants),
and one trade article on decompactors. Numbers were copied as published (50 cm
for subsoiling, 25–45 cm for a decompactor, 1–5 cm and three to four weeks for
a stale seedbed, 40–45 °C then 60–70 °C for compost, one bar and up to 30%
water saving for drip irrigation).

German and English equivalents marked with `?`:

- **Décompactage** — EN `Deep loosening` (also *decompaction*; the English name
  of the process is not settled).
- **Pseudo-labour** — DE `Nichtwendende Bodenbearbeitung` and EN
  `Non-inversion tillage` (descriptive labels; check native usage).
- **Décompacteur** — DE `Untergrundlockerer` (the German name covers the whole
  deep-loosening family; check against the machine).
- **Fissurateur** — DE `Fissurator` and EN `soil fissurer` (neither is a
  settled standard term; manufacturers also say *soil loosener*).
- **Grelinette** — DE `Breitgabel` (standard for broadfork, but not confirmed
  in a German agricultural source; `Grabgabel` is given as an alternative).
- **Gyrobroyeur** — DE `Schlegelmäher` (usual trade name; the German Wikipedia
  page does not exist under that title).
- **Déchaumeur** — DE `Grubber` (the general word for a cultivator; the
  stubble-specific work is `Stoppelbearbeitung`; check it against the machine).
- **Faux semis** — DE `Falsches Saatbett` (descriptive translation; check
  regional usage).
- **Sarclette** — DE `Hacke` and EN `hoe` (the general words for a hoe; no
  dedicated equivalent was found in the sources consulted).

The râteau card points out that **Harke** and **Rechen** are synonyms in
German. Each tool is filed in a single category, so no tool appears twice on
the page.

Colours are checked for contrast in both themes; the SVG palette (steel,
wood, leaf, soil, water) has dark-theme variants.

## Source credits

The documentary sources are linked from the tool. The tool and green-manure
photos are Wikimedia Commons files under the license or public-domain terms
stated on each file page. Every photo credit names the author, license, license
URL and Commons source page in the relevant tab’s source list and states the
modification made. No tool image was cropped; credits distinguish resizing from
re-encoding at the original dimensions. A caption identifies the exact machine
or tool shown rather than treating one model as representative of every variant.
