# photo-check Specification

## Purpose

Let users upload their photos and learn, before generating, whether they fit the aging-video concept, whether the result is likely to be good, and what to change.

## Requirements

### Requirement: Upload and assign
The system SHALL accept multiple image files by picker or drag-and-drop, show a thumbnail per photo, and let the user assign each photo to an age or mark it as the reference, without storing photos.

#### Scenario: Assign age
- **WHEN** the user uploads a photo and picks age 6
- **THEN** the set check counts age 6 as covered

### Requirement: Local technical check
Each photo SHALL get a 0–100 score from resolution, sharpness, exposure, contrast and aspect-ratio fit, each with points and a fix; analysis SHALL run in the browser.

#### Scenario: Blurry dark photo
- **WHEN** a photo has very low sharpness and mean brightness below 0.28
- **THEN** its checks fail for sharpness and exposure with fixes, and its score is below 70

### Requirement: Set check and verdict
The system SHALL check consistency across photos and age coverage, and SHALL give an overall verdict (good / workable with changes / not yet) with the top changes.

#### Scenario: Mixed color and black-and-white
- **WHEN** the set contains both color and black-and-white photos
- **THEN** the verdict recommends the black-and-white-to-color grade or colorizing in restore

#### Scenario: Missing ages
- **WHEN** selected ages have no assigned photo
- **THEN** the verdict lists them

### Requirement: Claude concept review
Where the page can ask Claude with images, the system SHALL offer a review that returns per photo: number of people, face visibility and angle, occlusions, apparent age vs assigned age, suitability and fixes, plus an overall verdict; it SHALL send photos only after the user clicks.

#### Scenario: Unavailable
- **WHEN** the page cannot ask Claude
- **THEN** the review button is replaced by a note and the local check still works

### Requirement: Apply to project
The system SHALL let the user apply results: set a photo as the reference with its age, switch to album mode when several ages have photos, and add photo ages to the plan.

#### Scenario: Use as reference
- **WHEN** the user marks a photo as the reference and applies it
- **THEN** the reference photo option is on, face fidelity is maximum, and the reference-age field is focused
