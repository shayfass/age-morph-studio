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

### Requirement: Transparent scoring
Each score SHALL list every factor with earned and maximum points summing to 100, the reason it matters, and the points needed for the next level; an explainer SHALL describe both scores and the level thresholds.

#### Scenario: Points add up
- **WHEN** a prompt's level is opened
- **THEN** the maximum points of its factors total 100 and the earned points equal the shown score

### Requirement: One-click fixes
Every missing factor SHALL offer a fix button that takes the user to the relevant setting, highlights it, and applies the fix directly where it is a single action.

#### Scenario: Missing birth year
- **WHEN** the user presses fix on "clothing by era"
- **THEN** the birth-year field is scrolled into view, focused and highlighted

#### Scenario: Large gap
- **WHEN** the user presses fix on the age-gap factor
- **THEN** in-between ages are added
