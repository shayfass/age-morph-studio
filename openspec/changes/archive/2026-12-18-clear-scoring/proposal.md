# Proposal

## Why

Users could not tell how a prompt's score is calculated or what to change to raise it: tips were short lines with relative weights, and fixing them meant searching the settings.

## What Changes

- Every factor shows its points (earned/max, summing to 100), why it matters for the video, and the fix.
- A "fix" button on each missing factor jumps to and highlights the exact setting (or runs "fill gaps" / opens the right tab).
- The summary shows the points needed for the next level; an explainer describes both scores and the level thresholds.

## Capabilities

### New Capabilities

### Modified Capabilities
- `quality-scoring`: transparent point breakdown and one-click fixes.

## Impact

`index.html` scoring functions and score panel; tests.
