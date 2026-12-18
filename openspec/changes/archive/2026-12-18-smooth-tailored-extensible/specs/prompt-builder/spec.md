# Spec Delta

## ADDED Requirements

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
