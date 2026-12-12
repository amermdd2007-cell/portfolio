# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and JavaScript, no framework. Hosted on GitHub Pages from its own repository, amermdd2007-cell/portfolio (branch main, root), deployed with `sh tools/deploy.sh`. Never deployed from or into the Bug Hunter game repository. Nothing is pushed until Amer says "ارفع".

## Users

Two audiences, equally important (confirmed 2026-12-01):
- The IEEE team reviewing Amer for a design position: they want to see design range, taste and finished work.
- Freelance clients who might hire him for app design, brand identity, reels or a Flutter app (his studio brand is Wasla, but this site is under his own name).

The one main action for both is to email Amer.

## Product Purpose

A personal portfolio for Amer AL Dalaq, a student in Jordan who designs apps, brands, social posts and reels, and then builds the apps himself in Flutter. Success: a reviewer or client sees real, finished work within seconds, understands what he did on each project, and emails him.

## Positioning

He designs and ships. Bug Hunter is live on Google Play: designed by him in Figma (a debugger-style design system) and built by him in Flutter. His reels reached real audiences. He designs in Arabic and English with correct right-to-left layouts.

## Operating Context

Visitors arrive from a link in an application, an Instagram bio or a message, often on a phone, sometimes on a laptop (Amer's own laptop is 1536x730). Arabic readers open `?lang=ar`.

## Capabilities and Constraints

- English by default; Arabic through a toggle, right-to-left done properly. The language lives only in the URL (`?lang=ar`), never in localStorage.
- Must work at 390 (phone), 768 (tablet), 1440 and 1536x730 (laptop), in both languages: working phone menu, no horizontal scroll, no text out of its box, light images.
- Motion is welcome and should be strong and his own, but smooth, fast and light; a visible button pauses motion, and reduced-motion is respected.
- Projects: Bug Hunter, Bug Hunter marketing (its own page), Reels for @bughunter_code, Wasla brand and website (the live store at https://amermdd2007-cell.github.io/wasla/), Masar (hackathon app), Travel JO, IEEE SIGHT PU. Bug Hunter 2.0 and the iPad layouts live inside the Bug Hunter page.
- Each project tells the problem, the solution and the result.
- Sections: work, about, services, contact.

## Brand Commitments

- His name is written exactly "Amer AL Dalaq" (Arabic: عامر الدلق). His full legal name never appears anywhere, including certificates.
- Voice: plain, first person, his own words; no generic agency lines such as "crafting digital experiences".
- Honest about tools: he uses AI tools, mostly Claude, to move faster; the ideas and final decisions are his.
- Colours (since 2026-12-12): pale sage paper #EEF0EB, olive-black ink #171A15, deep olive #2C3620 for the one action and the closing footer, and Wasla's lime #C8F560 only on that olive. Avoid cream with near-black and acid green: it reads as a generated page.
- No middle-dot meta strings ('A · B · C'): facts are short sentences.
- Must not look AI-made: no eyebrow labels, no unicode arrows, no italic serif, no cyan glow, no random gradients.
- The IEEE SIGHT PU project page uses that identity: crimson #CC1A42 and navy #002454 (with IEEE blue #06619A and orange #E0782A), Montserrat and IBM Plex Sans Arabic.

## Evidence on Hand

- Raw design files: `Desktop\Amer Design Portfolio\` folders 01 to 10 (Bug Hunter 3.0 Figma screens and design system; Bug Hunter 2.0 redesign and iPad layouts; logos for Bug Hunter and Wasla; Google Play store art in Arabic and English; A4 posters; Instagram posts, carousels, daily posts, stories and profile pictures; 25 Bug Hunter reels and one Wasla reel; launch and LinkedIn posts with VS Code code shots; Masar brand, mascot poses and screens; Travel JO full board, overview sheets and 225 screens).
- IEEE SIGHT PU: `Desktop\IEEE d\IEEE SIGHT PU\` (three linked coming-soon posts, the version with the branch logo centred at the top of the middle post; the logo lockup with the Philadelphia University ribbon; the round profile picture; the font guide).
- The current site's assets and copy in `img/`, `media/` and `tools/build_pages.py` (backup of the whole site: `Desktop\amer-portfolio-backup`).
- Numbers already confirmed and used: one reel ("C++ in a minute") reached 112,700 views, 3,616 saves and 2,557 shares and brought 1,245 new followers, while the page grew from 564 to 1,873 followers in a day and a half; a C++ cheat sheet reel reached 40,100 views and 1,170 saves; the first quiz reels reached 250 to 600 people; Bug Hunter 3.0 has a 25-screen design system; Masar was made by a team of three at the JORDAN.NEXT() hackathon (Amer made its colours, mentor screen and profile); Travel JO was his first big Figma project, designed over eight months, in Arabic, English and French.
- Proof links: Bug Hunter on Google Play (https://play.google.com/store/apps/details?id=com.amer.bughunter), Instagram @bughunter_code and @wasla.j (used as evidence on their project pages, not as contact links).
- Contact: email amer.mdddd.2007@gmail.com. LinkedIn wanted, but the URL is not given yet: leave a slot, never invent it.
- Absent, never to be invented: testimonials, client names, a CV, Nashama images.

## Product Principles

1. The work is the hero: real screens, posts and videos, shown big, before any talk about the designer.
2. Every project answers what was wrong, what he made and what changed.
3. One system across every page and both languages.
4. Fast and light on a phone first; motion never costs readability or speed.
5. Honest: only real numbers, real work and a clear line about his role in team projects.

## Accessibility & Inclusion

Arabic and English with correct RTL; a motion pause control (WCAG 2.2.2) and prefers-reduced-motion; keyboard reachable with visible focus; text contrast to WCAG AA.
