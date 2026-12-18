# Proposal

## Why

The baseline covers one person, even pacing and a single device. Professional aging videos often feature a couple growing old together, use uneven pacing for emotional effect, are produced over several sessions, and are worked on from a phone. These gaps remain from earlier iterations.

## What Changes

- Couple mode: two people aging together side by side, each with their own reference photo.
- Pacing curve: even, slow start, or build-up toward the ending, applied to every duration, plan and cost.
- Production tracker: tick off each keyframe and clip as it is generated, with progress saved locally.
- Project export/import as text, to move a setup between devices or share it.
- Installable, offline-capable site on GitHub Pages with share-preview metadata.

## Capabilities

### New Capabilities
- `project-sharing`: exporting and importing the full project settings as text.
- `site-hosting`: how the tool is delivered on GitHub Pages (installable app, offline, link previews).

### Modified Capabilities
- `prompt-builder`: adds subject mode (single or couple) and pacing curve.
- `production-planning`: adds the production tracker and pacing-aware plan and cost.

## Impact

`index.html`, new `manifest.webmanifest`, `sw.js`, `icon.svg`. No backend. The claude.ai artifact keeps working as a single file (service worker only registers on github.io).
