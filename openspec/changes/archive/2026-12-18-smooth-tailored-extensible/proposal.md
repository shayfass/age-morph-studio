# Proposal

## Why

An audit of the generated prompts (all six tools, 7 s per transition) found that clips are not set up to join seamlessly, durations ignore what each tool can actually generate, Sora gets no start-frame instruction, and users cannot add their own instructions or scenes without editing every prompt by hand.

## What Changes

- Seam-safe transitions: every clip starts and ends on a brief still hold that matches its keyframe; chain fallback for tools without a last-frame input.
- Tool-fitted durations: each transition is generated at the nearest length the tool supports and trimmed to the planned length in editing.
- Sora: start-frame instruction plus chain fallback.
- Own instructions: free-text additions for all image prompts and all video prompts.
- Own scenes: create, save and delete custom scenes in the library; they behave like built-in scenes.
- New score factor for seam safety; automated smoothness audit in tests.

## Capabilities

### New Capabilities

### Modified Capabilities
- `prompt-builder`: seam-safe transitions, tool-fitted durations, own instructions.
- `guided-generation`: custom scenes in the library.
- `quality-scoring`: seam-safety and tool-length factors.

## Impact

`index.html`, `tests/spec-scenarios.test.js`. Saved state gains `customImg`, `customVid`, `myScenes` (defaults keep old projects working).
