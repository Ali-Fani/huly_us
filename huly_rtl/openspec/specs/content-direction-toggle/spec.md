# content-direction-toggle Specification

## Purpose
TBD - created by archiving change add-direction-toggle. Update Purpose after archive.
## Requirements
### Requirement: Direction Toggle Button
The user script SHALL provide a toggle button in the Huly UI that allows users to switch the text direction of content sections between left-to-right (LTR) and right-to-left (RTL).

#### Scenario: Toggle button visible and functional
- **WHEN** the user script is loaded on a Huly page
- **THEN** a direction toggle button is injected into the UI
- **AND** clicking the button switches the direction of content sections
- **AND** the button shows the current direction state (LTR/RTL)

#### Scenario: Direction persistence across reloads
- **WHEN** user sets direction to RTL and reloads the page
- **THEN** content sections remain in RTL direction
- **AND** toggle button reflects RTL state

### Requirement: Content Section Direction Control
The user script SHALL apply CSS direction properties to content sections based on the toggle state, ensuring proper text flow for RTL languages, including correct positioning of unordered list bullets. The toggle SHALL only be active on URLs matching the pattern `/document/*`.

#### Scenario: RTL direction applied correctly on document pages
- **WHEN** toggle is set to RTL on a `/document/*` URL
- **THEN** content sections have `direction: rtl` CSS applied
- **AND** text alignment and flow follow RTL conventions
- **AND** unordered list bullets appear on the right side

#### Scenario: LTR direction applied correctly on document pages
- **WHEN** toggle is set to LTR on a `/document/*` URL
- **THEN** content sections have `direction: ltr` CSS applied
- **AND** text alignment and flow follow LTR conventions
- **AND** unordered list bullets appear on the left side

#### Scenario: Toggle inactive on non-document pages
- **WHEN** user navigates to a URL not matching `/document/*`
- **THEN** the direction toggle is not displayed
- **AND** no direction styles are applied to content sections

### Requirement: Dynamic Content Handling
The user script SHALL handle dynamically loaded content by monitoring DOM changes and applying direction settings to new content sections.

#### Scenario: New content respects direction setting
- **WHEN** new content sections are loaded dynamically
- **THEN** they inherit the current direction setting
- **AND** direction is applied immediately without user intervention

