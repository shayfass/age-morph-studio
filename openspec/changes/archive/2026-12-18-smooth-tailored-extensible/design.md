# Design

## Context

Transition prompts already lock background, light and identity. They do not control the first and last moments of each clip, which is where seams appear when clips are joined.

## Goals / Non-Goals

**Goals:** clips that join without a jump; lengths every tool can render; extending prompts without code.
**Non-Goals:** calling tool APIs; per-clip free text for every clip (one image and one video addition cover the need without clutter).

## Decisions

- `TOOL_LEN` table of supported clip lengths per tool (Flow/Veo 4·6·8, Kling 5·10, Hailuo 6·10, Dreamina/Seedance 5·10, Runway 5·10, Sora 4·8·12, generic any 3–10). `genLen(sec)` picks the smallest supported length ≥ planned seconds, else the longest. Prompt says "Generate N s"; edit plan says "trim to M s".
- Seam line added to every transition and bookend: "Hold still for the first and last half second, matching the first and last frames exactly, so consecutive clips join seamlessly."
- Tools without last-frame input (Sora) get: "Start frame = age A keyframe. If the end drifts, regenerate or use the next clip's start frame from this clip's final frame."
- Custom text fields are appended last so they never break the structure; scenes created by the user are stored in `S.myScenes` with ids `my-N` and merged with `SCENES` at render time.

## Risks / Trade-offs

- Tool length options change; the table is labelled as checked December 2026 and is easy to edit.
