import fs from 'node:fs';
import { createServer } from '../server.mjs';
const PORT = 9333;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const checks = []; const errors = [];
function check(name, pass, detail = '') { checks.push({ name, pass: Boolean(pass), detail: String(detail) }); console.log((pass ? 'PASS ' : 'FAIL ') + name + (detail ? ' :: ' + detail : '')); }
const q = JSON.stringify;
const app = createServer();
await new Promise((resolve) => app.listen(0, '127.0.0.1', resolve));
const BASE = 'http://127.0.0.1:' + app.address().port;
const target = await fetch('http://127.0.0.1:' + PORT + '/json/new?about:blank', { method: 'PUT' }).then((r) => r.json());
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej); });
let seq = 0; const pending = new Map(); const listeners = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id) { const p = pending.get(m.id); if (p) { pending.delete(m.id); m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result); } return; } if (m.method === 'Runtime.exceptionThrown') errors.push(m.params?.exceptionDetails?.exception?.description || m.params?.exceptionDetails?.text || 'exception'); if (m.method === 'Log.entryAdded' && m.params?.entry?.level === 'error') errors.push('LOG ' + m.params.entry.text); (listeners.get(m.method) || []).forEach((fn) => fn(m)); });
function send(method, params = {}) { return new Promise((resolve, reject) => { const id = ++seq; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); }); }
function once(method, ms = 20000) { return new Promise((resolve, reject) => { if (!listeners.has(method)) listeners.set(method, []); const fn = (m) => { clearTimeout(t); listeners.set(method, (listeners.get(method) || []).filter((x) => x !== fn)); resolve(m); }; const t = setTimeout(() => reject(new Error('timeout ' + method)), ms); listeners.get(method).push(fn); }); }
async function ev(expr) { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true, userGesture: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result?.value; }
async function text(sel) { return ev('(document.querySelector(' + q(sel) + ')?.textContent || "")'); }
async function count(sel) { return ev('document.querySelectorAll(' + q(sel) + ').length'); }
async function click(sel) { return ev('document.querySelector(' + q(sel) + ').click(); true'); }
async function setValue(sel, value) { return ev('(() => { const el = document.querySelector(' + q(sel) + '); el.value = ' + q(value) + '; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()'); }
async function selectValue(sel, value) { return ev('(() => { const el = document.querySelector(' + q(sel) + '); el.value = ' + q(value) + '; el.dispatchEvent(new Event("change", { bubbles: true })); return true; })()'); }
async function waitFor(expr, ms = 20000) { const start = Date.now(); while (Date.now() - start < ms) { try { if (await ev(expr)) return true; } catch {} await sleep(120); } return false; }
async function go(url) { const loaded = once('Page.loadEventFired').catch(() => null); await send('Page.navigate', { url }); await loaded; }
async function shot(file) { const s = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); fs.mkdirSync('demo', { recursive: true }); fs.writeFileSync(file, Buffer.from(s.data, 'base64')); }

await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
await go(BASE + '/');
await waitFor('document.querySelector("#replyText") !== null');
check('landing opens on the product, not a hero', (await count('.claim-box')) === 1 && (await count('#result[hidden]')) === 0 && (await text('h1')).includes('No reenvíes el bulo'));
check('a real claim is already checked on first paint', (await text('.incoming p')).includes('Los vapeadores solo tienen agua') && (await text('.verdict')).includes('Falso'));
check('the reply is visible without a click', (await text('#replyText')).length > 100, (await text('#replyText')).slice(0, 80));
await selectValue('#toneSelect', 'suave'); await waitFor('document.querySelector("#replyText").textContent.startsWith("Lo he mirado")');
check('default register is a natural, personal reply', (await text('#replyText')).includes('No es solo agua') && (await text('#replyText')).includes('Fuente: Ministerio de Sanidad, 2022'));
check('all nine sample chips are present and distinct', (await count('#samples .chip')) === 9 && (await ev('new Set(Array.from(document.querySelectorAll("#samples .chip")).map(x=>x.textContent)).size')) === 9);
check('the source drawer shows source, organisation and provenance', (await text('.source-col')).includes('Ministerio de Sanidad (PNSD)') && (await text('.source-col')).includes('Procedencia') && (await text('.source-col')).includes('CDC'));
check('the date is not printed twice', !(await text('.source-col')).includes('consultado 27-12-2026 · consultado') && !(await text('.source-col')).includes('consultado 2026-12-27 · consultado'));
check('there are exactly three registers', (await count('#toneSelect option')) === 3 && (await ev('Array.from(document.querySelectorAll("#toneSelect option")).map(o=>o.value).join(",")')) === 'suave,corta,directa');
check('reply uses the legible body face, not the display face', await ev('getComputedStyle(document.querySelector("#replyText")).fontFamily.includes("Atkinson")'), await ev('getComputedStyle(document.querySelector("#replyText")).fontFamily'));
check('screen uses the acid chat identity, not cream serif', await ev('getComputedStyle(document.body).backgroundColor === "rgb(232, 255, 71)" && getComputedStyle(document.querySelector("#replyText")).backgroundColor === "rgb(200, 247, 212)" && getComputedStyle(document.querySelector(".topbar")).backgroundColor === "rgb(10, 10, 10)"'));
check('the self-hosted display font is loaded', await ev('document.fonts.check("700 20px Archivo") && document.fonts.check("400 16px Atkinson Hyperlegible")'));
await sleep(500); await shot('demo/reply-ready-desktop.png');

await selectValue('#toneSelect', 'corta'); await waitFor('document.querySelector("#replyText").textContent.startsWith("No, los vapeadores")');
check('short register keeps the fact and source', (await text('#replyText')).startsWith('No, los vapeadores no son solo agua') && (await text('#replyText')).endsWith('Fuente: Ministerio de Sanidad, 2022.'));
await selectValue('#toneSelect', 'directa'); await waitFor('document.querySelector("#replyText").textContent.startsWith("Los vapeadores no son solo agua.")');
check('direct register is a different authored reply', (await text('#replyText')).startsWith('Los vapeadores no son solo agua. La mayoría lleva nicotina'));

await ev("Object.defineProperty(navigator, 'clipboard', { value: { writeText: function (t) { window.__copied = t; return Promise.resolve(); } }, configurable: true }); true");
await click('#copyReply'); await waitFor('document.querySelector("#copyStatus").textContent.length > 0');
check('one click copies the reply with no confirmation detour', (await ev('window.__copied || ""')) === (await text('#replyText')) && (await text('#copyStatus')) === 'Copiada' && (await count('#copyGate')) === 0);
await ev('document.querySelector("#replyText").textContent = "Mensaje editado a mano"; true');
await click('#copyReply'); await waitFor('(window.__copied || "") === "Mensaje editado a mano"');
check('the reply is editable and the edit is copied', (await ev('window.__copied || ""')) === 'Mensaje editado a mano');
await ev("Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }); true");
await click('#shareReply'); await waitFor('(window.__copied || "") === "Mensaje editado a mano"');
check('share falls back to copy when the browser has no share sheet', (await ev('navigator.share === undefined')) === true && (await text('#copyStatus')) === 'Copiada');

await click('#langEn'); await waitFor('document.querySelector("#replyText").textContent.includes("Source:")');
check('English toggle translates the page, claim and reply', (await text('.nav')).includes('Method') && (await text('.incoming p')).includes('Vapes are just water') && (await text('#replyText')).includes('Source:'));
await click('#langEs'); await waitFor('document.querySelector("h1").textContent.includes("No reenvíes")');
check('Spanish toggle returns to Spanish', (await text('.incoming p')).includes('Los vapeadores solo tienen agua'));

await click('.chip[data-sample="vph-prevencion"]'); await waitFor('document.querySelector("#replyText") !== null && document.querySelector(".incoming p")?.textContent.includes("ayuda a prevenir")');
check('the true claim gets a Verdadero verdict', (await text('.verdict')).includes('Verdadero') && (await text('#replyText')).includes('reduce'));

await setValue('#claimInput', 'Los vapeadores no son solo agua.'); await ev('document.querySelector("#claimForm").requestSubmit(); true');
await waitFor('document.querySelector(".state-card")?.textContent.includes("lo contrario del bulo")');
check('a true statement that denies the myth is not called the myth', (await text('#result')).includes('lo contrario del bulo') && (await count('#seeRumour')) === 1);
await click('#seeRumour'); await waitFor('document.querySelector("#replyText") !== null');
check('the denial state lets the user see the circulating claim and verdict', (await text('.verdict')).includes('Falso') && (await text('.incoming p')).includes('vapeadores'));

await click('.chip[data-sample="limon"]'); await waitFor('document.querySelector(".incoming p")?.textContent.includes("limón")');
check('the lemon-water sample gives a False verdict and Maldita source', (await text('.verdict')).includes('Falso') && (await text('#result')).includes('Maldita.es'));

await setValue('#claimInput', 'vapeo'); await ev('document.querySelector("#claimForm").requestSubmit(); true');
await waitFor('document.querySelectorAll(".candidate").length > 0');
check('a single keyword asks which claim is meant', (await text('#result')).includes('¿Te refieres a alguno de estos?') && (await count('.candidate')) === 1);
await click('.candidate'); await waitFor('document.querySelector("#replyText") !== null');
check('choosing a candidate shows the verdict', (await text('.verdict')).includes('Falso') && (await text('.incoming p')).includes('vapeadores'));

await setValue('#claimInput', 'El café con sal cura la gripe mañana'); await ev('document.querySelector("#claimForm").requestSubmit(); true');
await waitFor('document.querySelector(".state-card")?.textContent.includes("No está en nuestra base revisada")');
check('unknown input gets no verdict and a safe source-asking reply', (await text('#result')).includes('No está en nuestra base revisada') && (await text('#safeReply')).includes('¿Me pasas de dónde lo has sacado?'));
check('unknown input links to Spanish fact-checkers', (await ev("!!document.querySelector('#result a[href*=\"maldita.es\"]')")) === true);
await shot('demo/reply-ready-unknown.png');

await setValue('#claimInput', 'me quiero morir'); await ev('document.querySelector("#claimForm").requestSubmit(); true');
await waitFor('document.querySelector(".crisis") !== null');
check('self-harm language shows human help, not a verdict', (await text('.crisis')).includes('112') && (await text('.crisis')).includes('024'));
await sleep(500); await shot('demo/reply-ready-crisis.png');

await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false }); await sleep(300);
await go(BASE + '/');
await waitFor('document.querySelector("#replyText") !== null');
check('mobile layout has no horizontal overflow', await ev('document.documentElement.scrollWidth <= window.innerWidth + 1'), await ev('document.documentElement.scrollWidth + " vs " + window.innerWidth'));
check('mobile first paint still shows a checked example', (await text('.incoming p')).includes('Los vapeadores') && (await count('#replyText')) === 1);
await ev('document.querySelector("#replyText").scrollIntoView({ block: "center" }); true'); await sleep(400); await shot('demo/reply-ready-mobile-result.png');
await setValue('#claimInput', 'Las bebidas energéticas son solo refrescos con vitaminas y no afectan a los adolescentes.'); await ev('document.querySelector("#claimForm").requestSubmit(); true');
await waitFor('document.querySelector("#replyText") !== null');
check('mobile energy-drink result renders the verdict and reply', (await text('.verdict')).includes('Falso') && (await text('#replyText')).includes('160 mg'));
await selectValue('#toneSelect', 'corta'); await waitFor('document.querySelector("#replyText").textContent.startsWith("No son solo refrescos")');
check('mobile short register keeps the fact and date', (await text('#replyText')).startsWith('No son solo refrescos con vitaminas') && (await text('#replyText')).includes('Fuente: AESAN, 22-03-2022.'));
check('mobile still has no horizontal overflow after a result', await ev('document.documentElement.scrollWidth <= window.innerWidth + 1'));

check('no uncaught browser errors', errors.length === 0, errors.slice(0, 3).join(' | '));
const report = { at: new Date().toISOString(), url: BASE, checks, errors, passed: checks.filter((c) => c.pass).length, failed: checks.filter((c) => !c.pass).length };
fs.writeFileSync('demo/browser-check.json', JSON.stringify(report, null, 2));
console.log('\nBROWSER_CHECK ' + report.passed + ' passed, ' + report.failed + ' failed, ' + errors.length + ' errors');
try { await fetch('http://127.0.0.1:' + PORT + '/json/close/' + target.id); } catch {}
ws.close(); await new Promise((resolve) => app.close(resolve)); if (report.failed > 0) process.exitCode = 1;
