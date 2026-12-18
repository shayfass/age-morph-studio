# Spec Delta

## ADDED Requirements

### Requirement: Subject mode
The system SHALL support a single person or a couple aging together side by side; in couple mode every prompt describes both people and the face lock maps reference photo 1 to the left person and photo 2 to the right person.

#### Scenario: Couple keyframe
- **WHEN** subject mode is couple and age 50 is selected
- **THEN** the age-50 keyframe describes two 50-year-old people side by side and refers to two reference photos

### Requirement: Pacing curve
The system SHALL let the user choose even pacing, a slow start, or a build-up toward the ending, and SHALL use the resulting per-transition seconds in transition prompts and the single-shot timeline.

#### Scenario: Build-up
- **WHEN** pacing is build-up with 5 seconds base and 4 transitions
- **THEN** the last transition is longer than the first
