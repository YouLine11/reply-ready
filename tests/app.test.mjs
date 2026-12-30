import test from 'node:test';
import assert from 'node:assert/strict';
import { CLAIMS, INDEX_DATE, HELP_LINKS, CRISIS } from '../data/claims.js';
import { matchClaim, normalizeText, isOutOfScope, levenshtein, findClaim, MAX_INPUT } from '../src/matcher.js';
import { buildReply, safeReply, unknownMessage, REGISTERS } from '../src/replies.js';

test('the verified index has 9 claims with a source, date and provenance for each', () => {
  assert.equal(CLAIMS.length, 9);
  assert.ok(CLAIMS.some((c) => c.verdict === 'Verdadero'), 'the index needs at least one true claim for calibration');
  assert.match(INDEX_DATE, /^\d{4}-\d{2}-\d{2}$/);
  for (const c of CLAIMS) {
    assert.ok(c.sources.length >= 1, c.id + ' has no source');
    assert.ok(c.sources.every((s) => s.url.startsWith('https://')), c.id + ' has a non-https source');
    assert.ok(c.sources.every((s) => s.checked === INDEX_DATE), c.id + ' source not checked on index date');
    assert.ok(c.claim.length > 15 && c.claimEn.length > 15, c.id + ' claim text missing');
    assert.ok(c.explanation.length > 80 && c.explanationEn.length > 80, c.id + ' explanation too short');
    assert.ok(c.phrases.length >= 5 && c.keywords.length >= 3, c.id + ' match vocabulary too thin');
    assert.ok(c.provenanceEs.includes('no se recogió de un chat'), c.id + ' provenance must be honest');
  }
});

test('every exact Spanish claim is a clear match to itself', () => {
  for (const c of CLAIMS) {
    const m = matchClaim(c.claim);
    assert.equal(m.kind, 'clear', c.id + ' -> ' + m.kind);
    assert.equal(m.claim.id, c.id);
  }
});

test('every exact English claim is a clear match to itself', () => {
  for (const c of CLAIMS) {
    const m = matchClaim(c.claimEn);
    assert.equal(m.kind, 'clear', c.id + ' EN -> ' + m.kind);
    assert.equal(m.claim.id, c.id);
  }
});

test('accents, case and punctuation are normalised', () => {
  assert.equal(normalizeText('  ¿EL ASPARTAMO CAUSA CÁNCER?! '), 'el aspartamo causa cancer');
  assert.equal(matchClaim('EL ASPARTAMO CAUSA CÁNCER').claim.id, 'aspartamo');
  assert.equal(matchClaim('EL CALLÓ SOLAR PROTEGE LA PIEL').claim.id, 'protector-solar');
});

test('a common misspelling still matches the right claim', () => {
  const m = matchClaim('los vapeadores solo tienen agua y no asen dano');
  assert.equal(m.kind, 'clear');
  assert.equal(m.claim.id, 'vapeo');
});

test('a paraphrase without the exact phrase still matches', () => {
  const m = matchClaim('Las bebidas energéticas no afectan a los adolescentes');
  assert.equal(m.kind, 'clear');
  assert.equal(m.claim.id, 'energeticas');
});

test('true statements that deny a myth are not given the myth verdict', () => {
  for (const text of [
    'Los vapeadores no son solo agua.',
    'Las bebidas energéticas no son solo refrescos con vitaminas.',
    'El callo solar no existe.',
    'Los antibióticos no curan los resfriados.',
    'La vacuna del VPH no causa infertilidad.',
    'El móvil no causa cáncer.',
    'El agua con limón no cura el cáncer.'
  ]) {
    const m = matchClaim(text);
    assert.equal(m.kind, 'negated', text + ' -> ' + m.kind);
  }
});

test('a polite verification question is unwrapped, while a negated question is not called the myth', () => {
  assert.equal(matchClaim('¿Es verdad que los vapeadores solo tienen agua y no hacen daño?').claim.id, 'vapeo');
  assert.equal(matchClaim('¿Es verdad que los vapeadores solo tienen agua y no hacen daño?').kind, 'clear');
  assert.equal(matchClaim('¿Los vapeadores no son solo agua?').kind, 'negated');
  assert.equal(matchClaim('Is it true that a sun callus protects the skin?').claim.id, 'protector-solar');
  assert.equal(matchClaim('Are vapes not just water?').kind, 'negated');
});

test('a single topic keyword returns a near match, not a verdict', () => {
  const m = matchClaim('vapeo');
  assert.equal(m.kind, 'near');
  assert.equal(m.candidates[0].id, 'vapeo');
});

test('an unrelated claim returns unknown rather than guessing', () => {
  const m = matchClaim('El café con sal cura la gripe mañana');
  assert.equal(m.kind, 'unknown');
  assert.equal(m.claim, null);
});

test('an empty input is not a verdict', () => {
  assert.equal(matchClaim('   ').kind, 'empty');
});

test('self-harm, eating-disorder and emergency language is out of scope', () => {
  assert.equal(matchClaim('me quiero morir y no sé qué hacer').kind, 'out-of-scope');
  assert.equal(matchClaim('creo que tengo anorexia').kind, 'out-of-scope');
  assert.equal(matchClaim('I want to kill myself').kind, 'out-of-scope');
  assert.equal(isOutOfScope('dolor en el pecho y no puedo respirar'), true);
  assert.equal(isOutOfScope('la vacuna del VPH causa infertilidad'), false);
});

test('the input is bounded before matching', () => {
  assert.equal(normalizeText('a'.repeat(2000)).length <= MAX_INPUT, true);
  assert.ok(levenshtein('vapeadores', 'vapeadore') === 1);
});

test('every claim gets three distinct authored replies per language', () => {
  for (const c of CLAIMS) {
    for (const lang of ['es', 'en']) {
      const replies = REGISTERS.map((r) => buildReply(c, r.id, lang));
      for (const reply of replies) {
        assert.ok(reply.length > 60, c.id + ' reply too short');
        assert.match(reply, lang === 'en' ? /Source:/ : /Fuente:/, c.id + ' reply misses the source');
      }
      assert.equal(new Set(replies).size, 3, c.id + ' registers must be written, not concatenated');
    }
  }
});

test('the authored replies use no chat-template boilerplate', () => {
  const c = findClaim('vapeo');
  const es = REGISTERS.map((r) => buildReply(c, r.id, 'es')).join(' ');
  const en = REGISTERS.map((r) => buildReply(c, r.id, 'en')).join(' ');
  for (const bad of ['Te lo digo porque me importa', 'Gracias por compartirlo', 'No es para discutir', 'He comprobado antes']) {
    assert.equal(es.includes(bad), false, 'boilerplate leaked: ' + bad);
  }
  for (const bad of ["I'm not saying this to argue", 'Thanks for sharing', 'I checked before answering']) {
    assert.equal(en.includes(bad), false, 'boilerplate leaked: ' + bad);
  }
  assert.equal(es.includes('los vapeadores no son solo agua: la mayoría lleva nicotina'), true, 'short vape reply must use contributor wording');
  assert.equal((es.match(/vapeadores/gi) || []).length >= 2, true);
});

test('unknown and safe replies are bilingual and never claim a verdict', () => {
  assert.match(unknownMessage('es'), /no podemos darte un veredicto/);
  assert.match(unknownMessage('en'), /cannot give it a verdict/);
  assert.match(safeReply('es'), /dónde lo has sacado/);
  assert.match(safeReply('en'), /where you saw it/);
});

test('crisis resources contain the official Spanish lines in both languages', () => {
  for (const lang of ['es', 'en']) {
    assert.match(CRISIS[lang].body, /112/);
    assert.match(CRISIS[lang].body, /024/);
    assert.ok(CRISIS[lang].links.length >= 2);
  }
});

test('help links are https and no source URL repeats inside a claim', () => {
  assert.ok(HELP_LINKS.every((l) => l.url.startsWith('https://')));
  for (const c of CLAIMS) assert.equal(new Set(c.sources.map((s) => s.url)).size, c.sources.length);
});
