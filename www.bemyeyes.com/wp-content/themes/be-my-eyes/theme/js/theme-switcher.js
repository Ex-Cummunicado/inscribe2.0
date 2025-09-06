document.addEventListener('DOMContentLoaded', () => {
    const toggleButtons = document.querySelectorAll('#accessibility-toggle');
    const themeSwitcher = document.getElementById('theme-switcher');
    const liveRegion = document.createElement('div');
    const FlexImg = document.getElementsByClassName('flex-img');

    // Create a live region for announcements
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('role', 'status');
    liveRegion.classList.add('sr-only');
    document.body.appendChild(liveRegion);

    const closeThemeSwitcher = (focusToggleButton = false) => {
        if (themeSwitcher) {
            themeSwitcher.classList.add('hidden');
            toggleButtons.forEach(button => button.setAttribute('aria-expanded', 'false'));
        }
        if (focusToggleButton) toggleButtons[0] ? .focus();
    };

    // ✅ Ensure Every Accessibility Toggle Button Works
    toggleButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const isExpanded = button.getAttribute('aria-expanded') === 'true';
            themeSwitcher.classList.toggle('hidden');
            toggleButtons.forEach(btn => btn.setAttribute('aria-expanded', !isExpanded));
        });
    });

    document.addEventListener('click', (e) => {
        if (!themeSwitcher.contains(e.target) && ![...toggleButtons].some(btn => btn.contains(e.target))) {
            closeThemeSwitcher();
        }
    });

    themeSwitcher ? .addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeThemeSwitcher();
    });

    const setTheme = (theme, isManual = false) => {
        document.body.classList.remove('light-theme', 'dark-theme', 'contrast-theme');
        document.body.setAttribute('data-theme', theme);
        document.body.classList.add(`${theme}-theme`);

        if (isManual) {
            localStorage.setItem('theme', theme);
        }

        // Handle Image Theme Switching
        Array.from(FlexImg).forEach((element) => {
            let newSrc = element.getAttribute('data-light'); // Default to light mode

            if (theme === 'contrast') {
                newSrc = element.getAttribute('data-contrast') || element.getAttribute('data-dark') || element.getAttribute('data-light');
            } else if (theme === 'dark') {
                newSrc = element.getAttribute('data-dark') || element.getAttribute('data-light');
            }

            if (newSrc) {
                element.src = newSrc;
                element.style.display = "";
            } else {
                element.style.display = "none";
            }
        });

        // Apply contrast filters to images inside #contact-page-content and #logo-wall
        /*
        const contactPageImages = document.querySelectorAll("#logo-wall img");

        contactPageImages.forEach(img => {
            if (theme === "contrast") {
                img.style.filter = "grayscale(100%) contrast(200%)"; // High contrast: Black logos
            } else if (theme === "dark") {
                img.style.filter = "brightness(0) invert(1)"; // Dark mode: White logos
            } else {
                img.style.filter = "none"; // Light mode: Color logos
            }
        });
        */

        const themeName = theme === 'dark' ? 'Dark Theme' :
            theme === 'contrast' ? 'High Contrast Theme' :
            'Light Theme';
    };

    // Detect system theme preference
    const getSystemTheme = () => {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    // Load Theme on Page Load
    let savedTheme = localStorage.getItem('theme');

    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        setTheme(getSystemTheme()); // Use system preference if no manual override
    }

    // Listen for System Theme Changes but only if no manual selection was made
    const systemThemeListener = (event) => {
        if (!localStorage.getItem('theme')) {
            setTheme(event.matches ? 'dark' : 'light');
        }
    };

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', systemThemeListener);

    // 🔍 Detect High Contrast Mode
    const contrastMediaQuery = window.matchMedia('(prefers-contrast: more)');
    const contrastListener = (event) => {
        if (!localStorage.getItem('theme')) {
            setTheme(event.matches ? 'contrast' : getSystemTheme());
        }
    };

    contrastMediaQuery.addEventListener('change', contrastListener);

    // Allow User to Manually Switch Themes
    document.getElementById('light-theme') ? .addEventListener('click', () => {
        setTheme('light', true);
        closeThemeSwitcher();
    });

    document.getElementById('dark-theme') ? .addEventListener('click', () => {
        setTheme('dark', true);
        closeThemeSwitcher();
    });

    document.getElementById('contrast-theme') ? .addEventListener('click', () => {
        setTheme('contrast', true);
        closeThemeSwitcher();
    });

    // Reset to System Theme
    document.getElementById('reset-theme') ? .addEventListener('click', () => {
        localStorage.removeItem('theme'); // Remove manual theme override
        setTheme(getSystemTheme()); // Apply system theme
        closeThemeSwitcher();
    });
});

const toggleButton = document.getElementById('flags-toggle');
const dropdown = document.getElementById('language-switcher');
const closeButton = document.getElementById('close-language-switcher');

const closeDropdown = () => {
    toggleButton.setAttribute('aria-expanded', 'false');
    dropdown.classList.add('hidden');
    dropdown.setAttribute('aria-hidden', 'true');
};

const openDropdown = () => {
    toggleButton.setAttribute('aria-expanded', 'true');
    dropdown.classList.remove('hidden');
    dropdown.setAttribute('aria-hidden', 'false');

    // Focus the close button first when opened for better keyboard flow
    closeButton.focus();
};

toggleButton.addEventListener('click', function(event) {
    event.stopPropagation(); // ← Add this line

    const expanded = this.getAttribute('aria-expanded') === 'true';
    expanded ? closeDropdown() : openDropdown();
});

closeButton.addEventListener('click', closeDropdown);

// Close if clicking outside
document.addEventListener('click', function(event) {
    if (!dropdown.contains(event.target) && !toggleButton.contains(event.target)) {
        closeDropdown();
    }
});

// Close on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeDropdown();
    }
});

// Close when tabbing out of the dropdown
dropdown.addEventListener('focusout', function(event) {
    // Allow a short delay to capture the next focused element
    setTimeout(() => {
        const focusedElement = document.activeElement;
        if (!dropdown.contains(focusedElement)) {
            closeDropdown();
        }
    }, 10);
});