# guided-generation Specification

## Purpose

Help users reach a professional setup quickly through presets, saved templates, a criteria generator and a library of special scenes.

## Requirements

### Requirement: Presets and templates
The system SHALL offer built-in presets and let the user save, apply and delete named templates locally, and reset to defaults.

#### Scenario: Save template
- **WHEN** the user saves settings under a name
- **THEN** a chip with that name appears and restores those settings when pressed

### Requirement: Criteria generator
The system SHALL derive all settings from goal, age range, platform, length and budget, and explain each choice.

#### Scenario: Length fit
- **WHEN** the user picks 30 seconds
- **THEN** ages and seconds per transition are chosen so the total is about 30 seconds

### Requirement: Scene library
The system SHALL list special transitions, scenes and style add-ons that can be copied or added to all transition prompts; ending-only scenes go only into the last transition.

#### Scenario: Add scene
- **WHEN** the user adds "walking through a doorway"
- **THEN** every transition prompt contains its text under "Special elements"

### Requirement: Custom scenes
The user SHALL be able to create a scene with a name and prompt text, save it, add it to prompts like a built-in scene, and delete it; custom scenes persist across reloads and in exported projects.

#### Scenario: Create and use
- **WHEN** the user saves a scene "Grandma's kitchen" and adds it
- **THEN** every transition prompt includes its text under Special elements
