// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at https://mozilla.org/MPL/2.0/.

(() => {
    const html = document.documentElement;
    const darkThemes = new Set(['ayu', 'navy', 'coal']);
    const lightThemes = new Set(['light', 'rust']);
    const supportedThemes = ['light', 'rust', 'coal', 'navy', 'ayu'];
    const themeControlIds = {
        default_theme: 'mdbook-theme-default_theme',
        light: 'mdbook-theme-light',
        rust: 'mdbook-theme-rust',
        coal: 'mdbook-theme-coal',
        navy: 'mdbook-theme-navy',
        ayu: 'mdbook-theme-ayu',
    };

    function getCurrentThemeName() {
        for (const themeName of supportedThemes) {
            if (html.classList.contains(themeName)) {
                return themeName;
            }
        }

        return 'light';
    }

    function getAutoThemeName() {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (prefersDark && typeof default_dark_theme === 'string') {
            return default_dark_theme;
        }

        if (typeof default_light_theme === 'string') {
            return default_light_theme;
        }

        return prefersDark ? 'navy' : 'light';
    }

    function getThemeFamily(themeName) {
        const resolvedThemeName = themeName === 'default_theme' ? getAutoThemeName() : themeName;
        return darkThemes.has(resolvedThemeName) ? 'dark' : 'light';
    }

    const currentThemeFamily = getThemeFamily(getCurrentThemeName());
    mermaid.initialize({
        startOnLoad: true,
        theme: currentThemeFamily === 'dark' ? 'dark' : 'default',
    });

    // Simplest way to make mermaid re-render the diagrams in the new theme is via refreshing the page.
    for (const [themeName, controlId] of Object.entries(themeControlIds)) {
        const control = document.getElementById(controlId);
        if (!control) {
            continue;
        }

        control.addEventListener('click', () => {
            if (getThemeFamily(themeName) !== getThemeFamily(getCurrentThemeName())) {
                window.location.reload();
            }
        });
    }
})();
