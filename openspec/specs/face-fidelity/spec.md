# face-fidelity Specification

## Purpose

Keep the person's face recognisable and faithful to the reference photo at every age.

## Requirements

### Requirement: Fidelity levels
The system SHALL offer normal, high and maximum face fidelity when a reference photo is used; maximum is the default and adds a FACE LOCK paragraph forbidding beautifying or altering features.

#### Scenario: Maximum fidelity
- **WHEN** a reference photo is checked and fidelity is maximum
- **THEN** every keyframe and transition prompt contains the FACE LOCK paragraph and the negative prompt lists face-change terms

### Requirement: Reference age
The system SHALL accept the age shown in the reference photo and instruct an exact reproduction for the nearest selected age.

#### Scenario: Matching age
- **WHEN** the reference age is 30 and 30 is selected
- **THEN** the age-30 keyframe says to reproduce the face exactly as in the photo
