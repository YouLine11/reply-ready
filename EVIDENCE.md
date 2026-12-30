# Reply Ready — evidence file (as of 2026-12-30 22:15 CET)

## Built

- Static, mobile-first web app, Spanish default with a full English toggle.
- Verified index: **9 claims** (8 false/misleading/no-evidence entries plus **1 true prevention claim**), each with at least one named institutional, expert or fact-checking source, date checked and labelled provenance.
- Four states: clear match, near/ambiguous prompt, unknown fallback, out-of-scope/crisis handoff; plus a separate **"denies the myth"** state that refuses to label a true denial as the myth.
- Three hand-written registers per claim in Spanish and English (54 authored replies: 27 ES + 27 EN), with no chat-template slots; the reply is **editable and shown first**; copy is one click; no auto-send.
- Method, classroom kit and evidence pages; strict CSP; no external scripts/fonts/trackers.
- Node static server with zero dependencies; deployable on a free host.

## Verified automatically

- **23 Node tests pass**: 18 engine/content tests (all 18 exact Spanish/English claims, accents, a misspelling, a paraphrase, true denials of myths, polite question wrappers, a single-keyword near match, an unrelated unknown, empty input, crisis/out-of-scope, input bound, three distinct authored replies per claim per language, no chat-template boilerplate, source/provenance completeness, at least one true claim) and 5 server tests (health, CSP/static, module serving, 404/405, method/kit/evidence pages).
- **33 headless-Chrome checks pass**: product-first landing with a preloaded checked example, reply visible without a click, three distinct authored registers, one-click copy with no confirmation detour, edited reply is copied, share fallback, English toggle, Spanish toggle, true prevention claim, true denial is not labelled as the myth, denial state exposes the circulating claim, lemon-water sample, near prompt, choosing a candidate, unknown fallback with safe reply and Maldita link, self-harm crisis panel with 112/024, mobile no-overflow before and after a result, mobile energy-drink result, self-hosted fonts, the acid-yellow chat identity and no uncaught errors.
- Reports: `demo/browser-check.json` and `demo/unit-tests.txt` (saved from the last run; these are the entrant's own reports, not an external audit).

## Safeguards and corrections in this build

1. **Vape source line (corrected 28 Dec 2026 after independent audit):** the vape reply now cites **the CDC (checked 27-12-2026)** for the nicotine statement, which is CDC's own wording; PNSD (2022) remains listed as a supporting source for harm even without nicotine.
2. **Sunscreen:** the old generic sunscreen claim was replaced with **"El 'callo solar' protege la piel; hay que tomar el sol sin protector."**, directly debunked by an **AEMPS note dated 21-04-2026**. The 2019 sun-safety note is supporting context only.
3. **Mobile/cancer:** added **ICNIRP 2020** and the WHO statement that the evidence is controversial and any effect would be extremely small. The 2016 WHO Q&A is no longer presented alone as current evidence.
4. **All-negative index:** added a **Verdadero** claim that HPV vaccination helps prevent cervical cancer (WHO). The index now shows a true label with a green treatment.
5. **Short reply:** the **Corta/Short** register keeps the fact, the source **and the date**, and trims the pleasantries, so the reply reads more like a chat message.
6. **Sources open by default**, a one-line gloss for each verdict, all nine claims have sample chips, and contrast was darkened.
7. **Screening safety:** true statements that deny a known myth are not given the myth's verdict; they get a "denies the rumour" state. Polite question wrappers are unwrapped. Tests cover both.
8. **De-escalation:** the method page says that if the other person takes it badly, do not keep arguing. The product itself no longer appends coaching text to the reply.
9. **Classroom safeguard:** the kit tells teachers not to collect chat content or force participation and to refer a mental-health/eating concern to the school support team.

## Not yet measured — honest n = 0

- **No participant pilot has run.** No student or peer has used the app in a consented test. No utilization, comprehension or behaviour-change numbers exist.
- **No learning outcome is claimed.** The hypothesis is that a sourced reply in the right register is easier to send and less likely to escalate than a bare correction. That is a hypothesis for a small pilot, not a result.
- **No classroom data.** No teacher has run the kit yet.
- **Live URL:** https://reply-ready.surge.sh/ — **live, HTTP 200** on Surge. The chat-first rebuild (23 Node + 33 browser checks) is deployed and was proven byte-identical to the public repository on 30 Dec 2026 (SHA-256 parity: index.html, src/app.js, src/matcher.js, src/replies.js, styles.css, data/claims.js, evidencia.html, and the film). GitHub repository: https://github.com/YouLine11/reply-ready. Surge Git mirror: https://reply-ready.surge.sh/repo.git/ (Git over HTTP; clone it to inspect the full source).
- **Pitch video (current film):** `demo/pitch-v2.mp4` — 58.77 s, 1920x1080, 30 fps, H.264/AAC, 8 burned-in Spanish captions, 2,605,341 bytes, SHA-256 007713DF0C5610899EF98074F2F9DB61FA6CC6A98C37383E734D28B24D6B545D. It uses real captures of the rebuilt UI plus designed cards and a **disclosed synthetic scratch voice** (Edge `en-US-AvaNeural`). The end card and captions show the live demo URL; this cut is within the 3-minute Devpost limit.

## Research basis used in the product

- The reply pattern (fact first, myth once, concrete source, room for the person) follows the *Debunking Handbook 2020*: https://climatecommunication.gmu.edu/all/the-debunking-handbook-2020/ (checked 2026-12-27).
- The app does **not** claim that the Handbook proves Reply Ready works; it is a practical writing guide, not an evaluation of this product.

## Known limits

- Index size: 9 claims; one is true. This is a seed, not a complete fact-checking service.
- Matching is text-based; sentence meaning can be missed. The near/unknown/denied states are deliberately conservative.
- No live fact-checking and no LLM judge at runtime.
- Sources can change after the index date.
- "Human-verified" means the solo entrant reviewed every source, with AI-assisted retrieval. An **AI-assisted independent audit** was done on 28 Dec 2026; it is **not** a human clinician and **not** a second human fact-checker. This is stated in the method page and in the pitch.

## Provenance

All claims are documented by named institutions or Spanish fact-checkers; none is presented as collected from a private chat, a peer, or a classroom. No names, ages, screenshots, phone numbers or chat metadata were collected. The only browser storage keys are `rr-lang`, `rr-rel` and `rr-tone`.
