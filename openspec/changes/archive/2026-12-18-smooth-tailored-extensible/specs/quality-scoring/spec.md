# Spec Delta

## ADDED Requirements

### Requirement: Smoothness factors
The per-prompt level for transitions SHALL include seam safety and whether the planned length needs trimming, with a fix for each.

#### Scenario: Trim needed
- **WHEN** the planned length is shorter than the generated length by more than 3 seconds
- **THEN** the level suggests a planned length closer to a supported clip length
