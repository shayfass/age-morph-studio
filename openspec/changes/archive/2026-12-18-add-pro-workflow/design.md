# Design

## Context

All logic lives in `index.html` around one state object `S`. Durations were a single `S.sec` used in many places.

## Goals / Non-Goals

**Goals:** add the features without breaking saved state or the sandboxed artifact.
**Non-Goals:** more than two subjects; cloud sync; real file download (blocked in the artifact frame, so export uses copy/paste).

## Decisions

- Pacing: `secAt(i)` returns each transition's seconds from `S.sec` and `S.pace`; `transSum()` replaces every `(ages-1)*S.sec`.
- Couple mode: `who()` returns a two-person description; an `adapt()` pass rewrites single-person framing words in the final prompt text; face lock maps photo 1 to the left person and photo 2 to the right.
- Tracker: `S.done` holds ids like `k-25` and `t-14-18`; ids that no longer exist are ignored.
- Export: JSON of `S` without UI-only keys, copied to clipboard; import parses pasted text in a textarea, merges known keys only, and reports errors in the page.
- PWA: manifest + cache-first service worker registered only when `location.hostname` ends with `github.io`.

## Risks / Trade-offs

- Text rewriting for couple mode can miss phrasing; covered by tests on every prompt kind.
- Service worker caching can serve a stale page; versioned cache name and network-first for index.html.
