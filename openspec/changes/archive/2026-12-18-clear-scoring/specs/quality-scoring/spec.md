# Spec Delta

## ADDED Requirements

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
