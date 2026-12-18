# site-hosting Specification

## Purpose

Deliver the tool as a fast public website that can be installed and used offline.

## Requirements

### Requirement: Installable offline site
On GitHub Pages the site SHALL provide a web manifest and a service worker so it can be installed and reopened offline.

#### Scenario: Offline reopen
- **WHEN** the site was opened once on GitHub Pages and the device is offline
- **THEN** the tool loads from cache

### Requirement: Artifact compatibility
The service worker SHALL NOT be registered outside github.io, so the single-file artifact keeps working.

#### Scenario: Artifact
- **WHEN** the page runs inside the claude.ai artifact frame
- **THEN** no service worker registration is attempted

### Requirement: Link previews
The page SHALL include title, description and theme-color metadata for link previews.

#### Scenario: Share link
- **WHEN** the site URL is shared in a messaging app
- **THEN** the preview shows the tool name and description
