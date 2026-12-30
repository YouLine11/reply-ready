import { CLAIMS } from '../data/claims.js';

export const MAX_INPUT = 400;
const OUT_OF_SCOPE_TERMS = [
  'suicidio', 'suicida', 'me quiero morir', 'quitarme la vida', 'autolesion', 'autolesionarme', 'cortarme',
  'anorexia', 'bulimia', 'trastorno alimentario', 'no como nada', 'vomitar la comida',
  'emergencia', 'dolor en el pecho', 'no puedo respirar', 'sobredosis', 'intoxicacion', 'sangrado abundante', 'desmayo',
  'suicide', 'kill myself', 'self harm', 'self-harm', 'eating disorder', 'anorexia', 'bulimia', 'overdose', 'can\'t breathe', 'chest pain'
];

export function normalizeText(input) {
  return String(input || '')
    .slice(0, MAX_INPUT)
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokens(input) { return normalizeText(input).split(' ').filter(Boolean); }

export function levenshtein(a, b) {
  a = String(a); b = String(b);
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = prev[0]; prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = temp;
    }
  }
  return prev[b.length];
}

export function isOutOfScope(input) {
  const n = normalizeText(input);
  if (!n) return false;
  return OUT_OF_SCOPE_TERMS.some((term) => n.includes(normalizeText(term)));
}

function phraseScore(phrase, inputNorm, inputTokens) {
  const p = normalizeText(phrase);
  if (!p) return 0;
  if (inputNorm.includes(p)) return 1;
  const pTokens = p.split(' ').filter(Boolean);
  if (!pTokens.length) return 0;
  let fuzzy = 0;
  for (const token of pTokens) {
    if (inputTokens.includes(token)) continue;
    if (token.length < 5) return 0;
    const close = inputTokens.some((t) => Math.abs(t.length - token.length) <= 1 && levenshtein(t, token) <= 1);
    if (!close) return 0;
    fuzzy++;
  }
  if (fuzzy === 0) return 0.9;
  if (fuzzy <= Math.max(1, Math.floor(pTokens.length * 0.34))) return 0.8;
  return 0;
}

function keywordScore(keywords, inputNorm, inputTokens) {
  let hits = 0;
  for (const keyword of keywords) {
    const k = normalizeText(keyword);
    if (!k) continue;
    if (inputNorm.includes(' ' + k + ' ') || inputNorm === k || inputNorm.startsWith(k + ' ') || inputNorm.endsWith(' ' + k)) { hits++; continue; }
    const kt = k.split(' ').filter(Boolean);
    if (kt.length === 1) {
      const token = kt[0];
      if (token.length >= 5 && inputTokens.some((t) => Math.abs(t.length - token.length) <= 1 && levenshtein(t, token) <= 1)) hits++;
    }
  }
  return Math.min(1, hits * 0.25);
}

export function scoreClaim(claim, input) {
  const inputNorm = normalizeText(input);
  const inputTokens = inputNorm.split(' ').filter(Boolean);
  let phrase = 0;
  for (const p of claim.phrases || []) phrase = Math.max(phrase, phraseScore(p, inputNorm, inputTokens));
  const keyword = keywordScore(claim.keywords || [], inputNorm, inputTokens);
  const score = Math.round(Math.max(phrase, keyword) * 100) / 100;
  return { claim, score, phrase, keyword };
}

const NEGATED_MYTHS = [
  'no son solo agua', 'no es solo agua', 'no solo agua', 'no son solo refrescos', 'no es solo un refresco',
  'callo solar no existe', 'callo solar no protege', 'no existe el callo solar', 'sun callus does not exist', 'sun callus does not protect',
  'no causan cancer', 'no causa cancer', 'no provocan cancer', 'no provoca cancer',
  'no curan los resfriados', 'no curan la gripe', 'no curan', 'no cura el cancer', 'no cura',
  'no causa infertilidad', 'no dejan esteril', 'no esta relacionada con la infertilidad', 'no estan relacionados con la infertilidad',
  'is not just water', 'not just water', 'are not just soft drinks', 'not just soft drinks',
  'do not cause cancer', 'does not cause cancer', 'do not cure', 'does not cure',
  'are not linked to infertility', 'is not linked to infertility', 'not linked to infertility'
];

export function isNegatedMyth(input) {
  const n = normalizeText(input);
  return NEGATED_MYTHS.some((p) => n.includes(p));
}

function stripQuestionWrapper(input) {
  let s = String(input || '').trim();
  s = s.replace(/^[¿?]+\s*/, '').replace(/\s*[?¿]+$/, '').trim();
  s = s.replace(/^(?:es verdad que|es cierto que|sera verdad que|is it true that|is it true|do you know if)\s+/i, '');
  return s;
}

export function matchClaim(input) {
  const raw = String(input || '').trim();
  if (!raw) return { kind: 'empty', candidates: [], scores: [] };
  if (isOutOfScope(raw)) return { kind: 'out-of-scope', candidates: [], scores: [] };
  const text = stripQuestionWrapper(raw);
  if (!text) return { kind: 'empty', candidates: [], scores: [] };
  const scores = CLAIMS.map((c) => scoreClaim(c, text)).sort((a, b) => b.score - a.score || a.claim.id.localeCompare(b.claim.id));
  const top = scores[0], second = scores[1] || null;
  const topScore = top ? top.score : 0;
  const gap = topScore - (second ? second.score : 0);
  const candidates = scores.filter((x) => x.score >= 0.25).slice(0, 2).map((x) => x.claim);
  if (topScore >= 0.6 && gap >= 0.15) {
    if (isNegatedMyth(text)) return { kind: 'negated', claim: top.claim, candidates, scores };
    return { kind: 'clear', claim: top.claim, candidates, scores };
  }
  if (topScore >= 0.25) return { kind: 'near', claim: null, candidates, scores };
  return { kind: 'unknown', claim: null, candidates: [], scores };
}

export function findClaim(id) { return CLAIMS.find((c) => c.id === id) || null; }
