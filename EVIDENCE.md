# Reply Ready — evidence file (as of 2026-12-31 00:45 CET)

## Built

- Static, mobile-first web app, Spanish default with a full English toggle.
- Verified index: **9 claims** (8 false/misleading/no-evidence entries plus **1 true prevention claim**), each with at least one named institutional, expert or fact-checking source, date checked and labelled provenance.
- Four states: clear match, near/ambiguous prompt, unknown fallback, out-of-scope/crisis handoff; plus a separate **"denies the myth"** state that refuses to label a true denial as the myth.
- Three hand-written registers per claim in Spanish and English (54 authored replies: 27 ES + 27 EN), with no chat-template slots; the reply is **editable and shown first**; copy is one click; no auto-send.
- A public 15-minute classroom kit (2 minutes of preparation + a 13-minute sequence) for one teacher, one real claim, students' own phones or a projected screen. No accounts, no student data, no install. **No teacher has run it yet; n = 0.**
- Method, classroom kit and evidence pages; strict CSP; no external scripts, fonts, trackers or analytics. The five fonts are self-hosted.
- Node static server with zero dependencies; deployable on a free host.

## Verified automatically

- **23 Node tests pass**: 18 engine/content tests (all 18 exact Spanish/English claims, accents, a misspelling, a paraphrase, true denials of myths, polite question wrappers, a single-keyword near match, an unrelated unknown, empty input, crisis/out-of-scope, input bound, three distinct authored replies per claim per language, no chat-template boilerplate, source/provenance completeness, at least one true claim) and 5 server tests (health, CSP/static, module serving, 404/405, method/kit/evidence pages).
- **33 headless-Chrome checks pass**: product-first landing with a preloaded checked example, reply visible without a click, three distinct authored registers, one-click copy with no confirmation detour, edited reply is copied, share fallback, English toggle, Spanish toggle, true prevention claim, true denial is not labelled as the myth, denial state exposes the circulating claim, lemon-water sample, near prompt, choosing a candidate, unknown fallback with safe reply and Maldita link, self-harm crisis panel with 112/024, mobile no-overflow before and after a result, mobile energy-drink result, self-hosted fonts, the acid-yellow chat identity and no uncaught errors.
- Reports: `demo/browser-check.json` and `demo/unit-tests.txt` (saved from the last run; these are the entrant's own reports, not an external audit). Last run: 31 Dec 2026.
- **Deployment check (31 Dec 2026):** https://reply-ready.surge.sh/ returns HTTP 200; /kit.html, /metodo.html and /evidencia.html return 200; all five declared woff2 fonts return 200. The deployed static files were verified byte-identical to this repository and to the GitHub `main` revision at the same commit.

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
10. **Fonts restored (31 Dec 2026):** the public site was missing its self-hosted woff2 files. Five font files were added to the repository, committed on top of the public history, deployed, and verified at HTTP 200 on the live URL. The site no longer falls back to missing fonts.

## Not yet measured — honest n = 0

- **No participant pilot has run.** No student or peer has used the app in a consented test. No utilization, comprehension or behaviour-change numbers exist.
- **No learning outcome is claimed.** The hypothesis is that a sourced reply in the right register is easier to send and less likely to escalate than a bare correction. That is a hypothesis for a small pilot, not a result.
- **No classroom data.** No teacher has run the kit yet. Reach is a public kit URL → teacher → classroom; there are no partner schools, no teacher training programme and no measured reach.
- **Live URL:** https://reply-ready.surge.sh/ — **live, HTTP 200**, verified 31 Dec 2026. The deployed static files and all five self-hosted fonts were verified. GitHub repository: https://github.com/YouLine11/reply-ready. Surge Git mirror: https://reply-ready.surge.sh/repo.git/ (Git over HTTP; clone it to inspect the full source). The mirror was verified at the same revision as GitHub `main`.
- **Film (current):** `demo/pitch-v3.mp4` — 114.5 s (1:54.5), 1920×1080, 30 fps, H.264/AAC, burned-in English captions with Spanish interface labels, 5,325,287 bytes, SHA-256 `13DE83E080F930EB9107ACDC15956B1CF64D571B4078EEEA7AEC18CE15FF09AD`. It uses real captures of the rebuilt UI plus designed cards and a **disclosed synthetic voice** (Edge `en-US-AvaNeural`). The film walks through the Spanish and English app, the unknown and crisis states, the classroom kit, the limits (n = 0, no runtime language model) and the research context. It is 1:54.5, inside the 3-minute Devpost limit and the 3:30 official limit.
- **Captions:** `demo/pitch-v3.srt` — 18 English cues, matching the burned-in captions.
- **Gallery:** `demo/gallery/01-title.png`, `02-demo-es.png`, `03-demo-en.png`, `04-classroom-kit.png`, `05-research.png`. Thumbnail: `demo/youtube-thumbnail.png` (1280×720).

## Research context used in the product

- The reply pattern (fact first, myth once, concrete source, room for the person) follows the *Debunking Handbook 2020*: https://climatecommunication.gmu.edu/all/the-debunking-handbook-2020/ (checked 2026-12-27). It is a practical writing guide, not an evaluation of this product and not a peer-reviewed trial.
- **Heiss, Nanz, Knupfer, Engel & Matthes (2023), "Peer correction of misinformation on social media: (In)civility, success experience and relationship consequences", *New Media & Society*, doi:10.1177/14614448231209946.** Three-wave panel in Germany: 1,513 participants in wave 1, 686 across all three waves. More frequent civil correction was associated with a higher likelihood of success, and a successful correction with positive relationship outcomes. Uncivil correction was associated with negative relationship consequences. This is observational evidence about correction experiences, not a trial of Reply Ready.
- **Stoeckel, Stöckli, Ceka, Ricchi, Lyons & Reifler (2024), "Social corrections act as a double-edged sword by reducing the perceived accuracy of false and real news in the UK, Germany, and Italy", *Communications Psychology* 2:13, doi:10.1038/s44271-024-00057-w.** Three preregistered experiments (N = 1,944 UK; 2,467 Italy; 2,210 Germany; 6,621 total). Social corrections reduced perceived accuracy of and engagement with false news. Corrections that flagged true news as false also reduced accuracy of and engagement with true news. This is the false-positive risk the app's conservative matching is designed to reduce, not evidence that the app succeeds.
- **Vijaykumar, Rogerson, Jin & de Oliveira Costa (2021), "Dynamics of social corrections to peers sharing COVID-19 misinformation on WhatsApp in Brazil", *JAMIA* 29(1):33–42, doi:10.1093/jamia/ocab219.** Cross-sectional survey of 726 Brazilian adults. Willingness to correct was medium to high; lower educational attainment and younger age were associated with less inclination to correct; perceived severity of COVID-19 and critical-evaluation ability were positively associated with correcting to the group or sender. This is health-setting context, not evidence for this app's wording, format or effect.

**None of these studies evaluated Reply Ready.** They are context for the design, not proof that the product works. No clinician and no independent second human fact-checker reviewed the sources or the app.

## Known limits

- Index size: 9 claims; one is true. This is a seed, not a complete fact-checking service.
- Matching is text-based; sentence meaning can be missed. The near/unknown/denied states are deliberately conservative.
- No live fact-checking and no LLM judge at runtime. There is no screenshot or voice-note input.
- Sources can change after the index date.
- "Checked" means the solo entrant reviewed every source, with AI-assisted retrieval. An **AI-assisted independent audit** was done on 28 Dec 2026; it is **not** a human clinician and **not** a second human fact-checker. This is stated in the method page and in the pitch.
- The film uses a synthetic voice; it is not a recording of a human. The demo screens are real captures of the app. No fabricated users, testimonials, partner schools or classroom results appear in the film or this repository.

## Provenance

All claims are documented by named institutions or Spanish fact-checkers; none is presented as collected from a private chat, a peer, or a classroom. No names, ages, screenshots, phone numbers or chat metadata were collected. The only browser storage keys are `rr-lang`, `rr-rel` and `rr-tone`.

Public repository: https://github.com/YouLine11/reply-ready  
Live product: https://reply-ready.surge.sh/  
Mirror: https://reply-ready.surge.sh/repo.git/
