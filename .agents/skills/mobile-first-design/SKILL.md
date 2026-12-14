---
name: mobile-first-design
description: Build and review this portfolio mobile-first, with evidence-based accessibility and design quality checks.
---

# Mobile-first design and quality

Apply project-wide to interface changes. Inspired by the design quality floor of [Game9K / hallmark-designai](https://github.com/khanhlx6/hallmark-designai), MIT licensed; this is a local adaptation, not its upstream linter or an endorsement of a numeric aesthetic score.

## Order of work
1. Inspect the existing experience, assets and constraints. Do not invent project facts or replace the client's design identity.
2. Design and implement for narrow phones first (320–390px, short and tall screens), then tablet (768px) and laptop (1024–1440px). Also test landscape and browser zoom at 200%.
3. Prioritize the user's task: project and social links must be discoverable and tappable without perfect scrolling or precise finger placement. Keep content usable while video loads or motion is reduced.
4. Respect iOS safe areas, dynamic browser height and touch input. Use at least 44×44 CSS pixel targets, legible type, no horizontal overflow, visible focus, meaningful labels and semantic native controls. Do not disable pinch zoom. Keep contrast WCAG AA and ensure reduced-motion alternatives.
5. Preserve accessible links, loading behavior, video timeline and user-authored assets. Avoid overlays that intercept taps; keep menus scrollable independently and closable.
6. Run `npm run build` and `npm run design:check` after UI changes. The latter checks only documented source-level signals, not visual quality, browser behavior, accessibility compliance or performance. Report its warnings and the manual checks still required; never represent its score as a verified audit.
7. Visually inspect mobile first, then tablet and laptop in actual browser engines where available. Test both Chrome/Safari on iOS (WebKit) and Android, all links, 320px width, short landscape, keyboard, reduced motion, slow network and 200% zoom. If unable to test, state it explicitly. Fix failures rather than masking them.

## Quality gate
The automated source checklist is scored 0–100: ten checks of 10 points. Below 80 prints a warning; failed checks identify the next improvement. A score ≥80 does not clear the manual gate and is not a visual-quality rating. Flag any unverified criteria instead of guessing or inventing measurements. Summarize known issues and what was tested before delivery.
