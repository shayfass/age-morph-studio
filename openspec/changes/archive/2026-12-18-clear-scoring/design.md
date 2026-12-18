# Design

## Context

Readiness and per-prompt scores were percentages of weighted checks, shown as unlabeled tips.

## Goals / Non-Goals

**Goals:** a user can read why a score is what it is and raise it in one click per factor.
**Non-Goals:** changing what is measured.

## Decisions

- Shared factor model `{ok, w, name, why, fix, go}`; `pts()` normalizes weights to integer points summing to exactly 100.
- `go` is a control id, `fillGaps`, or `tab:<name>`; one delegated click handler scrolls, opens a collapsed section if needed, focuses, ticks a checkbox when that is the fix, and flashes the control.
- Rows sort missing factors first by points so the biggest gain is on top.

## Risks / Trade-offs

- More text under each prompt; kept inside a collapsed section with a one-line summary.
