import { CLAIMS, INDEX_DATE, HELP_LINKS, CRISIS } from '/data/claims.js';
import { matchClaim, findClaim, MAX_INPUT } from '/src/matcher.js';
import { buildReply, safeReply, unknownMessage, REGISTERS } from '/src/replies.js';

const $ = (id) => document.getElementById(id);
const input = $('claimInput');
const result = $('result');
const SAMPLE_IDS = CLAIMS.map((c) => c.id);
const T = {
  es: {
    brandTag: 'Una respuesta lista para tu chat', navMethod: 'Método', navKit: 'Kit de aula', navEvidence: 'Evidencia',
    eyebrow: 'Para cuando alguien te reenvía un bulo de salud', heroLine1: 'No reenvíes el bulo.', heroLine2: 'Responde.',
    lede: 'Pega lo que te han mandado. Reply Ready lo compara con una base pequeña, revisada y fechada, y te da una respuesta en español o en inglés que puedes enviar sin montar una pelea.',
    claimTitle: 'Pega el mensaje', privacyPill: 'Solo texto · sin cuentas · sin rastreo', inputLabel: 'Texto del mensaje que has recibido',
    placeholder: 'Ej.: Los vapeadores solo tienen agua y no hacen daño.', checkBtn: 'Comprobar y escribir respuesta', samplesLabel: 'Prueba con:',
    microcopy: 'No leemos tus chats ni buscamos en Internet en tiempo real. Comprobamos si tu texto coincide con nuestra base revisada y fechada. Si no coincide, lo decimos.',
    libraryEyebrow: 'Índice revisado', libraryTitle: 'Lo que sí hemos comprobado', howEyebrow: 'La idea', howTitle: 'El hecho primero. El mito, una vez. La fuente, concreta.',
    how1t: 'No reenvíes', how1b: 'Reenviar un bulo lo hace más creíble. Primero comprueba.',
    how2t: 'No humilles', how2b: 'Una corrección que suena a ataque suele hacer que la otra persona se aferre más al bulo.',
    how3t: 'Deja una salida', how3b: 'Hecho, fuente y una puerta abierta: «si quieres, lo miramos».',
    footer1: 'Un proyecto para HackTheCure 2026. Educación en salud, no consejo médico personal.', footer2: 'No sustituye a un profesional sanitario. Si hay urgencia, llama al 112. Sin cuentas, sin anuncios, sin cookies de seguimiento.',
    verdictLabel: 'Veredicto', whatWeKnow: 'Qué sabemos', sources: 'Fuentes', sourceNote: 'Fuente oficial', provenance: 'Procedencia',
    replyTitle: 'Tu respuesta', replyHint: 'Elige cómo lo dices. La respuesta cambia; el hecho y la fuente no.', incomingLabel: 'Te lo han reenviado', tone: 'Cómo lo dices',
    copy: 'Copiar respuesta', share: 'Compartir', copied: 'Copiada', shareText: 'Compartir', whyTitle: 'Por qué está escrita así',
    editHint: 'Puedes editarla antes de copiar.', copyGate: 'Antes de enviar, comprueba que esta es la afirmación que quieres responder y que la fuente está clara.', copyConfirm: 'Sí, copiar', cancel: 'Cancelar',
    nearTitle: '¿Te refieres a alguno de estos?', nearBody: 'Tu mensaje se parece a más de una entrada. Elige una para ver el veredicto; no queremos darte el equivocado.',
    noneOfThese: 'Ninguna de estas', unknownTitle: 'No está en nuestra base revisada', safeReplyTitle: 'Respuesta segura para pedir la fuente',
    checkThese: 'Puedes comprobarlo aquí:', libraryJump: 'Ver temas parecidos', crisisBtn: 'Buscar ayuda',
    baseEmpty: 'Escribe o pega un mensaje para comprobarlo.', maxInput: 'Máximo 400 caracteres.', mediaHelp: '¿Te ha llegado como captura o audio? Mantén pulsada la imagen y usa «Copiar texto» o «Seleccionar texto»; en una nota de voz, escucha la frase clave y escríbela aquí. No podemos leer imágenes ni audio: solo comprobamos el texto que pegas.',
    negatedTitle: 'Tu mensaje parece decir lo contrario del bulo.', negatedBody: 'No le asignamos el veredicto del bulo. Si quieres comprobar la afirmación que circula, pulsa abajo y enséñanosla tal como llega.', seeRumour: 'Ver la afirmación que circula',
    libraryMeta: (n) => n + ' afirmaciones revisadas · índice ' + INDEX_DATE,
    sourceDate: (d) => d
  },
  en: {
    brandTag: 'A reply ready for your chat', navMethod: 'Method', navKit: 'Classroom kit', navEvidence: 'Evidence',
    eyebrow: 'For when someone forwards you a health rumour', heroLine1: 'Don\'t forward the rumour.', heroLine2: 'Reply.',
    lede: 'Paste what they sent you. Reply Ready checks it against a small, checked, dated index and gives you a reply in Spanish or English that you can send without starting a fight.',
    claimTitle: 'Paste the message', privacyPill: 'Text only · no accounts · no tracking', inputLabel: 'Text of the message you received',
    placeholder: 'Example: Vapes are just water and are harmless.', checkBtn: 'Check and write a reply', samplesLabel: 'Try:',
    microcopy: 'We do not read your chats or search the live web. We check whether your text matches our checked, dated index. If it does not match, we say so.',
    libraryEyebrow: 'Checked index', libraryTitle: 'What we have actually checked', howEyebrow: 'The idea', howTitle: 'Fact first. Myth once. Source, concrete.',
    how1t: 'Do not forward', how1b: 'Forwarding a rumour makes it more believable. Check first.',
    how2t: 'Do not humiliate', how2b: 'A correction that sounds like an attack often makes the other person cling to the rumour.',
    how3t: 'Leave a way out', how3b: 'Fact, source and an open door: "if you want, let us look at it".',
    footer1: 'A project for HackTheCure 2026. Health education, not personal medical advice.', footer2: 'It does not replace a health professional. In an emergency in Spain, call 112. No accounts, no ads, no tracking cookies.',
    verdictLabel: 'Verdict', whatWeKnow: 'What we know', sources: 'Sources', sourceNote: 'Official source', provenance: 'Provenance',
    replyTitle: 'Your reply', replyHint: 'Choose how you say it. The reply changes; the fact and the source do not.', incomingLabel: 'Forwarded to you', tone: 'How you say it',
    copy: 'Copy reply', share: 'Share', copied: 'Copied', shareText: 'Share', whyTitle: 'Why it is written this way',
    editHint: 'You can edit it before copying.', copyGate: 'Before sending, check that this is the claim you want to answer and that the source is clear.', copyConfirm: 'Yes, copy', cancel: 'Cancel',
    nearTitle: 'Do you mean one of these?', nearBody: 'Your message looks like more than one entry. Choose one to see the verdict; we do not want to give you the wrong one.',
    noneOfThese: 'None of these', unknownTitle: 'This is not in our checked index', safeReplyTitle: 'Safe reply asking for the source',
    checkThese: 'You can check it here:', libraryJump: 'See similar topics', crisisBtn: 'Get help',
    baseEmpty: 'Type or paste a message to check it.', maxInput: 'Maximum 400 characters.', mediaHelp: 'Did it arrive as a screenshot or voice note? Long-press the image and use “Copy text” or “Select text”; for a voice note, listen for the key sentence and type it here. We cannot read images or audio: we only check the text you paste.',
    negatedTitle: 'Your message seems to deny the rumour.', negatedBody: 'We are not giving it the rumour verdict. If you want to check the claim that is circulating, press below and show it to us as it arrives.', seeRumour: 'See the circulating claim',
    libraryMeta: (n) => n + ' checked claims · index ' + INDEX_DATE,
    sourceDate: (d) => d
  }
};
let lang = localStorage.getItem('rr-lang') === 'en' ? 'en' : 'es';
let currentClaim = null;
let tone = localStorage.getItem('rr-tone') || 'suave';
if (!REGISTERS.some((x) => x.id === tone)) tone = 'suave';

function t(key) { return T[lang][key] ?? ''; }
function esc(value) { return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function claimText(c) { return lang === 'en' ? c.claimEn : c.claim; }
function claimVerdict(c) { return lang === 'en' ? c.verdictEn : c.verdict; }
function claimTheme(c) { return lang === 'en' ? c.themeEn : c.themeEs; }
function claimExplanation(c) { return lang === 'en' ? c.explanationEn : c.explanation; }
function claimProvenance(c) { return lang === 'en' ? c.provenanceEn : c.provenanceEs; }
function verdictClass(c) { return c.verdict === 'Falso' ? 'bad' : c.verdict === 'Engañoso' ? 'warn' : c.verdict === 'Verdadero' ? 'good' : 'neutral'; }
function verdictGloss(c) {
  const map = {
    es: { 'Falso': 'Contradice la evidencia citada.', 'Engañoso': 'Mezcla un dato real con una conclusión que no se sostiene.', 'Sin evidencia': 'No hay pruebas convincentes de que sea cierto.', 'Verdadero': 'La evidencia citada lo respalda.' },
    en: { 'Falso': 'Contradicts the cited evidence.', 'Engañoso': 'Uses a real fact to imply something unsupported.', 'Sin evidencia': 'There is no convincing evidence that it is true.', 'Verdadero': 'The cited evidence supports it.' }
  };
  return (map[lang] && map[lang][c.verdict]) || '';
}
function toneLabel(x) { return lang === 'en' ? x.labelEn : x.labelEs; }

function applyLanguage() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { const k = el.getAttribute('data-i18n'); if (T[lang][k] !== undefined) el.textContent = T[lang][k]; });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { const k = el.getAttribute('data-i18n-placeholder'); if (T[lang][k] !== undefined) el.setAttribute('placeholder', T[lang][k]); });
  $('langEs').setAttribute('aria-pressed', String(lang === 'es'));
  $('langEn').setAttribute('aria-pressed', String(lang === 'en'));
  renderSamples();
  if (currentClaim && !result.hidden) { showClaim(currentClaim, { keepScroll: true }); }
  else if (input.value.trim() && !result.hidden) { analyze(); }
  else if (!result.hidden && result.dataset.kind) { rerenderKind(); }
}

function renderSamples() {
  const box = $('samples');
  box.innerHTML = SAMPLE_IDS.map((id) => { const c = findClaim(id); return c ? '<button type="button" class="chip" data-sample="' + esc(id) + '">' + esc(claimTheme(c)) + '</button>' : ''; }).join('');
  box.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { const c = findClaim(b.dataset.sample); if (!c) return; input.value = claimText(c); updateCount(); currentClaim = c; showClaim(c); }));
}
function updateCount() { $('charCount').textContent = input.value.length + ' / ' + MAX_INPUT; }

function renderLibrary() {
  $('libraryList').innerHTML = CLAIMS.map((c) => '<button type="button" class="lib-card" data-claim="' + esc(c.id) + '"><span class="lib-theme">' + esc(claimTheme(c)) + '</span><span class="verdict-dot ' + verdictClass(c) + '">' + esc(claimVerdict(c)) + '</span><span class="lib-arrow" aria-hidden="true">→</span></button>').join('');
  $('libraryList').querySelectorAll('.lib-card').forEach((b) => b.addEventListener('click', () => { const c = findClaim(b.dataset.claim); if (!c) return; input.value = claimText(c); updateCount(); showClaim(c); }));
}

function showResult(html, kind, opts) {
  result.innerHTML = html; result.hidden = false; result.dataset.kind = kind || '';
  delete result.dataset.claimId;
  if (!(opts && opts.keepScroll)) result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderNegated(claim) {
  currentClaim = null;
  const html = '<article class="reply-card state-card"><p class="eyebrow">' + (lang === 'en' ? 'Careful' : 'Ojo') + '</p><h2>' + esc(t('negatedTitle')) + '</h2><p class="explanation">' + esc(t('negatedBody')) + '</p><button type="button" class="btn primary" id="seeRumour">' + esc(t('seeRumour')) + '</button></article>';
  showResult(html, 'negated');
  result.dataset.claimId = claim.id;
  $('seeRumour').addEventListener('click', () => { const c = findClaim(result.dataset.claimId); if (c) { input.value = claimText(c); updateCount(); showClaim(c); } });
}

function sourceHtml(c) {
  return c.sources.map((s) => {
    const alreadySaysConsulted = /consultad|checked/i.test(s.date);
    const checked = alreadySaysConsulted ? '' : ' · ' + (lang === 'en' ? 'checked ' : 'consultado ') + esc(s.checked);
    return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + ' ↗</a><span>' + esc(s.org) + ' · ' + esc(s.date) + checked + '</span></li>';
  }).join('');
}

function toneOptions() { return REGISTERS.map((x) => '<option value="' + x.id + '"' + (x.id === tone ? ' selected' : '') + '>' + esc(toneLabel(x)) + '</option>').join(''); }

function showClaim(claim, opts) {
  currentClaim = claim;
  const html = '<article class="reply-card">' +
    '<section class="chat-col">' +
    '<div class="incoming"><span class="msg-label">' + esc(t('incomingLabel')) + '</span><p>' + esc(claimText(claim)) + '</p></div>' +
    '<div class="verdict-strip"><span class="verdict ' + verdictClass(claim) + '">' + esc(claimVerdict(claim)) + '</span><span>' + esc(verdictGloss(claim)) + '</span></div>' +
    '<div class="reply-builder"><div class="reply-builder-head"><h3>' + esc(t('replyTitle')) + '</h3></div>' +
    '<blockquote id="replyText" class="reply-text" contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true" aria-label="' + esc(t('replyTitle')) + '"></blockquote>' +
    '<div class="register-row"><label for="toneSelect">' + esc(t('tone')) + '</label><select id="toneSelect">' + toneOptions() + '</select></div>' +
    '<div class="reply-actions"><button type="button" class="btn primary" id="copyReply">' + esc(t('copy')) + '</button><button type="button" class="btn ghost" id="shareReply">' + esc(t('share')) + '</button><span id="copyStatus" class="tiny" aria-live="polite"></span></div>' +
    '<p class="tiny edit-hint">' + esc(t('editHint')) + '</p>' +
    '</div>' +
    '</section>' +
    '<aside class="source-col"><p class="eyebrow">' + esc(claimTheme(claim)) + '</p><h2>' + esc(t('whatWeKnow')) + '</h2><p class="explanation">' + esc(claimExplanation(claim)) + '</p>' +
    '<details class="sources" open><summary>' + esc(t('sources')) + ' <span class="tiny">(' + claim.sources.length + ')</span></summary><ul>' + sourceHtml(claim) + '</ul></details>' +
    '<p class="provenance"><strong>' + esc(t('provenance')) + ':</strong> ' + esc(claimProvenance(claim)) + '</p>' +
    '</aside>' +
    '</article>';
  showResult(html, 'clear', opts);
  $('toneSelect').addEventListener('change', (e) => { tone = e.target.value; localStorage.setItem('rr-tone', tone); updateReply(); });
  $('copyReply').addEventListener('click', async () => { const ok = await copyText($('replyText').textContent); $('copyStatus').textContent = ok ? t('copied') : ''; });
  $('shareReply').addEventListener('click', async () => { const text = $('replyText').textContent; if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } const ok = await copyText(text); $('copyStatus').textContent = ok ? t('copied') : ''; });
  updateReply();
}

function updateReply() {
  if (!currentClaim || !$('replyText')) return;
  $('replyText').textContent = buildReply(currentClaim, tone, lang);
}

async function copyText(text) {
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); return true; } } catch (e) {}
  try { const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e) { return false; }
}

function renderNear(candidates) {
  const html = '<article class="reply-card state-card"><p class="eyebrow">' + (lang === 'en' ? 'Almost' : 'Casi') + '</p><h2>' + esc(t('nearTitle')) + '</h2><p class="explanation">' + esc(t('nearBody')) + '</p><div class="candidates">' + candidates.map((c) => '<button type="button" class="candidate" data-claim="' + esc(c.id) + '">' + esc(claimText(c)) + '</button>').join('') + '</div><button type="button" class="btn ghost" id="noneBtn">' + esc(t('noneOfThese')) + '</button></article>';
  showResult(html, 'near');
  result.querySelectorAll('.candidate').forEach((b) => b.addEventListener('click', () => { const c = findClaim(b.dataset.claim); if (c) { currentClaim = c; showClaim(c); } }));
  $('noneBtn').addEventListener('click', () => renderUnknown());
}

function renderUnknown() {
  currentClaim = null;
  const links = HELP_LINKS.map((l) => '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' ↗</a>').join(' · ');
  const nearby = CLAIMS.slice(0, 3).map((c) => '<button type="button" class="lib-card" data-claim="' + esc(c.id) + '"><span class="lib-theme">' + esc(claimTheme(c)) + '</span><span class="lib-arrow" aria-hidden="true">→</span></button>').join('');
  const html = '<article class="reply-card state-card"><p class="eyebrow">' + (lang === 'en' ? 'No match' : 'Sin coincidencia') + '</p><h2>' + esc(t('unknownTitle')) + '</h2><p class="explanation">' + esc(unknownMessage(lang)) + '</p>' +
    '<div class="safe-box"><h3>' + esc(t('safeReplyTitle')) + '</h3><blockquote class="reply-text" id="safeReply">' + esc(safeReply(lang)) + '</blockquote><button type="button" class="btn ghost" id="copySafe">' + esc(t('copy')) + '</button></div>' +
    '<p class="microcopy">' + esc(t('mediaHelp')) + '</p><p><strong>' + esc(t('checkThese')) + '</strong></p><div class="help-links">' + links + '</div>' +
    '<h3 class="nearby-title">' + esc(t('libraryJump')) + '</h3><div class="nearby">' + nearby + '</div></article>';
  showResult(html, 'unknown');
  $('copySafe').addEventListener('click', async () => { await copyText($('safeReply').textContent); $('copySafe').textContent = t('copied'); });
  result.querySelectorAll('.lib-card').forEach((b) => b.addEventListener('click', () => { const c = findClaim(b.dataset.claim); if (c) { currentClaim = c; showClaim(c); } }));
}

function renderCrisis() {
  currentClaim = null;
  const c = CRISIS[lang];
  const html = '<article class="reply-card state-card crisis"><p class="eyebrow">' + (lang === 'en' ? 'Urgent' : 'Urgente') + '</p><h2>' + esc(c.title) + '</h2><p class="explanation">' + esc(c.body) + '</p><div class="help-links">' + c.links.map((l) => '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' ↗</a>').join(' · ') + '</div></article>';
  showResult(html, 'crisis');
}

function rerenderKind() { const kind = result.dataset.kind; if (kind === 'unknown') renderUnknown(); else if (kind === 'crisis') renderCrisis(); else if (kind === 'negated') { const c = findClaim(result.dataset.claimId); if (c) renderNegated(c); } }

function analyze() {
  const text = input.value.trim();
  if (!text) { showResult('<article class="reply-card state-card"><p class="explanation">' + esc(t('baseEmpty')) + '</p></article>', 'empty'); return; }
  const m = matchClaim(text);
  if (m.kind === 'out-of-scope') { renderCrisis(); return; }
  if (m.kind === 'negated') { renderNegated(m.claim); return; }
  if (m.kind === 'clear') { showClaim(m.claim); return; }
  if (m.kind === 'near' && m.candidates.length) { renderNear(m.candidates); return; }
  renderUnknown();
}

$('claimForm').addEventListener('submit', (e) => { e.preventDefault(); analyze(); });
input.addEventListener('input', updateCount);
$('langEs').addEventListener('click', () => { if (lang !== 'es') { lang = 'es'; localStorage.setItem('rr-lang', lang); applyLanguage(); } });
$('langEn').addEventListener('click', () => { if (lang !== 'en') { lang = 'en'; localStorage.setItem('rr-lang', lang); applyLanguage(); } });

updateCount();
applyLanguage();
const firstClaim = findClaim('vapeo');
if (firstClaim) { input.value = claimText(firstClaim); updateCount(); showClaim(firstClaim, { keepScroll: true }); window.scrollTo(0, 0); }
