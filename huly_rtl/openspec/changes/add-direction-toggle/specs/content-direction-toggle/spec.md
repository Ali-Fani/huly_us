## ADDED Requirements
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
The user script SHALL apply CSS direction properties to content sections based on the toggle state, ensuring proper text flow for RTL languages.

#### Scenario: RTL direction applied correctly
- **WHEN** toggle is set to RTL
- **THEN** content sections have `direction: rtl` CSS applied
- **AND** text alignment and flow follow RTL conventions

#### Scenario: LTR direction applied correctly
- **WHEN** toggle is set to LTR
- **THEN** content sections have `direction: ltr` CSS applied
- **AND** text alignment and flow follow LTR conventions

### Requirement: Dynamic Content Handling
The user script SHALL handle dynamically loaded content by monitoring DOM changes and applying direction settings to new content sections.

#### Scenario: New content respects direction setting
- **WHEN** new content sections are loaded dynamically
- **THEN** they inherit the current direction setting
- **AND** direction is applied immediately without user intervention