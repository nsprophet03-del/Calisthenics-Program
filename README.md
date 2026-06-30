# FRAMEWORK — Bodyweight Strength Program

A self-contained, no-equipment calisthenics program with a built-in workout tracker, built specifically with knee resilience and a two-leg pistol squat goal in mind. Clean, modern interface — light background, one calm accent color, and simple pictogram icons for each exercise.

## How to use it

1. Keep all five items together in one folder: `index.html`, `styles.css`, `script.js`, `logo.png`, and the `assets/` folder.
2. Double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox, Safari). No install, no internet required after the first load (it tries to load two Google Fonts; it'll fall back to system fonts automatically if you're offline).
3. Bookmark the file, or drag it to your phone/desktop for quick access.

## What's inside

- **Dashboard** — your streak, recent knee-pain averages, and a recommended focus for today.
- **Program** — every exercise, organized by muscle group, each with a Beginner / Intermediate / Advanced version, step-by-step instructions, form cues, common mistakes, and how to know when to progress. Tap any exercise card for the full breakdown.
- **Knee Lab** — a dedicated 4-phase rebuild plan for both knees (your left at ~2 years post-op, right at ~7 years post-op), plus a 6-step Pistol Squat Progression Ladder you check off independently per leg.
- **Tracker** — log workouts with exercises, sets/reps, and a 0–10 pain rating for each knee separately. Export/import a JSON backup any time.
- **Progress** — workouts-per-week chart, a left vs. right knee pain trend line, and your pistol squat ladder completion per leg.

## Data & backups

Your logs are stored locally in the browser (`localStorage`) — nothing is sent anywhere. Because browser storage tied to a local file can occasionally behave inconsistently between updates or browsers, use the **Export JSON** button in the Tracker tab every so often, and **Import JSON** to restore it on another device or after a browser change.

## A note on the Knee Lab

This program is general bodyweight strength programming, not individualized medical or physical therapy advice. Given your ACL reconstruction history on both sides, it's worth running the Knee Lab phases and the pistol squat ladder past your orthopedic surgeon or physical therapist, especially before pushing into Phase 3–4 work. The pain-scale rule in the Knee Lab tab (0–2 fine, 3–4 caution, 5+ stop) is a good general guardrail, but it doesn't replace their judgment on your specific knees.
