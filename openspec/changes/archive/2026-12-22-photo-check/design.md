# Design

## Context

The page runs on GitHub Pages (no AI) and as a claude.ai artifact (can ask Claude via the `sample` capability, images allowed). Image decoding and pixel access work in both.

## Goals / Non-Goals

**Goals:** fast local verdict with no upload; deeper concept review when available; concrete fixes linked to settings.
**Non-Goals:** storing photos; automatic face landmarking libraries (model files cannot be fetched inside the artifact frame).

## Decisions

- Photos live in memory (`PH` array with blob URLs), never in localStorage or exports.
- `analyzePixels(rgba,w,h)` is pure and exposed for tests: works on a ≤256 px downscale; sharpness = variance of a 3×3 Laplacian; exposure = mean luminance and clipped share; contrast = luminance std; black-and-white = mean saturation < 0.06.
- Thresholds: short side ≥1024 good, 600–1023 acceptable (upscale), <600 poor; sharpness ≥120 good, 50–119 acceptable, <50 blurry; mean luminance 0.28–0.72 with clipping <6%; contrast std ≥0.14; crop loss to target ratio ≤35%.
- Set checks: brightness spread (std of means) ≤0.1; mixed color/B&W suggests the black-and-white-to-color grade or colorizing; ages without photos and photo ages outside the plan.
- Claude review: images downscaled to 768 px JPEG, sent in batches of up to 6 with a JSON schema; `sample.json` result rendered with textContent-safe escaping. Button hidden when `claude.use("sample")` is null or images are not allowed.
- Local score per photo = points per check (sum 100), same row component as prompt scoring.

## Risks / Trade-offs

- Heuristics can misjudge artistic photos; wording says "likely" and the AI review refines it.
- HEIC cannot be decoded by most browsers; the card says to convert to JPG.
