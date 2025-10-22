# Project Context

## Purpose
This project is a user script that adds RTL (right-to-left) support with a toggle to the content sections of the Huly platform, a project management tool. The goal is to enable users to switch text direction from LTR (left-to-right) to RTL for better readability in right-to-left languages.

## Tech Stack
- JavaScript (ES6+)
- User script standards (Tampermonkey/Greasemonkey compatible)
- Browser DOM APIs

## Project Conventions

### Code Style
Standard JavaScript conventions including:
- camelCase for variables and functions
- Descriptive variable and function names
- Consistent indentation (2 spaces)
- Semicolons at end of statements

### Architecture Patterns
Simple procedural approach:
- Direct DOM manipulation
- Event listeners for user interactions
- CSS injection for styling changes
- MutationObserver for dynamic content handling

### Testing Strategy
Manual testing in browser:
- Test toggle functionality across different browsers
- Verify RTL styling applies correctly
- Check compatibility with Huly platform updates
- Test on various content sections

### Git Workflow
- Conventional commits (feat:, fix:, docs:, style:, refactor:, test:, chore:)
- Feature branches for new functionality
- Pull requests for code review
- Main branch for stable releases

## Domain Context
- Huly is a project management tool (repository: https://github.com/hcengineering/platform)
- RTL means right-to-left text direction, commonly used for languages like Arabic, Hebrew, Persian
- Content sections in Huly need a toggle to switch between LTR and RTL text direction
- User script must work within browser extension limitations

## Important Constraints
- User script limitations: No access to external servers, limited to client-side DOM manipulation
- Must be compatible with Tampermonkey and Greasemonkey
- Cannot modify Huly's core code, only inject CSS/JS via user script
- Performance impact should be minimal to avoid slowing down the platform

## External Dependencies
- Tampermonkey or Greasemonkey browser extension
- Huly platform (https://github.com/hcengineering/platform)
- Browser DOM APIs (document, window, MutationObserver, etc.)
