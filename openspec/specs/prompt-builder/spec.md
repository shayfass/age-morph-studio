# prompt-builder Specification

## Purpose

Turn the user's choices about a person, ages, look and format into ready-to-paste English prompts for image and video models.

## Requirements

### Requirement: Age selection
The system SHALL let the user pick ages from fixed chips, add custom ages (1–100) and auto-fill gaps larger than 20 years.

#### Scenario: Fill gaps
- **WHEN** the selected ages are 25 and 80 and the user presses "fill gaps"
- **THEN** intermediate ages are added so no adjacent gap exceeds 20 years

### Requirement: Keyframe and transition prompts
The system SHALL output one keyframe image prompt per age and one transition video prompt per adjacent age pair, each with a copy button, reflecting style, background, camera, transition, lighting, mood, color grade, aspect ratio, duration and era clothing.

#### Scenario: Era clothing
- **WHEN** a birth year is set and era clothing is on
- **THEN** each keyframe names the decade and year the person was that age

### Requirement: Tool-specific output
The system SHALL adapt prompts to the selected tool (Google Flow, Dreamina, Kling, Hailuo, Runway, Sora, generic), including first/last frame lines and an audio line for Flow.

#### Scenario: Flow audio
- **WHEN** the tool is Google Flow
- **THEN** every transition prompt ends with an Audio line

### Requirement: Alternate prompt kinds
The system SHALL provide a single-shot timeline prompt, opening and ending clip prompts, a character-sheet prompt when there is no reference photo, restore prompts when real album photos are used, a negative prompt, up to three variations per transition and a short detail level.

#### Scenario: Album mode
- **WHEN** "real photo per age" is checked
- **THEN** keyframe prompts are replaced by restore-and-normalize prompts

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

### Requirement: Seam-safe clips
Every transition and bookend prompt SHALL instruct a brief still hold at the start and end matching the keyframes, so consecutive clips join without a visible jump.

#### Scenario: Join instruction
- **WHEN** transition prompts are generated for any tool
- **THEN** each contains the seam hold instruction and a single continuous shot

### Requirement: Tool-fitted duration
Each transition prompt SHALL request a clip length the selected tool supports, and the edit plan SHALL state how to retime it to the planned length.

#### Scenario: Kling with 7 seconds
- **WHEN** the tool is Kling and a transition is planned at 7 seconds
- **THEN** the prompt asks for 10 seconds and the edit plan says to speed it up to fit 7 seconds

### Requirement: Start frame for every tool
Every tool SHALL receive a start-frame instruction; tools without a last-frame input SHALL get a chain fallback instruction.

#### Scenario: Sora
- **WHEN** the tool is Sora
- **THEN** each transition names its start keyframe and the chain fallback

### Requirement: Own instructions
The user SHALL be able to add free text that is appended to all image prompts and, separately, to all video prompts.

#### Scenario: Video addition
- **WHEN** the user types "warm smile at the end" as a video addition
- **THEN** every transition and the single-shot prompt end with that text
