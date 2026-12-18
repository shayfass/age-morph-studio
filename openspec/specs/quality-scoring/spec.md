# quality-scoring Specification

## Purpose

Show how professional the setup and each prompt are, what affects that, and how to improve it.

## Requirements

### Requirement: Readiness score
The system SHALL show a live project score with passed checks and actionable warnings.

#### Scenario: Large gap
- **WHEN** two adjacent ages differ by more than 20 years
- **THEN** a warning suggests filling gaps

### Requirement: Per-prompt level
The system SHALL show for each keyframe, transition and single-shot prompt a level (basic, good, professional, excellent) and 0–100 score, with failed factors sorted by points and the fix for each.

#### Scenario: Missing identity marks
- **WHEN** no identity marks are set
- **THEN** the prompt's level lists "fill identity marks" with the points it would add

### Requirement: Smoothness factors
The per-prompt level for transitions SHALL include seam safety and whether the planned length needs trimming, with a fix for each.

#### Scenario: Trim needed
- **WHEN** the planned length is shorter than the generated length by more than 3 seconds
- **THEN** the level suggests a planned length closer to a supported clip length
