# production-planning Specification

## Purpose

Cover everything after the prompts: which tool to use and what it costs, how to edit, and what to post.

## Requirements

### Requirement: Tool and cost
The system SHALL recommend a tool and estimate cost per tool (minimum and with retries) from the current settings, with plan notes and the date prices were checked.

#### Scenario: More variations
- **WHEN** variations per transition change from 1 to 2
- **THEN** every cost estimate doubles

### Requirement: Edit plan and publishing
The system SHALL show a timeline, clip table with timecodes and optional captions, export settings, editing steps, a music prompt and post hook/caption/hashtags.

#### Scenario: Captions
- **WHEN** captions are enabled and a birth year is set
- **THEN** each clip row shows its age and year

### Requirement: Full project copy
The system SHALL copy all prompts of the project in order with one button.

#### Scenario: Copy project
- **WHEN** the user presses "copy full project"
- **THEN** the clipboard receives keyframes, transitions, bookends, negative, music and post text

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
