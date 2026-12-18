# project-sharing Specification

## Purpose

Move or share a complete project setup between devices and people without an account.

## Requirements

### Requirement: Export project
The system SHALL copy all project settings as text with one button.

#### Scenario: Export
- **WHEN** the user presses export
- **THEN** the clipboard receives JSON containing ages, look, tool and identity settings

### Requirement: Import project
The system SHALL accept pasted project text, apply only known settings, and show a clear error for invalid text without changing the current project.

#### Scenario: Invalid text
- **WHEN** the user imports text that is not valid project JSON
- **THEN** an error message is shown and settings stay unchanged
