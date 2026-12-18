# Proposal

## Why

The Age Morph Studio (index.html) was built iteratively without specs. This change records what already exists, so future work is planned as deltas against a clear baseline.

## What Changes

- Document the existing single-page tool (Hebrew RTL UI, English prompt output) as five capabilities.
- No behavior change: every task in this change is already implemented.

## Capabilities

### New Capabilities
- `prompt-builder`: settings form and generation of keyframe, transition, single-shot, bookend, character-sheet, restore and negative prompts.
- `face-fidelity`: keeping the generated face faithful to the user's reference photo.
- `guided-generation`: presets, saved templates, criteria-based generator and the special scenes library.
- `quality-scoring`: project readiness score and per-prompt level with improvement tips.
- `production-planning`: tool recommendation and cost estimate, edit plan, music and post text, full-project copy.

### Modified Capabilities

## Impact

`index.html` only (static, no build, no backend). Hosted on GitHub Pages and as a claude.ai artifact.
