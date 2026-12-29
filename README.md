# NariPath — নারীপথ

**A bilingual (Bangla/English) digital companion that helps women in Bangladesh find support, discover opportunities and navigate life with confidence.**

Millennium Fellowship project prototype · Live demo: https://syadanusratnahar-max.github.io/naripath/

NariPath does not replace existing organisations or provide medical, legal, financial or emergency services. It makes the support systems that already exist easier to discover, understand and use.

## What it does

- **বলুন · Just say it (the front door):** the first thing on the home screen. A woman types or says her problem in her own words, in Bangla, English or Banglish ("স্বামী মারধর করে", "fb id hack hoye geche", "my husband died, can I get an allowance?"). NariPath recognises which of **24 life situations** it is (violence at home, sexual violence, child marriage, dowry, divorce and denmohor, harassment, online abuse, scams, allowances, pregnancy, periods, illness, anaemia, feeling low, work, study, working abroad, wages, documents, business, saving, land, disasters) and builds one page: who to call now (big call buttons), three picture steps with a Listen button, the NariPath tools that help, the services, and, if she names her district ("আমি খুলনায় থাকি"), that district's offices with a map link. It runs entirely on the phone with a transparent keyword matcher, not an AI service: the page shows "because you wrote: …" so she can see why, offers the next-closest situations if it guessed wrong, and says plainly when it doesn't know instead of guessing, with a picture grid of all 24 situations. Words about immediate danger put a 999 card first; words about ending one's life put a gentle support card (Kaan Pete Roi, 999) first. Nothing typed is saved or sent. The microphone is optional and only shown where the browser supports speech input (the phone's browser turns speech into text). Steps can be shared by WhatsApp or SMS for someone helping a friend. Tested on 166 real-style sentences (`node scripts/test-bolo.js`); on 84 sentences written before the last tuning round it picked the right situation first 85% of the time, and when it missed it usually said it didn't know rather than picking the wrong one.
- **Motion that answers her:** every animation responds to something she does, and all of it switches off with *Reduce motion* (Settings or the phone's own setting). Tap a milestone on the home path and the woman walks along the stitched path to it before the topic opens. When NariPath reads aloud, the sentence being read is highlighted like a marker pen and scrolled into view, and the Listen button shows moving sound bars, so a slow reader can follow with her eyes. A "Just say it" answer is sewn together: the steps appear one by one, joined by a stitched thread. Taps leave a small running-stitch ring, pictures draw themselves when a page opens, and Android phones give a light vibration for calls, ticks and arrivals.
- **Tutor (শিক্ষক): practise every subject.** In Study (and Learn), for classes 1 to 10: Maths, English, Science, Bangla, and Bangladesh & the World. She picks her class and a subject, then a topic; each round is 10 multiple-choice questions with a hint before answering and the working or an explanation after, then a score. Works offline; best scores stay on the phone.
  - **Maths (31 topics, class 1 to 10):** from adding within 20 through fractions, decimals, percentages, ratio, equations, profit and loss, simple interest, (a+b)², simultaneous and quadratic equations, Pythagoras, circles and the median. Questions are generated, so practice never runs out, and every answer, wrong choice and step of working is calculated by the app. `node scripts/test-tutor.js` runs every generator 6,000 times and checks each answer against a separate calculation.
  - **English:** word meanings and a/an are generated from word lists (including hour, honest, university, uniform); plurals, opposites, tenses and prepositions come from written sets.
  - **Science, Bangla (synonyms, opposites, spelling, feminine forms), Bangladesh & the World:** 154 written questions in all, each with a short explanation, tagged by the classes they suit. Neutral facts only.
  - Written to follow the NCTB books but **not yet reviewed by a teacher**; the app says so.
- **Learn a language (ভাষা শিখুন):** in the safe-migration page (and from Study), a beginner course in **Arabic, Japanese, English, Chinese and French** for women going abroad to work. Seven short units, the same in every language: getting started, numbers and money, at work, daily needs, health, pay and rights (salary, day off, "please give me my passport"), and safety ("help", "call the police", "where is the Bangladesh Embassy?"). 61 phrases per language, written from a woman's point of view (feminine forms in Arabic and French). Each phrase shows the language's own script, its pronunciation in Bangla letters (plus romaji or pinyin for Japanese and Chinese), its Bangla meaning, and plays a recorded voice at normal or slow speed. Each unit ends with 5 practice questions (listen and pick the meaning, or read the meaning and pick the phrase); 4 right finishes the unit, and progress stays on the phone. A language's voices (about 300 KB) can be saved for use without internet. The hub also points to government Japanese and Korean courses at BMET training centres and warns against "language plus visa" broker packages.
  - Voices: Piper voices for Arabic, English, French and Chinese and Open JTalk for Japanese, recorded with `scripts/lang/synth_lang.py` from the phrases in `scripts/lang/lang_data.py` into `audio/lang/` (1.6 MB in total). Checked by transcribing every clip with Whisper: most multi-word phrases come back word for word; single words are harder for that check to judge. The Arabic voice is a man's; Japanese from Open JTalk sounds synthetic. If a clip can't play, the phone's own voice for that language is used. **Needs review by native speakers before wide use**, especially the Bangla-letter pronunciations and the Arabic.
- **Study (পড়াশোনা): every NCTB textbook, class 1 to 10.** In Learn → *Textbooks, class 1 to 10*. She picks her class (1 to 8, or 9–10) and sees that class's 2026 NCTB books, Bangla version: 132 books, with religion and optional subjects folded into one section so the list stays short. Each book has **Save to phone** (downloads the official PDF once, to the phone's Downloads folder, so it can be read without internet in any PDF reader), **Read** online, and **Link 2** (the government cloud mirror). Books she saved are marked on this phone; nothing else is stored. Links come from NCTB's own class pages; the English version is one tap away on NCTB's page. The page also explains how to read offline and points girls who left school to Bangladesh Open University's Open School (SSC and HSC at any age), stipends and scholarships. The books themselves are not copied into the app: there are 647 NCTB books in all, far too large to bundle, and NCTB distributes them from its own site.
- **Health, all in one place (স্বাস্থ্য):** one hub for every health page, opened from the home path's Health milestone, the services grid and Everyday help. It groups *Feeling sick?* (common illnesses, dengue, measles), *Women's health* (Period Shikkha, period calendar, blood and food), *Mother and child* (pregnancy and baby dates, the measles vaccine), *Mind* (feel better) and *Get care* (nearest hospital, ask an expert, reliable information, all health listings), with Shastho Batayon 16263 and 999 one tap away.
  - **Common illnesses:** fever, cough and cold, and diarrhoea, each with picture cards for care at home (fluids, ORS, zinc, rest, honey only over age 1) and when to see a health worker, plus a card on why antibiotics need a prescription. Medicine doses are never given: the app points to the label or a pharmacist.
  - **Dengue:** signs, how dengue goes day by day (the most dangerous time is when the fever goes down), care at home (only paracetamol, never aspirin or ibuprofen; fluids; a net even in the day), testing at government hospitals, and stopping mosquitoes.
  - **Measles (হাম):** signs, care (vitamin A from a health worker, keeping the child away from babies and pregnant women), and the free MR vaccine at 9 and 15 months, including what to do about a missed dose.
  - **Danger-sign check:** on these three pages she taps each sign she sees; any one shows a red *Go to a hospital now* card with 999, 16263 and the nearest hospital. Nothing is saved. Content follows WHO, CDC, UNICEF and DGHS (sources on each page) and is marked for review by a health professional. "Just say it" now recognises dengue and measles too.
- **Quick exit:** a red **বের হোন / Exit** button in the header on every page (or press Esc twice) leaves NariPath at once for a weather search and replaces the page in the tab's history so Back doesn't return to it. Settings and the app guide say plainly that it cannot erase browser history, and how to use a private tab instead. It can be turned off in Settings.
- **Hard words, explained:** the first time a hard word appears on a page (legal aid, eligibility, affidavit, denmohor, kabinnama, maintenance, custody, NID, Union Digital Centre, collateral, OTP and 15 more) it is underlined; a tap shows a one-line meaning in plain Bangla or English with Listen. All 25 are listed under Learn → *Hard words, explained*. Can be turned off in Settings.
- **Need a real person?:** one page of people who can help, grouped by need (right now, someone to talk to, free legal help, other helplines), how to go in person to district offices, and tips for calling (you can stay anonymous, say your district, note the name). Linked from the home page, every "Just say it" result and sensitive pages such as online safety, feeling better, scams, wages, safe migration and legal aid.
- **Community reports (ready to switch on):** after choosing what's wrong with a listing, she can send the report to the NariPath team through a Google Form, pre-filled with the listing and the problem, with an optional note (the app asks her not to write her name or number). Nothing is published automatically: the team checks each report against an official source. Until the form is set up, reports stay on the phone as before. See *Switching on community reports* below.
- **Services grid:** one colourful home screen of tools, like a mobile-banking app: Allowances, Applications, Work abroad, Near you, Eligibility, Documents, All services and My Path.
- **Allowances finder:** this year's (FY2026-27) amounts and rules for the old-age, widow and husband-deserted women, disability and Mother and Child allowances and the new Family Card. Two quick questions show *potentially relevant* allowances with matched and still-to-confirm criteria, how to apply (free), documents, timing and sources. Warns that a Family Card holder loses her other personal allowances.
- **My applications:** track any application (allowance, scholarship, loan, document) through Planning → Documents ready → Submitted → Under review → Approved / Not approved, with a follow-up date and calendar reminder. Stores only the name typed, the stage and the date, on the device.
- **Safe migration for work:** for women thinking of working abroad and their families: Probash Bondhu 24-hour line (16135, +8809610102030 from abroad), a 3-step agency licence check (BMET and BAIRA), migrant insurance and loan facts, warning signs, and before / abroad / coming-home checklists.
- **Every district covered:** for each of the 64 districts, NariPath lists five government offices that exist everywhere: the District Legal Aid Office (free lawyer, via 16699), the Women Affairs office (complaints of violence, child marriage, Mother and Child Benefit), the Social Services office (allowances), the Civil Surgeon's office (nearest government hospital and EPI centre) and the district administration portal, which lists every office's phone number. Each links to its official website and opens Google Maps directions. These district office listings show up in Explore and the navigator once a district is chosen, so the national lists stay short.
- **Support map:** a colourful, tappable map of all 64 districts, coloured by division and drawn inside the app (works offline, sends nothing). Tap a division to zoom in, then a district to see its offices with Call, Website and Directions; red dots mark One-Stop Crisis Centres. A **Coast** button highlights the 19 coastal districts.
- **Shelter finder** (map and Cyclones page): choose a district (coastal ones marked 🌊) to get a shelter search for each of its upazilas (494 upazilas) on Google Maps, plus whole-district, OpenStreetMap and district-portal links. No complete public dataset of shelter locations is openly available, so NariPath does not draw shelter pins; it reminds people that maps show only shelters someone has added and to confirm their official shelter with the Union Parishad, UNO office or CPP volunteers. "Find the nearest" buttons search Google Maps for a hospital, police station, Union Parishad, Social Services office or cyclone shelter. Every listing with an address also has a Directions link.
- **Mother and baby timeline:** enter a due date (or months pregnant) or a baby's birth date to see the national antenatal check-up schedule, postnatal check-ups, and the free EPI vaccine dates, plus danger signs and 16263. **Find care near you** has one-tap Google Maps searches (hospital, maternity care, Mother and Child Welfare Centre, community clinic, child doctor, vaccination centre, pharmacy, Upazila Health Complex), a district picker showing that district's hospital, Mother and Child Welfare Centre, One-Stop Crisis Centre and Civil Surgeon's office, and a short guide to which facility is for what. Information only: the dates are never saved and are forgotten when she leaves the screen.
- **Everyday help (প্রতিদিনের সাহায্য), designed for women who read little:** eight picture-first tools on the home screen and in one hub. Every card has a big picture, one short line, a Listen button (NariPath's recorded voice) and, where useful, a big green call button; questions are answered with large Yes/No pictures. Nothing typed is saved.
  - **Online safety:** what to do about harassment, hacking or blackmail (don't pay, save proof, report, women's cyber police 01320000888, StopNCII for intimate-image threats, legal aid 16699, 999), and how to protect an account (strong password, two-step login, never share codes, private profile, facebook.com/hacked).
  - **Money safety and saving:** golden rules for bKash/Nagad (never share PIN or code; real calls only from 16247 / 16167), saving a little every week, accounts in your own name, savings schemes, link to allowances.
  - **Is it a scam?** Four picture questions (PIN or code? account "blocked"? prize or allowance by phone? "money sent by mistake"?) give a clear verdict with helplines.
  - **Wages and leave:** overtime calculator (basic ÷ 208 × 2 × hours, Labour Act s.108) and a maternity pay estimate (3-month average daily wage × 120 days, as amended in November 2025), with the six-month and two-children rules explained and links to BLAST's Sromik Jigyasha and legal aid. Number boxes have big − / + buttons.
  - **Feel better:** a one-minute guided breathing circle with voice cues, small things that help, Kaan Pete Roi (09612119911, 3 pm–3 am daily) and 999.
  - **Blood and food:** signs of anaemia, cheap iron-rich foods, vitamin C with meals, no tea right after meals, weekly iron tablets for schoolgirls and daily tablets in pregnancy.
  - **Digital centre:** what a Union Digital Centre offers (birth registration, NID, land records, allowance forms, passport, bills, training), what to bring, and a map search.
  - **Ask an expert:** Maya's anonymous expert answers, adolescent health corners, health and legal helplines.
- **Mother and baby, "tips for now":** once a due date or birth date is entered, picture cards for that stage (first, second, third trimester; newborn; 1–6 and 6–12 months), based on WHO guidance, read aloud like a weekly message service.
- **Period Shikkha (পিরিয়ড শিক্ষা):** seven short, Bangla-first lessons about periods for girls, under Health & Wellbeing: what a period is, body changes, pads or cloth (change every 6 hours, wash with soap, dry in the sun), staying clean, pain and self-care, what people say and what is true, and when and where to get help (adolescent-friendly health corners, 16263, 109). One idea per card with a picture, big text and a Listen button; works offline. A true/false check can be taken before and after and is never saved. Respectful of families: myths are framed as "what people say" and corrected, not mocked. Includes tips for girls with disabilities and their carers. **No name, period dates or personal experiences are ever asked.** Every lesson is marked *draft* until a qualified health professional reviews it.
- **Period Shikkha group sessions (pilot):** for trained female teachers and health volunteers. Girls answer the same 7 questions before and after on a shared phone, numbered not named. The phone counts girls taking part, girls completing all lessons, average score before and after, misconceptions corrected (wrong before, right after) and schools or communities reached, with a box for sessions verified by a signed attendance sheet. Results can be copied as a summary and CSV.
- **Cyclones and floods:** 1090 early warnings and 999, what storm signals 1–11 mean, before / during / after checklists (documents in waterproof bags, go-bag, leave early, safety in shelters, relief lists, replacing lost documents with links to the document guides).
- **Six areas of support:** Education & Career, Health & Wellbeing, Rights & Legal Support, Personal & Digital Safety, Financial Independence, Everyday Life & Community. They appear once on Home, as the stops on the illustrated path.
- **ছবি তুলে পড়ুন · Read with camera (Work abroad):** a woman abroad photographs writing she cannot read (a sign, a medicine box, a form, a contract), draws a box round the part she wants, and NariPath tells her what it says in Bangla.
  - **Online (Google-Translate style):** when the translation service in [`server/translate`](server/translate/README.md) is set up and she allows it, the boxed part goes to a free Cloudflare Worker: a vision model reads the writing and puts it into English, and IndicTrans2 turns it into Bangla. She sees the full Bangla translation, can hear it, and can ask for any single word online. Workers AI keeps nothing and does not train on it; it is used automatically whenever the phone has internet, and the phone reads offline when it has none. The live service is `https://naripath.syadanusratnahar.workers.dev` (Cloudflare builds it from `wrangler.toml` at the repository root on every push); without internet the screen works offline.
  - **Offline:** text reading on the phone with [Tesseract.js](https://github.com/naptha/tesseract.js) 6.0.1 (Apache-2.0) for Arabic, Japanese, Chinese, English and French (`ocr/`, about 4 MB engine + 0.7 to 3 MB per language). The photo is cleaned up first (sign found and cropped, light or dark text, shadows evened out with a local threshold, border lines removed) and read several ways. Chinese and Japanese written top to bottom are read with Tesseract's vertical packs (`jpn_vert`, `chi_sim_vert`, about 2 MB each) when the box is tall. On 15 realistic test photos (tilted, shadowed, blurred, sign in a cluttered scene) it found the key meaning in 13 of 15 from the whole photo and 15 of 15 with a box; on 30 cleaner photos, in all 30. Brush calligraphy and handwriting need the online service; after an offline reading a button offers to try online. The readings are matched against an **important-signs dictionary of 89 meanings** in all five languages, and contracts, money, medicine and official papers get a "check this with a person first" card with Probash Bondhu's number for calling from abroad. Chrome's on-device translator is used for the full text where the phone has it.
  - **Tap a word:** every word of the text can be tapped for its meaning, from word lists in `dict/` (Arabic 11,000, Japanese 42,000, Chinese 72,000, French 57,000 and English 4,400 words; about 39,000 with a Bangla meaning, the rest in English). They come from the English Wiktionary (CC BY-SA, via [wiktionary_bli](https://github.com/mikeizbicki/wiktionary_bli)); the Bangla comes from about 1,700 common English meanings written for NariPath (`scripts/dict/`), so it is shown as a likely meaning. Chinese and Japanese text is split into words with the list itself. Rebuild with `python3 scripts/dict/build_dict.py <wiktionary_bli/final>`.
- **A standard, consistent look:** one card style (a row or a tile), one icon style (a line drawing on a soft square), even 8/16/24 px spacing and one Bangla font (Hind Siliguri). The top bar holds the logo, Listen, Exit and language; on inner pages a second row shows a Back arrow and the page title. The tab bar is a plain full-width bar on phones and a side menu on computers.
- **One place for each thing:** every screen is reached from one obvious place (no tile repeats a tab), and the Back arrow returns to the screen you came from.
- **What should I do next?** Start from your situation (study, work, health, rights, online problems, money) and get a step-by-step action plan linked to services and guides. Save it and tick off steps.
- **Support near you:** choose any of the 64 districts to see local services with address, contact, eligibility, cost, source, checked date and status, then nationwide services. Shows which districts have local information and which have not yet been researched.
- **Learn and understand:** five short guides (online safety, money and fraud, preparing for work, basic rights, reliable health information), each with sources.
- **Resource Passport:** every listing shows who it is for, cost, documents, contact, original sources, last-checked date and verification status.
- **My Path dashboard:** saved listings, plans and Action Paths with progress, and "continue where you left off". Optional, private (stored only in the browser) and clearable in one tap.
- **Relevance checker:** four tap-only questions show *potentially relevant* services, which answers matched and what still needs confirming. It never decides eligibility; answers are never saved.
- **Discreet mode:** hide saved items in My Path.
- **Get your documents:** step-by-step guides for birth registration, NID (new, correction, lost card), trade licence, and bank or mobile-money accounts, with fees, offices and official links.
- **Share with someone:** send a listing or guide by WhatsApp, SMS or copy, with its source date and link. Nothing about the user is included.
- **Reminders:** set a date on any plan or Action Path and add it to Google Calendar or a calendar file, so the phone does the reminding.
- **Settings (the last tab):** light, dark or "same as phone" theme; Bangla or English; text size, high contrast, simple mode (main actions only, bigger buttons) and reduced motion; voice choice and speed; replay the app guide; install; what is stored and "Clear my data"; and **About NariPath** (moved here from the main tabs).
- **First-time guide:** new users get a 10-step spotlight tour of the home page (language, search, tools, Period Shikkha, situation cards, Listen, tabs, Settings, privacy). It can be skipped, read aloud, used with a keyboard or screen reader (Esc closes it), and replayed from Settings.
- **Period calendar (optional):** mark the days of your period on a month calendar (week starts on Saturday). NariPath estimates the next period from your own average (28 days until two periods are marked) and says what to do if it is late, early, unusually long or stopped for 3 months: common causes, when a pregnancy test is useful, and when to see a health worker, with sources. Dates stay on the phone, can be locked with a 4-digit PIN (only a salted SHA-256 hash is stored) and deleted in one tap. Not a way to prevent pregnancy; guidance is marked draft until medically reviewed.
- **Works on PC too:** at 960px and wider the tabs become a sidebar, the home banner sits beside its landscape, and lists, tools and tiles spread into columns; reading pages keep a comfortable line length.
- **Dark mode ("monsoon night"):** every screen has a dark version; the home landscape turns into a moonlit night with stars and a lit hut.
- **Screen readers (TalkBack, VoiceOver):** every screen passes an automated axe-core check (WCAG 2 AA, including colour contrast) in Bangla and English. When the page changes, focus moves to its heading and the tab title updates, so the new page is announced; after a tap, focus returns to the same control. A skip link jumps to the main content, buttons have spoken names, pictures are hidden from the screen reader, and the map has a district list for people who cannot see it. Period Shikkha lessons and quiz questions are read out as each new card appears. Not yet tested with blind users on real phones.
- **Works offline:** installable from the browser. After one online visit, every page (guides, allowances, safe migration, saved plans and applications, helpline numbers) opens without internet, including after an update. Calling still needs a phone signal.
- **Report a problem:** wrong phone number, broken link, closed service, changed eligibility, wrong cost. Reports stay on the device in this prototype and can be copied to send to the team.
- **Phone's Bangla voice first:** if the phone has a Bangla text-to-speech voice (for example Google's Bengali (Bangladesh) voice from the free *Speech Services by Google* app), Listen uses it, because it sounds most natural. Settings shows which voice was found, lets the user pick between several, test it, and explains step by step how to add Google's Bangla voice. If the phone has none, or it fails part-way, NariPath's recorded voice takes over automatically. The choice can be fixed to "Phone's voice" or "NariPath voice" in Settings.
- **NariPath's own Bangla voice:** every Bangla sentence the app reads aloud (2,500+ across all pages, lessons, the quiz, the guide and the "Just say it" situations) is pre-recorded with an open-source female Bangla voice, so **Listen still works on phones with no Bangla voice installed**. Recordings are bundled per area of the app (a phone downloads only what it plays), cached for offline use, and can all be saved from Settings. Anything not recorded, such as text that changes with the date, falls back to the phone's voice. English uses the phone's voice. **Tap-to-call** and **copy number** buttons.
- **Information Gap Finder:** an admin view that separates information *not yet researched* from information *checked and not publicly available*, with coverage across all 64 districts.

## Data

<!-- stats:start (generated by scripts/build-data.mjs; do not edit by hand) -->
- **352** public-source records, checked between 13 November 2026 and 18 November 2026
- **64 of 64** districts have local listings: 320 district government offices, plus extra local services in Dhaka, Rajshahi, Chattogram, Sylhet, Khulna, Barishal, Rangpur, Faridpur, Cox's Bazar
- **5** government allowances (FY2026-27), last checked 18 November 2026
<!-- stats:end -->

Records are Type A (public source). Office websites follow the Bangladesh National Portal pattern (for example `dwa.kushtia.gov.bd`, `dss.bogra.gov.bd`); some still use older spellings such as bogra, comilla, jessore and barisal. Listings include the 109 and 999 helplines, Police Cyber Support for Women, Shastho Batayon 16263, the government legal aid helpline 16699, District Legal Aid Offices, BLAST, One-Stop Crisis Centres, SME Foundation's WE-HELP, Bangladesh Bank women-entrepreneur refinancing, UGC merit scholarships, SICIP skills training, the Probash Bondhu call centre, BMET and Probashi Kallyan Bank. Every record and allowance lists its sources in the app.

Allowance amounts, rules and dates come from news reports of government decisions, not from NariPath. Each allowance card shows its last-checked date and names the office that has the final word.

Every listing describes a real service. None is fictional, and no provider has confirmed its listing yet.

| Status | Meaning |
| --- | --- |
| Public-source information | Found in a public source |
| Awaiting provider confirmation | Direct confirmation requested, pending |
| Provider-confirmed | The provider confirmed it, with reviewer and date |
| Needs review | May be out of date (set automatically when the review date passes) |
| Demo record | Synthetic test data (none in this version) |

A source URL alone never makes a listing provider-confirmed.

Information can change. Always confirm with the provider before acting.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The whole app: one self-contained page, no build step |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and install-to-home-screen |
| `db/schema.sql` | Supabase/PostgreSQL schema for the next version |
| `db/resources.json` | All records, ready to import |
| `db/allowances.json` | Government allowances for women, FY2026-27, with sources |
| District map | Outlines from [geoBoundaries](https://www.geoboundaries.org) (CC BY 4.0; Bangladesh Bureau of Statistics / OCHA) via the MIT-licensed `bangladesh-geojson` package, dissolved to districts (upazilas with missing or duplicate names re-assigned by location) and simplified |
| `fonts/` | Tiro Bangla and Hind Siliguri, self-hosted (SIL Open Font License) |
| `audio/bn/` | NariPath's Bangla voice: recorded sentences bundled per app area (`*.ogg`, Ogg Opus clips back to back) and `index.json`, which maps a hash of each sentence to its bundle, offset and length |
| `scripts/voice/` | How the voice is made: `extract.py` collects every sentence the reader speaks, `normalize.py` writes numbers, helplines, dates and symbols as Bangla words and applies the pronunciation fixes (`respell.py`, `lexicon.json`), `synth.py` records them, `roundtrip_eval.py` and `build_lexicon.py` test pronunciation with an offline Bangla speech recogniser, `pack.py` bundles them. See *Voice* below |
| `scripts/watch-sources.mjs`, `.github/workflows/source-check.yml` | Weekly source check: finds changed or broken source pages and posts a checklist issue (see *Keeping information up to date*) |
| `scripts/test-tutor.js` | Checks the tutor's maths: every topic generated 6,000 times, answers checked against a separate calculation |
| `scripts/test-camread.js` | Checks the camera-reading dictionary: sign texts in five languages give the right meaning, ordinary sentences give none |
| `scripts/test-bolo.js` | Tests the "Just say it" matcher on 166 sentences in Bangla, English and Banglish, including danger, self-harm and district detection. Run `node scripts/test-bolo.js` after changing its keywords |
| `scripts/build-data.mjs` | Regenerates the JSON files and the numbers above from `index.html`. Run `node scripts/build-data.mjs` after editing data |

## Keeping information up to date

Nothing in the app updates itself: a person checks every change before it reaches users, because a wrong helpline number can cost someone help in an emergency. Two things make that work small:

- **Review dates.** Every listing has a review date; once it passes, the app shows the listing as *Needs review*.
- **Weekly source check** (`.github/workflows/source-check.yml`, `scripts/watch-sources.mjs`). Every Monday morning (Dhaka time) a GitHub Action opens all ~310 source links, compares each page with last week's copy and posts one checklist to an issue labelled `source-check`. Most important first: a listing's phone number vanished from its source, money amounts changed, a link has failed two weeks in a row, then pages that changed, listings past their review date and allowances not checked for 90 days. PDFs are compared as files. Last week's copies are kept on the `watch-state` branch. Run it any time from **Actions → Weekly source check → Run workflow**.
- **Optional AI summary.** Add a repository secret `ANTHROPIC_API_KEY` (Settings → Secrets and variables → Actions) and each important change gets a two-sentence plain-language summary written from the changed lines, at most 15 per week. The model only summarises; it never edits the data.

To apply a change: edit the record in `index.html`, set its checked and review dates, run `node scripts/build-data.mjs`, and tick the item in the issue.

## Switching on community reports

1. In Google Forms, create a form with three questions: **Listing** (short answer), **Problem** (short answer) and **Details** (paragraph). Turn off "Collect email addresses".
2. Open ⋮ → **Get pre-filled link**, type `x` in each answer and press **Get link**. The link looks like `https://docs.google.com/forms/d/e/FORM_ID/viewform?usp=pp_url&entry.111=x&entry.222=x&entry.333=x`.
3. In `index.html`, find `const REPORT_FORM=` and fill in the form address (up to `/viewform`) and the three entry numbers in the same order: `{url:"https://docs.google.com/forms/d/e/FORM_ID/viewform",listing:"111",problem:"222",details:"333"}`.
4. Answers arrive in the form's **Responses** tab (or a linked Google Sheet). Check each against the official source before editing a listing.

## Run it

Open `index.html` in any browser, or visit the live demo. To host your own copy, enable GitHub Pages (Settings → Pages → Branch: `main`, folder: `/ (root)`).

## Voice

The voice is the open-source Coqui TTS model `bn/custom/vits-female` by [@mobassir94](https://github.com/mobassir94/comprehensive-bangla-tts) (Apache 2.0), run offline with [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx). It is a synthetic voice, not a person.

### Pronunciation work (November 2026)

The model reads Bangla letters directly (no phoneme step), so it has to guess pronunciation from spelling. Testing showed one dominant fault: **অন্তঃস্থ য় was pronounced like জ** (জায়গায় heard as "জাজ গাছে", জাতীয় as "জাতিজ", দিয়ে as "দিঝে"). In Bangla, য় is a semivowel: a soft glide or vowel ("ইঅ" / "এ"), never /dʒ/. The model's authors report the same weakness and fix it by respelling with vowels (বায়ান → বাইআন). Other trouble spots in Bangla text-to-speech are the inherent vowel (schwa) and conjuncts such as ক্ষ, জ্ঞ and য-ফলা.

What NariPath does now, before recording (`scripts/voice/normalize.py`):

1. Numbers, dates, percentages and helplines are written as Bangla words; helplines are read digit by digit with short pauses (এক, শূন্য, নয়).
2. **Tested respellings** (`lexicon.json`, now 123 words): every one of the app's 2,187 words was recorded alone and played to an offline Bangla speech recogniser. Where it did not hear the intended word, candidate respellings were tried and the clearest kept, e.g. জাতীয় → জাতীও, প্রয়োজন → প্রইওজন, ফেব্রুয়ারি → ফেব্রুআরি, তথ্য → তথ্থো, জন্য → জন্নো, প্রশিক্ষণ → প্রশিক্খণ, and for a few words the Dhaka "r" for ড় (বাড়িতে → বারিতে).
3. **য় rules** for every other word: য় + vowel sign becomes that vowel (দিয়ে → দিএ, হওয়া → হওআ), word-final -ীয় becomes -ীও, and other final য় becomes ই (হয় → হই, সময় → সমই).

Measured with the recogniser as listener (`roundtrip_eval.py`): in the controlled comparison on 120 app sentences, character errors fell from **12.3% to 8.0%** and word errors from 34.3% to 27.5%. On the final published recordings, character errors fell from **12.4% to 9.4%** on that set and from 10.8% to 9.3% on a second random set of 150 (each recording varies a little). About 600 of the 1,516 recorded sentences contain য়. A Bangladeshi multi-speaker voice (Mimic 3 `bn/multi_low`, trained on Google's Bangladesh crowd-sourced recordings) was also tested and did not do better (13.9% at best, versus 12.4% for the current voice before fixes). Blanket conjunct rules made results slightly worse, so conjunct fixes are used only where the test confirmed them. The recogniser is an imperfect listener, so **native speakers should still check pronunciation during the pilot**; corrections go into `lexicon.json`.

### Updating recordings after changing text

```
pip install sherpa-onnx soundfile scipy        # and ffmpeg
# voice: vits-coqui-bn-custom_female; recogniser: sherpa-onnx-streaming-zipformer-bn-vosk-2026-02-09
# (both from the sherpa-onnx GitHub releases), unpacked next to the scripts or set NV_MODEL / NV_ASR
python3 scripts/voice/extract.py               # every sentence the reader speaks → chunks.json
python3 scripts/voice/build_lexicon.py chunks.json scripts/voice/lexicon.json   # optional: test new words
python3 scripts/voice/synth.py                 # records only sentences whose spoken form changed
python3 scripts/voice/pack.py chunks.json audio/bn
python3 scripts/voice/roundtrip_eval.py chunks.json 120                          # check
```

Limits: the model can't say English words, so they are skipped in Bangla sentences and mostly-English lines are not recorded (the phone's voice reads those, if it has one).

## Design

**NariPath 3 (December 2026).** A calm, trustworthy look in deep purple (#49366F), soft purple (#7656A6), lavender (#EEE8F6) and off-white (#FAF9FC), with dark text (#292433) and a green (#54866B) for success and safety. Solid colours (no gradients), one card style, line icons on lavender squares, Hind Siliguri for Bangla and English, an 8/16/24 spacing scale. Light theme by default; dark mode or "same as phone" in Settings.

- **Header:** logo, search (opens Explore with the search box focused), Listen, the red Quick Exit button and the বাংলা / EN switch.
- **Homepage, in this order:** a hero ("আপনার পথ। আপনার সহায়তা। আপনার সম্ভাবনা।" / "Your path. Your support. Your possibilities.") with the বলুন search box ("আজ আপনি কী খুঁজছেন?") and a compact strip of the illustrated journey; *continue where you left off*; **six support areas** (Study & Work, Health, Rights & Legal Support, Safety, Money & Benefits, Community), each a card with an icon, a one-line description and "Open"; **Essential support**, the four public helplines (999, 109, PCSW, 16699) with Call and Copy, plus a link to *Need a real person?*; **Your tools**, four shortcuts (My Path, Everyday help, Read with camera, Help map) and a link to **All tools**; and a footer (about, areas, emergency numbers, privacy and accessibility, and the note that NariPath is general information, not medical or legal advice).
- **Area pages** (`#area-1`, `#health`, `#area-3` to `#area-6`): the same layout for each, with a title and intro, the area's guides and tools, "Not sure where to start?" questions (the old situation navigator), the first services with a link to all of them, and *Need a real person?*. The Health hub keeps its own page.
- **All tools** (`#tools`): every NariPath tool in one list, grouped as Find help, Plan and track, Learn, and Money and documents.
- Nothing was removed: everything that used to sit on the home screen (service tiles, everyday strip, period banner, situations, featured listings) is one tap away from an area page or All tools. Every route still opens, and links, saved data, language, Quick Exit and offline use work as before.

**Refinement pass (3.1, December 2026), for phones:**

- **Type scale:** page title 26 px, section heading 20, item title 17, body 16, supporting text 15, tags 14. Nothing is smaller (it used to go down to 12 px). Body text has taller lines (1.6–1.65) for Bangla, and sections are 36 px apart.
- **Four tabs:** Home, Search, My Path, More. **More** (`#more`) holds Learn (textbooks, tutor, languages, hard words, guides), every tool grouped by purpose, Settings, About and the known-gaps page, with 999 and 109 call buttons at the top. `#tools` opens the same page.
- **Header:** one row on phones. It holds the logo, Listen, Quick Exit and a single language button that shows the *other* language (EN or বাংলা). On inner pages, back + page title take the logo's place, so there is one bar instead of two. Search moves to the Search tab on phones and stays in the header on wider screens.
- **Prototype notice:** one line that opens to the full text, and stays open while you move between pages once opened.
- **Fewer boxes inside boxes:** tool lists, the essential-support numbers and the hard-words list are now single grouped lists with dividers. The hero search box sits directly on the lavender, the example sentences are one swipeable row, and tool page headers use the same calm tinted style as other pages.
- **Clearer actions:** a 999 bar right under the home hero, with "All numbers" jumping to Essential support. Each service with a phone number has a large green Call button near the top. Call, copy, chip and tab buttons are at least 44 px tall.
- **Service details** show each label above its value on phones, so Bangla has the full width.
- With "reduce motion" on, pictures appear at once (before, they were blank for about a second).

The illustrated journey keeps its motion when she taps it on larger screens; all motion stops with the phone's "reduce motion" setting or NariPath's own Animations setting.

## Privacy

- **Nothing is sent to NariPath.** There is no NariPath server, account or login. Saved items, plans, reminders, display settings, problem reports, safe-migration and disaster checklist ticks and tracked applications are kept in the browser's local storage on the user's device, and "Clear my data" removes them.
- **Community reports go to Google only if she sends them.** Choosing a problem saves it on the phone; the Google Form opens only when she taps *Send to the NariPath team*, and the page says Google will receive what she sends.
- **Quick exit is not a privacy guarantee.** It leaves the app fast but cannot erase browser history; the app says so.
- **"Just say it" keeps nothing.** What she types is matched on the phone and forgotten when she leaves the page. If she taps the microphone, the phone's browser (for example Chrome, using Google's speech service) turns her speech into text; NariPath never receives the audio. Typing works offline.
- **Period Shikkha asks nothing personal.** Only which lessons were finished is saved. Quiz answers are not saved. Group sessions store the school or community name, the date and numbered, anonymous answers on the facilitator's phone.
- **Period calendar dates are optional and stay on the phone.** They can be locked with a PIN (stored only as a salted hash) and deleted in one tap; "Clear my data" also removes them.
- **Mother and baby dates are never stored.** They are kept in memory only while that screen is open.
- **Application titles are typed by the user** and saved exactly as written on the device, so the app asks people not to enter names or ID, account or phone numbers. NariPath does not ask for or store ID photos, health records or money.
- **Third-party requests:** the app, fonts and icons all load from the same address (GitHub Pages, which like any host sees the visitor's IP address). There are no analytics, advertising or tracking scripts and no Google Fonts requests. The user leaves NariPath only by tapping a link: a phone call, a WhatsApp or SMS share, Google Calendar, Google Maps directions or search, or a source website. The district map is drawn from data inside the app, so viewing it sends nothing anywhere and NariPath never reads the user's location. NariPath's Bangla voice is downloaded from the same address and plays on the phone. When the phone's own voice is used instead, some phones send the text being read to an online voice service.
- NariPath is not an emergency service. Personal safety alerts (check-in timer, trusted-contact alerts) are described on the About page (Settings → About) only as possible future work; they would need a native Android app, an SMS provider, weekly delivery tests and safeguarding review before being built.

## Roadmap

Period Shikkha pilot plan:

1. A qualified doctor or nurse and two female teachers review every lesson; the draft label comes off only after review. Record a female health worker reading each lesson in Bangla to replace the phone's synthetic voice.
2. Pilot in 2–3 schools or communities in one upazila, with school permission and parents informed. Sessions are voluntary and girls may skip any question.
3. Report only verified numbers: girls completing modules, before/after knowledge scores, misconceptions corrected, and schools or communities reached with signed attendance sheets.
4. Evidence base: BAHWS 2019-20 found only 30% of unmarried girls knew about periods before their first one, and 73% want to learn about puberty.

General roadmap:

0. "Just say it": test the 24 situations and their keywords with women in two districts, adding the words they actually use; have a lawyer and a health worker review each situation's steps.
1. Test with women from different backgrounds and districts.
2. Connect the Supabase database and shared problem reports.
3. Expand district coverage and confirm direct contacts with providers (Type C).
4. Only after safeguarding review: a native Android app for safety alerts, with weekly delivery tests.
