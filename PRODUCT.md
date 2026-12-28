# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

An installable web app (PWA), used mainly on a phone in portrait. Not a native app.

## Users

All learners of German, A1 to C1. The user is not one single group: the app has to serve a beginner and an advanced learner with the same screens.

What they share: they already know, or can find out, what they get wrong, and they want to get it right. They are on a phone, often for a few minutes.

Tension to keep in view: the breadth is a decision, but the owner himself sees DOCH! as strongest for language "nerds" and hard to grasp for others. New work is judged by whether a newcomer understands it, not only a fan.

## Product Purpose

**Main job: practise weak points.** The learner finds what they get wrong, sees why, and repeats it until it is secure.

Looking things up, following a route and browsing for wonder all support that job. They stay in the app but do not compete with it for first place.

Success means:
- A learner reaches a useful exercise for their own weak point without knowing the grammar term for it.
- After a wrong answer they understand the reason, not only the solution.
- They can see that a topic has moved from weak to secure.
- They come back because German became interesting, not because of streaks or pressure.

## Positioning

Confirmed by the owner as what must never be lost:
1. **Grammar you can see.** Cases, tenses and articles are shown as patterns (squares, sliders, colour for the case) instead of explained in long text.
2. **A serious reference that is still fun.** Not a Duolingo, not a textbook.
3. **Studieren & Staunen.** Rules and wonder (history, quotations, idioms, origins of grammar words) live in one app.
4. **Free and private, and it practises offline.** No login, no advertising, no tracking.

## Operating Context

- Live at https://steux68.github.io/doch/, hosted on GitHub Pages.
- Must be usable in all German-speaking countries. No links to one country's ministries.
- Sister products: PASSAGE, the dasein-design app and the dasein-design website. Shared rules are in `RAHMEN_DESIGN_GEMEINSAM.md`. A rule change goes into all copies.
- Built from numbered parts in `src/app/` with `src/bauen.py`. `index.html` is never edited by hand.
- Way of working: mock-up on the real app first, then build and test. Push only after the owner says yes. Obvious content mistakes may be corrected directly.
- A German teacher will check all German texts before the app is given to people.

## Capabilities and Constraints

Existing sections (version 2026-12-28-suche-1):
- **Studieren:** Grammatik, Tests, Wörter (Grammatikwörter, Redewendungen), Geschichte, Hilfsmittel. **Staunen:** Zitate and the playful side.
- Grundgerüst of exactly four: Zeiten, Fälle, Bausteine, Artikel.
- Seven topic groups: Satz, Nomen & Fälle, Adjektiv, Präpositionen, Verb, Stil · C1, Wortschatz & Spaß.
- Topics open as Lernen, Spiel, Theorie. The word is "Spiel", never "Quiz".
- For weak points today: error log, "Fehler wiederholen", "Weiter geht's" & "Nochmal", "Mein Ziel" (level, topics, start), status per topic.
- Side menu "Übersicht" with search, Inhalt, A–Z and Fragen.

Constraints:
- Exercises are checked only against answers written in advance. The app does not correct free sentences itself. "Text prüfen" sends the text to LanguageTool.
- Learners may place things wrongly and are then told what is wrong. They are not blocked from making the mistake.
- Prefer tapping to typing in exercises.
- Progress is stored only on the device.
- Exams and courses: links to the providers' own sites only. No exam promise and no hosted exam material.
- Simplify by making things quieter, never by removing what carries information.

Undecided:
- **"Mein Weg"** (a route through the app) next to "Mein Ziel". Wanted by the owner, not in the code.
- Whether the start page puts practising weak points first. It follows from the main job, but the title page is to stay as it is for now.
- How a real A1 beginner copes with an interface and explanations in German.

## Brand Commitments

- Name: **DOCH! Deutsche Grammatik**. Author: Steuart JM Harrison, Wien. Non-commercial.
- App text is German, with "&" instead of "und". No "Demo", "Entwurf" or "coming soon" in the interface.
- Voice: serious, precise, curious. Never childish. No naive example sentences.
- The visual system is binding and documented in `RAHMEN_DESIGN_GEMEINSAM.md`. This file does not repeat it.
- The steux logo and the same order of the Impressum in all apps.
- "Was PASSAGE bietet" and "Mein Ziel" banners are fixed in size.

## Evidence on Hand

Counted in the running app on 29.12.2026:
- 2,490 exercise items: A1 184, A2 638, B1 715, B2 528, C1 425.
- 55 topic entries, including tools such as Test, Sehen and Links.
- A history timeline, quotations, idioms and grammar-word origins, with picture credits.

Not available, do not invent: user numbers, testimonials, reviews, learning results, endorsement by ÖSD, Goethe or any school.

## Product Principles

1. **Weak point first.** Any screen should shorten the way from "I get this wrong" to "now I have it".
2. **Show the pattern before the rule.** If a square, a slider or a colour can say it, text comes second.
3. **A mistake is the way in.** Let it happen, explain it, offer it again.
4. **Between the wall of text and the snippet.** Short first, more on request.
5. **Wonder supports practice.** Staunen gives a reason to stay. It does not stand in the way.

## Accessibility & Inclusion

- Colour is never the only cue: always a sign, word, line or position as well. Must work with red-green colour blindness.
- Respect reduced motion. Visible focus. One h1 and one main area per page.
- The accessible name of a button contains its visible text.
- Tap areas of at least 44 × 44 px.
- No formal standard such as WCAG AA has been set as a target.

## Known gaps against this record

- **A1 is thin:** 184 of 2,490 items (7 %), though A1 learners are part of the audience.
- **"Private, offline" has limits:** most pictures load from Wikipedia / Wikimedia, which then sees the IP address and needs a connection. "Text prüfen" also needs a connection. The Datenschutz text already says so. Public wording should not promise more.
