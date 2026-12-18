# Spec Delta

## ADDED Requirements

### Requirement: Custom scenes
The user SHALL be able to create a scene with a name and prompt text, save it, add it to prompts like a built-in scene, and delete it; custom scenes persist across reloads and in exported projects.

#### Scenario: Create and use
- **WHEN** the user saves a scene "Grandma's kitchen" and adds it
- **THEN** every transition prompt includes its text under Special elements
