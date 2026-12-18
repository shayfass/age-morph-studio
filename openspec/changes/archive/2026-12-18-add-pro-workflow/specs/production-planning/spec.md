# Spec Delta

## ADDED Requirements

### Requirement: Production tracker
The system SHALL list every keyframe and clip of the project with a checkbox, show overall progress, and keep ticks across reloads.

#### Scenario: Tick a clip
- **WHEN** the user ticks the 14→18 clip and reloads the page
- **THEN** the clip is still ticked and progress includes it

### Requirement: Pacing-aware plan and cost
The edit plan timeline, totals and cost estimates SHALL use per-transition seconds from the pacing curve.

#### Scenario: Slow start
- **WHEN** pacing is slow start
- **THEN** the first clip in the timeline is longer than the others
