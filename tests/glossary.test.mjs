// The glossary data: every entry must be complete (three terms, a credited
// photo or a drawing, an explanation in both languages, at least one listed
// source), ids unique, categories known, and all listed sources cited.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ENTRIES, CATEGORIES, SOURCE_ORDER } from '../site/data/glossary.js';
import { SOURCES } from '../site/data/sources.js';
import { TOOL_DRAWINGS } from '../site/drawings/tools.js';

const categoryIds = new Set(CATEGORIES.map((c) => c.id));
const listed = new Set(SOURCE_ORDER);

test('every entry has its three terms', () => {
  for (const e of ENTRIES) {
    for (const code of ['fr', 'de', 'en']) {
      assert.equal(typeof e.term?.[code], 'string', `${e.id}: term.${code}`);
      assert.ok(e.term[code].trim().length > 0, `${e.id}: term.${code} is empty`);
    }
  }
});

test('every entry has an explanation in French and English', () => {
  for (const e of ENTRIES) {
    for (const code of ['fr', 'en']) {
      assert.equal(typeof e.body?.[code], 'string', `${e.id}: body.${code}`);
      assert.ok(e.body[code].trim().length > 40, `${e.id}: body.${code} too short`);
    }
  }
});

test('every entry has a source, and it is listed at the bottom', () => {
  for (const e of ENTRIES) {
    assert.ok(Array.isArray(e.sources) && e.sources.length > 0, `${e.id}: no source`);
    for (const id of e.sources) {
      assert.ok(SOURCES[id], `${e.id}: unknown source ${id}`);
      assert.ok(listed.has(id), `${e.id}: source ${id} missing from SOURCE_ORDER`);
    }
  }
});

test('every listed source is cited by at least one entry', () => {
  const cited = new Set([
    ...ENTRIES.flatMap((e) => e.sources),
    ...ENTRIES.map((e) => e.photo?.credit).filter(Boolean),
  ]);
  for (const id of SOURCE_ORDER) {
    assert.ok(SOURCES[id], `SOURCES.${id} is missing`);
    assert.ok(cited.has(id), `source ${id} is listed but never cited`);
    assert.match(SOURCES[id].url, /^https:\/\//, `${id}: https only`);
  }
});

test('ids are unique and categories known', () => {
  const ids = new Set();
  for (const e of ENTRIES) {
    assert.ok(!ids.has(e.id), `duplicate id ${e.id}`);
    ids.add(e.id);
    assert.ok(Array.isArray(e.categories) && e.categories.length > 0, `${e.id}: no category`);
    for (const c of e.categories) assert.ok(categoryIds.has(c), `${e.id}: unknown category ${c}`);
    for (const code of e.unsure ?? []) assert.ok(['fr', 'de', 'en'].includes(code), `${e.id}: bad unsure field ${code}`);
  }
});

test('every entry has a credited photo or a hand-drawn SVG', () => {
  for (const e of ENTRIES) {
    assert.ok(!e.photo || !e.drawing, `${e.id}: use either a photo or a drawing, not both`);
    if (e.photo) {
      assert.ok(e.photo.file?.trim(), `${e.id}: no photo file`);
      assert.ok(e.photo.credit, `${e.id}: no photo credit`);
      const credit = SOURCES[e.photo.credit];
      assert.ok(credit, `${e.id}: unknown credit source ${e.photo.credit}`);
      assert.ok(listed.has(e.photo.credit), `${e.id}: credit missing from SOURCE_ORDER`);
      assert.match(credit.title, /^Photo :.*Wikimedia Commons$/, `${e.id}: incomplete photo title`);
      assert.match(credit.url, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, `${e.id}: credit is not a Commons file page`);
      assert.match(credit.note, /https:\/\/\S+/, `${e.id}: no license URL`);
      assert.match(credit.note, /(?:réduite|réencodée|réduction) pour le web/i, `${e.id}: no modification note`);
      for (const code of ['fr', 'en']) assert.ok(e.photo.cap?.[code]?.trim(), `${e.id}: cap.${code}`);
      const path = new URL(`../site/img/outils/${e.photo.file}`, import.meta.url);
      assert.ok(existsSync(path), `${e.id}: missing image file ${e.photo.file}`);
    } else {
      const svg = TOOL_DRAWINGS[e.drawing];
      assert.equal(typeof svg, 'string', `${e.id}: no drawing for ${e.drawing}`);
      assert.match(svg, /^<svg[\s>]/, `${e.id}: drawing is not an SVG`);
    }
  }
});

test('photo coverage is explicit and no unused tool SVG remains', () => {
  const photoIds = ENTRIES.filter((e) => e.photo).map((e) => e.id).sort();
  assert.deepEqual(photoIds, [
    'beche',
    'binette',
    'borne-irrigation',
    'broyeur',
    'charrue',
    'chisel',
    'dechaumeur',
    'decompacteur',
    'epierreuse',
    'equerre',
    'forage',
    'goutte-a-goutte-outil',
    'grelinette',
    'griffe',
    'gyrobroyeur',
    'herse',
    'rateau',
    'rotative',
    'rotavator',
    'rouleau',
    'sarclette',
    'scie-a-onglet',
    'soc',
    'sous-soleuse',
    'tournevis',
    'tronconneuse',
    'vanne-electrique',
    'visseuse',
  ]);
  const fallbackIds = ENTRIES.filter((e) => !e.photo).map((e) => e.id).sort();
  assert.deepEqual(fallbackIds, ['fissurateur', 'nappe-phreatique']);
  const usedKeys = ENTRIES.filter((e) => !e.photo).map((e) => e.drawing).sort();
  assert.deepEqual(Object.keys(TOOL_DRAWINGS).sort(), usedKeys);
  assert.deepEqual(usedKeys, ['fissurateur', 'nappe']);
});

test('the four categories have the expected entries, one category per entry', () => {
  const count = (id) => ENTRIES.filter((e) => e.categories.includes(id)).length;
  assert.equal(count('sol'), 12);
  assert.equal(count('broyage'), 3);
  assert.equal(count('main'), 10);
  assert.equal(count('eau'), 5);
  // No tool is duplicated across categories: each entry is filed exactly once.
  for (const e of ENTRIES) {
    assert.equal(e.categories.length, 1, `${e.id}: filed in ${e.categories.length} categories`);
  }
  const grelinette = ENTRIES.filter((e) => e.id === 'grelinette');
  assert.equal(grelinette.length, 1);
  assert.deepEqual(grelinette[0].categories, ['main']);
  const beche = ENTRIES.filter((e) => e.id === 'beche');
  assert.equal(beche.length, 1);
  assert.deepEqual(beche[0].categories, ['main']);
  for (const id of ['binette', 'sarclette']) {
    const entry = ENTRIES.filter((e) => e.id === id);
    assert.equal(entry.length, 1, `missing entry ${id}`);
    assert.deepEqual(entry[0].categories, ['main']);
  }
});
