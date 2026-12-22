# Proposal

## Why

Most failed aging videos start with unsuitable photos: blurry scans, faces too small or turned away, sunglasses, group shots, mixed lighting. Users find out only after spending credits. They need to upload their photos first and hear whether they fit the concept, whether the result will be good, and what to change.

## What Changes

- New "בדיקת תמונות" tab: upload or drop photos, assign each to an age or mark it as the reference.
- Local technical check per photo (resolution, sharpness, exposure, contrast, black-and-white, aspect-ratio fit) and for the set (consistency, age coverage), with a score and fixes. Runs in the browser; photos are not uploaded.
- Claude review (where the page can ask Claude): per photo concept fit (one person, visible frontal face, face size, occlusions, apparent age vs assigned age) plus an overall verdict and the top changes, in Hebrew.
- One-click apply: use a photo as the reference (sets reference + its age), switch to album mode, add the photos' ages to the plan.

## Capabilities

### New Capabilities
- `photo-check`: uploading photos and judging their fitness for the aging-video concept.

### Modified Capabilities

## Impact

`index.html` (new tab, analysis code), artifact declaration gains `sample` with images. No storage of photos; nothing is sent anywhere without a click on the Claude review button.
