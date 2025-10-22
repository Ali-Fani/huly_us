// ==UserScript==
// @name         Huly RTL Toggle
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Add RTL/LTR direction toggle for Huly content sections
// @author       Ali Fani
// @match        *://*/*
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        GM_getValue
// ==/UserScript==

(function() {
    'use strict';

    // Configuration
    const STORAGE_KEY = 'huly-direction-preference';
    const TOGGLE_BUTTON_ID = 'huly-direction-toggle';
    const CONTENT_SELECTOR = '.popupPanel-body__main-content, .content-section, .card-content, .text-content, [data-content]';
    const RIBBON_SELECTOR = '.toolbar, .top-bar, .header-toolbar, [data-testid="toolbar"], .action-bar';
    const MORE_MENU_SELECTOR = '.more-menu, .dropdown-menu, [data-testid="more-options"], .overflow-menu';
    const DOCUMENT_URL_PATTERN = /\/document\//;
    const MATCH_SITES_KEY = 'huly-match-sites';

    // Load match sites from storage
    let matchSites = GM_getValue(MATCH_SITES_KEY, ['huly.app']);

    // Direction state management
    let currentDirection = localStorage.getItem(STORAGE_KEY) || 'ltr';

    // CSS injection for direction styles
    const directionStyles = `
        <style id="huly-direction-styles">
            .huly-rtl {
                direction: rtl !important;
                text-align: right !important;
            }
            .huly-rtl * {
                text-align: right !important;
            }
            .huly-rtl ul {
                list-style-position: inside !important;
                padding-right: 20px !important;
            }
            .huly-rtl li {
                text-align: right !important;
            }
            .huly-rtl .text-editor-view ul>li:not(.todo-item)::before,
            .huly-rtl .text-markup-view ul>li:not(.todo-item)::before {
                left: auto !important;
                right: -1rem !important;
            }
            .huly-rtl .title.svelte-jspc58 .icon.svelte-jspc58 {
                margin-left: 0 !important;
                margin-right: -3rem !important;
            }
            .huly-rtl .antiSection-header__icon {
                margin-right: 0 !important;
                margin-left: 0.5rem !important;
            }
            .huly-rtl .btn-icon.pointer-events-none svg {
                transform: scaleX(-1) !important;
            }
            .huly-ltr {
                direction: ltr !important;
                text-align: left !important;
            }
            .huly-ltr * {
                text-align: left !important;
            }
            .huly-ltr ul {
                list-style-position: outside !important;
                padding-left: 20px !important;
            }
            .huly-ltr li {
                text-align: left !important;
            }
            .huly-direction-toggle-container {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                margin: 0 8px;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                font-size: 13px;
                vertical-align: middle;
            }
            .huly-direction-toggle-container.fixed {
                position: fixed;
                top: 10px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 10000;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(0, 0, 0, 0.1);
                border-radius: 20px;
                padding: 4px 8px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            }
            .huly-direction-toggle-container.dark {
                background: rgba(33, 37, 41, 0.95);
                border-color: rgba(255, 255, 255, 0.1);
                color: white;
            }
            .direction-radio {
                display: none;
            }
            .direction-label {
                padding: 4px 8px;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s ease;
                color: inherit;
                font-weight: 500;
                user-select: none;
                opacity: 0.7;
            }
            .direction-label:hover {
                background: rgba(0, 123, 255, 0.1);
                color: #007bff;
                opacity: 1;
            }
            .direction-radio:checked + .direction-label {
                background: #007bff;
                color: white;
                opacity: 1;
                box-shadow: 0 1px 3px rgba(0, 123, 255, 0.3);
            }
            .huly-direction-toggle-container.dark .direction-label:hover {
                background: rgba(0, 123, 255, 0.2);
            }
            .huly-direction-toggle-container.dark .direction-radio:checked + .direction-label {
                background: #007bff;
            }
        </style>
    `;

    // Inject styles
    function injectStyles() {
        if (!document.getElementById('huly-direction-styles')) {
            document.head.insertAdjacentHTML('beforeend', directionStyles);
        }
    }

    // Check if current URL matches document pattern
    function isDocumentPage() {
        const currentPath = window.location.pathname;
        return true;
        // return DOCUMENT_URL_PATTERN.test(currentPath);
    }

    // Check if current site is in match list
    function isSiteMatched() {
        const currentHost = window.location.host;
        return matchSites.includes(currentHost);
    }

    // Add or remove current site from match list
    function toggleCurrentSiteInMatch() {
        const currentHost = window.location.host;
        const index = matchSites.indexOf(currentHost);
        if (index > -1) {
            // Remove from list
            matchSites.splice(index, 1);
            GM_setValue(MATCH_SITES_KEY, matchSites);
            alert(`Removed ${currentHost} from match list. Reload the page to apply changes.`);
        } else {
            // Add to list
            matchSites.push(currentHost);
            GM_setValue(MATCH_SITES_KEY, matchSites);
            alert(`Added ${currentHost} to match list. Reload the page to apply changes.`);
        }
    }

    // Create toggle radio buttons
    function createToggleButton() {
        if (document.getElementById(TOGGLE_BUTTON_ID)) return;

        // Only create toggle on document pages and matched sites
        if (!isDocumentPage() || !isSiteMatched()) return;

        // Try to find ribbon/toolbar first
        let targetElement = findRibbonElement();
        let useFixedPosition = !targetElement;

        const container = document.createElement('div');
        container.id = TOGGLE_BUTTON_ID;
        container.className = 'huly-direction-toggle-container';

        if (useFixedPosition) {
            container.classList.add('fixed');
        }

        const toggleLabel = document.createElement('span');
        toggleLabel.textContent = 'RTL:';
        toggleLabel.style.marginRight = '4px';
        toggleLabel.style.fontSize = '12px';
        toggleLabel.style.opacity = '0.8';

        const toggleSwitch = document.createElement('label');
        toggleSwitch.className = 'direction-toggle-switch';
        toggleSwitch.style.position = 'relative';
        toggleSwitch.style.display = 'inline-block';
        toggleSwitch.style.width = '32px';
        toggleSwitch.style.height = '16px';
        toggleSwitch.style.cursor = 'pointer';

        const toggleInput = document.createElement('input');
        toggleInput.type = 'checkbox';
        toggleInput.style.display = 'none';
        toggleInput.checked = currentDirection === 'rtl';

        const toggleSlider = document.createElement('span');
        toggleSlider.style.position = 'absolute';
        toggleSlider.style.top = '0';
        toggleSlider.style.left = '0';
        toggleSlider.style.right = '0';
        toggleSlider.style.bottom = '0';
        toggleSlider.style.backgroundColor = '#ccc';
        toggleSlider.style.borderRadius = '16px';
        toggleSlider.style.transition = '0.3s';

        const toggleButton = document.createElement('span');
        toggleButton.style.position = 'absolute';
        toggleButton.style.height = '12px';
        toggleButton.style.width = '12px';
        toggleButton.style.left = '2px';
        toggleButton.style.bottom = '2px';
        toggleButton.style.backgroundColor = 'white';
        toggleButton.style.borderRadius = '50%';
        toggleButton.style.transition = '0.3s';

        // Style for checked state
        if (toggleInput.checked) {
            toggleSlider.style.backgroundColor = '#007bff';
            toggleButton.style.transform = 'translateX(16px)';
        }

        toggleSwitch.appendChild(toggleInput);
        toggleSwitch.appendChild(toggleSlider);
        toggleSlider.appendChild(toggleButton);

        container.appendChild(toggleLabel);
        container.appendChild(toggleSwitch);

        // Add event listener
        toggleSwitch.addEventListener('click', () => {
            const newDirection = toggleInput.checked ? 'ltr' : 'rtl';
            setDirection(newDirection);
            toggleInput.checked = newDirection === 'rtl';

            if (toggleInput.checked) {
                toggleSlider.style.backgroundColor = '#007bff';
                toggleButton.style.transform = 'translateX(16px)';
            } else {
                toggleSlider.style.backgroundColor = '#ccc';
                toggleButton.style.transform = 'translateX(0)';
            }
        });

        if (targetElement) {
            targetElement.appendChild(container);
        } else {
            document.body.appendChild(container);
        }
    }

    // Find ribbon/toolbar element
    function findRibbonElement() {
        const selectors = RIBBON_SELECTOR.split(', ');
        for (const selector of selectors) {
            const element = document.querySelector(selector.trim());
            if (element) return element;
        }
        return null;
    }

    // Set direction
    function setDirection(direction) {
        currentDirection = direction;
        localStorage.setItem(STORAGE_KEY, currentDirection);
        applyDirectionToContent();
        updateToggleButton();
    }

    // Apply direction to content sections
    function applyDirectionToContent() {
        // Only apply direction on document pages and matched sites
        if (!isDocumentPage() || !isSiteMatched()) return;

        const contentElements = document.querySelectorAll(CONTENT_SELECTOR);

        contentElements.forEach(element => {
            // Remove existing direction classes
            element.classList.remove('huly-rtl', 'huly-ltr');
            // Add current direction class
            element.classList.add(`huly-${currentDirection}`);
        });
    }

    // Update toggle button appearance
    function updateToggleButton() {
        const container = document.getElementById(TOGGLE_BUTTON_ID);
        if (container) {
            const toggleInput = container.querySelector('input[type="checkbox"]');
            const toggleSlider = container.querySelector('.direction-toggle-switch span:first-child');
            const toggleButton = container.querySelector('.direction-toggle-switch span span');

            if (toggleInput && toggleSlider && toggleButton) {
                const isRTL = currentDirection === 'rtl';
                toggleInput.checked = isRTL;

                if (isRTL) {
                    toggleSlider.style.backgroundColor = '#007bff';
                    toggleButton.style.transform = 'translateX(16px)';
                } else {
                    toggleSlider.style.backgroundColor = '#ccc';
                    toggleButton.style.transform = 'translateX(0)';
                }
            }
        }
    }

    // Handle dynamic content with MutationObserver
    function setupMutationObserver() {
        const observer = new MutationObserver((mutations) => {
            let shouldApplyDirection = false;

            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        // Check if new node or its children match content selector
                        if (node.matches && node.matches(CONTENT_SELECTOR)) {
                            shouldApplyDirection = true;
                        } else if (node.querySelectorAll) {
                            const contentChildren = node.querySelectorAll(CONTENT_SELECTOR);
                            if (contentChildren.length > 0) {
                                shouldApplyDirection = true;
                            }
                        }
                    }
                });
            });

            if (shouldApplyDirection) {
                // Small delay to ensure DOM is fully updated
                setTimeout(applyDirectionToContent, 100);
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Initialize when DOM is ready
    function initialize() {
        injectStyles();
        if (isDocumentPage() && isSiteMatched()) {
            createToggleButton();
            applyDirectionToContent();
            setupMutationObserver();
        }

        // Register menu command to toggle current site in match list
        const currentHost = window.location.host;
        const isInList = matchSites.includes(currentHost);
        const menuText = isInList ? `Remove ${currentHost} from match list` : `Add ${currentHost} to match list`;
        GM_registerMenuCommand(menuText, toggleCurrentSiteInMatch);
    }

    // Wait for page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }

})();