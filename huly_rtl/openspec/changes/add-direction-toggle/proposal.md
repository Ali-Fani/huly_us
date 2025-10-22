## Why
The Huly platform needs to support right-to-left (RTL) text direction for users working with languages like Arabic, Hebrew, and Persian. Currently, content sections default to left-to-right (LTR), which can make RTL content hard to read. Adding a direction toggle allows users to switch the text direction of content sections dynamically, improving usability for RTL language users without modifying the core platform.

## What Changes
- Add a toggle button to the Huly UI for switching content section direction between LTR and RTL.
- Implement JavaScript logic to apply `direction: rtl` or `direction: ltr` CSS to content sections.
- Use localStorage to persist the user's direction preference across page reloads.
- Ensure the toggle works on both static and dynamic content using MutationObserver for compatibility with Huly's dynamic updates.

## Impact
- Affected specs: New capability `content-direction-toggle`
- Affected code: User script main file (adds DOM manipulation, event listeners, CSS injection, and MutationObserver)
- No breaking changes; this is an additive feature that enhances existing content sections without altering core functionality.
- Minimal performance impact due to client-side DOM manipulation only.