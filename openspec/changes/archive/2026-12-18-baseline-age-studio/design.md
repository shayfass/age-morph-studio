# Design

## Context

One static HTML file with inline CSS and JS. Must run inside a sandboxed artifact frame (no downloads, no alert, clipboard write only from clicks) and on GitHub Pages.

## Goals / Non-Goals

**Goals:** fast, dependency-free, Hebrew RTL UI; prompts in English because video models follow English best; state survives reloads.

**Non-Goals:** calling video/image model APIs; user accounts; storing photos.

## Decisions

- Single state object `S` rendered by `render()`; option tables (`OPT`, `TOOLS`, `RATES`, `SCENES`, `GEN`) drive both UI and prompt text.
- Persistence: `localStorage` (try/catch) plus `claude.hot` snapshot for artifact reloads.
- Prompts are composed from short fragments per setting so every setting is visible in the output.
- Prices are estimates per generated second, labelled with the check date.

## Risks / Trade-offs

- Tool prices and features change often; the cost tab must say so.
- Models may ignore long prompts; mitigated by a "short" detail level and length checks.
