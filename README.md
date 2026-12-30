# Reply Ready

**A calm, sourced reply to a health rumour in your chat.** Reply Ready is a new, from-scratch project for **HackTheCure 2026**, track **Health Education & Misinformation**.

Paste a health claim forwarded to you. Reply Ready checks the text against a small, manually checked, dated index of 9 claims (sources checked 27 Dec 2026) and gives you a reply you can actually send: fact first, myth once, a concrete source, and a tone that fits the relationship. Spanish first; English toggle.

**Live demo (static host):** https://reply-ready.surge.sh/ — live, HTTP 200; the deployed static files are byte-identical to this repository.  
**Public code:** https://github.com/YouLine11/reply-ready (GitHub) · mirror https://reply-ready.surge.sh/repo.git/ — clone the mirror with `git clone https://reply-ready.surge.sh/repo.git`; full source, tests and evidence.  
**Film:** `demo/pitch-v2.mp4` — 58.77 s, 1920×1080, synthetic voice disclosed; the end card shows the live demo.

![Reply Ready desktop screenshot](demo/reply-ready-desktop.png)

## Run it locally

Requires Node.js 20+ and no dependencies. Tested on Node 24.22.1 (28 Dec 2026).

~~~powershell
node server.mjs
~~~

Open http://127.0.0.1:4185/.

Or serve the static files with any static server. The site needs no API keys, accounts, database or external services.

## What it does

1. **Paste a message.** Text only; max 400 characters.
2. **Match against the checked index.** Accents, case and punctuation are ignored; a few common misspellings are tolerated. If the text clearly matches one entry, it shows the verdict. If it looks like more than one, it asks which one you mean. If it matches nothing, it says so and does not invent a verdict.
3. **Read the verdict and the evidence.** Falso, Engañoso, Sin evidencia or Verdadero (False, Misleading, No evidence, True), a one-line gloss, a plain-Spanish explanation, sources with dates, and an honest provenance label.
4. **Choose a register.** Suave / Corta / Directa in Spanish, Gentle / Short / Direct in English. All three replies are hand-written; the fact and source do not change. The reply is editable and copies in one click, with no confirmation detour.
5. **Copy or share.** Nothing is sent automatically. Copy uses the Clipboard API with a textarea fallback; Share uses the Web Share API when available.
6. **Out-of-scope help.** Self-harm, suicide, eating-disorder and emergency language routes to a human-help panel (112, 024, ANAR 116 111), not a verdict. A true statement that denies a known myth (for example, "vapes are not just water") is not given the myth's verdict.
7. **Unknown fallback.** Links to Maldita.es, Newtral, EFE Verifica and WHO health topics plus a safe source-asking reply.

The app opens on a real claim already checked, with the reply and evidence visible; the nine sample chips are the index. The **Método**, **Kit de aula** and **Evidencia** pages explain the limits, give a 15-minute classroom activity and state what is not yet known.

## The nine claims

| Theme | Claim (Spanish) | Verdict | Main source |
|---|---|---|---|
| Vapeo | Los vapeadores solo tienen agua y no hacen daño. | Falso | Ministerio de Sanidad (PNSD), CDC |
| Bebidas energéticas | Las bebidas energéticas son solo refrescos con vitaminas y no afectan a los adolescentes. | Falso | AESAN |
| Callo solar | El 'callo solar' protege la piel; hay que tomar el sol sin protector. | Falso | AEMPS (2026) |
| Aspartamo | El aspartamo causa cáncer. | Engañoso | OMS / FAO (JECFA) |
| Antibióticos | Los antibióticos curan los resfriados y la gripe. | Falso | CDC, OMS |
| Vacuna del VPH | La vacuna del VPH causa infertilidad. | Falso | CAV-AEP, OMS (GACVS) |
| Vacuna del VPH: prevención | La vacuna del VPH ayuda a prevenir el cáncer de cuello uterino. | Verdadero | OMS |
| Móvil y cáncer | Usar el móvil causa cáncer. | Sin evidencia | OMS, ICNIRP (2020) |
| Agua con limón | Beber agua con limón en ayunas cura el cáncer. | Falso | Maldita.es, AECC |

Each entry has at least one named institutional, expert or fact-checking source and a date checked. None is presented as collected from a private chat. Full audit: [CLAIMS_AUDIT.md](CLAIMS_AUDIT.md).

## Why this design

Most tools stop at a verdict. The hard moment is social: a friend or relative forwards a claim and correcting it can feel rude or risky. Reply Ready makes the correction script the product. The reply pattern follows the *Debunking Handbook 2020*: lead with the fact, mention the myth once, give a concrete source, and leave the other person room to change their mind.

## Privacy and safety

- No accounts, analytics, ads, trackers, external fonts or third-party scripts.
- The pasted text stays in the browser tab. Only language and register may be saved in localStorage.
- The index is static. There is no live web search and no LLM deciding truth.
- Medical boundary: education, not diagnosis, treatment or personal medical advice.
- Out-of-scope content goes to human help.
- No claim is verified without a source. If it is not in the index, the app says it cannot give a verdict.

## Tests

~~~powershell
npm test
~~~

**23 Node tests pass** (18 engine/content + 5 server), plus **33 headless-Chrome browser checks** covering: product-first landing with a checked example, three authored registers, one-click copy and manual edits, share fallback, English/Spanish toggle, the true prevention claim, a true statement that denies a myth, lemon-water sample, near-match prompt, unknown fallback, self-harm crisis handoff, mobile no-overflow, mobile energy-drink result, self-hosted fonts, the acid-yellow chat identity and no uncaught errors.

Reports: `demo/unit-tests.txt`, `demo/browser-check.json`.

To reproduce the 33 browser checks locally, start Chrome with remote debugging on port 9333, then run the script (it starts its own server and opens a new tab):

~~~powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --remote-debugging-port=9333 --user-data-dir="$env:TEMP\rr-cdp" about:blank
node tests/browser-check.mjs
~~~

## Project structure

- `index.html`, `styles.css` — mobile-first Spanish/English interface.
- `src/app.js` — UI state, matching calls, reply rendering, copy/share, language toggle.
- `src/matcher.js` — normalisation, fuzzy matching, near/unknown/out-of-scope routing.
- `src/replies.js` — 54 hand-written replies (9 claims × 3 registers × 2 languages).
- `data/claims.js` — 9 checked claims, sources and provenance.
- `metodo.html`, `kit.html`, `evidencia.html` — method, classroom kit, evidence.
- `server.mjs` — zero-dependency Node static server with CSP and no-store headers.
- `tests/` — Node and browser tests.
- `demo/` — screenshots and test reports.

## Honest limitations

- There is **no student pilot yet**: no participant data, no measured behaviour change, no classroom results. n = 0. An independent adversarial AI re-review on 28 Dec 2026 scored the rebuilt site **62/100 and NO** — a credible finalist, but still nine text-only claims, no screenshot/voice-note input and no real-world use.
- Nine claims are a seed, not a complete fact-checking service. One is a true prevention claim, so the index is not all-negative.
- Matching is text similarity, not comprehension; ambiguous or paraphrased claims can receive a near-match prompt or the unknown fallback. That is safer than a wrong verdict.
- The "why this works" copy is a practical coaching pattern, not a clinical claim. The broader evidence base is research on social correction and inoculation; the app does not overstate it.
- Sources are dated and checked at build time; they can change after submission.
- "Checked" means one solo entrant reviewed every source, with AI-assisted retrieval. An AI-assisted independent audit was done on 28 Dec 2026; it is not a human clinician and not a second human fact-checker.

## Event and AI disclosure

Built from scratch during HackTheCure 2026 (27 Dec 2026 – 2 Jan 2027) in the **Health Education & Misinformation** track by a solo entrant (15, Spain). No pre-existing code, assets or screenshots were reused. An AI coding assistant (DeepSeek Harness) helped with research retrieval, code and copy; the entrant set the requirements, reviewed every source and approves the submission. No fake data, partners, participants or claims.

**Not medical advice.** In an emergency in Spain, call 112. The 024 line supports suicidal thoughts.
