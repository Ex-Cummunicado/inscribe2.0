document.addEventListener('DOMContentLoaded', function() {
    const toggleButtons = document.querySelectorAll('.toggle-flyout');
    const flyoutMenus = document.querySelectorAll('.flyout-menu');

    // Function to close all flyouts
    const closeAllFlyouts = () => {
        flyoutMenus.forEach((menu) => {
            menu.classList.add('hidden');
            menu.setAttribute('aria-hidden', 'true');

            // Reset animation classes for flyout items
            menu.querySelectorAll('.flyout-item').forEach((item) => {
                item.classList.remove('opacity-100', 'translate-x-0', 'translate-y-0');
                item.classList.add('opacity-0', 'translate-x-[-20px]', 'translate-y-[20px]');
            });

            // Hide associated backdrop
            const backdrop = menu.querySelector('.backdrop-filter');
            if (backdrop) backdrop.classList.add('hidden');
        });

        toggleButtons.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));

        // Re-enable scrolling
        document.body.style.overflow = '';
    };

    toggleButtons.forEach((button) => {
        button.addEventListener('click', function() {
            const flyoutMenu = document.getElementById(button.getAttribute('aria-controls'));
            const isHidden = flyoutMenu.classList.contains('hidden');

            // Close all flyouts
            closeAllFlyouts();

            // Open the selected flyout
            if (isHidden) {
                flyoutMenu.classList.remove('hidden');
                flyoutMenu.setAttribute('aria-hidden', 'false');
                button.setAttribute('aria-expanded', 'true');

                // Disable scrolling
                document.body.style.overflow = 'hidden';

                // Show associated backdrop
                const backdrop = flyoutMenu.querySelector('.backdrop-filter');
                if (backdrop) backdrop.classList.remove('hidden');

                // Trigger animations for flyout items
                flyoutMenu.querySelectorAll('.flyout-item').forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('opacity-100', 'translate-x-0', 'translate-y-0');
                        item.classList.remove('opacity-0', 'translate-x-[-20px]', 'translate-y-[20px]');
                    }, index * 100); // Staggered animation
                });

                // Manage focus trapping
                trapFocus(flyoutMenu);
            }
        });
    });

    // Close flyouts when clicking on the backdrop
    flyoutMenus.forEach((menu) => {
        const backdrop = menu.querySelector('.backdrop-filter');
        if (backdrop) {
            backdrop.addEventListener('click', closeAllFlyouts);
        }
    });

    // Close flyouts when clicking outside any flyout menu
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.flyout-menu') &&
            !event.target.closest('.toggle-flyout')
        ) {
            closeAllFlyouts();
        }
    });

    // Close flyouts when pressing the Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeAllFlyouts();
        }
    });

    // Function to trap focus within the flyout menu
    const trapFocus = (flyoutMenu) => {
        const focusableElements = flyoutMenu.querySelectorAll(
            'a, button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        // Add keydown listener for tab navigation
        flyoutMenu.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    // Shift+Tab: If focus is on the first element, move it to the last
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    // Tab: If focus is on the last element, move it to the first
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        closeAllFlyouts();
                        toggleButtons.forEach((btn) => btn.focus());
                    }
                }
            }
        });
    };
});

document.addEventListener("DOMContentLoaded", function() {
    const toggles = document.querySelectorAll(".submenu-toggle");

    toggles.forEach(toggle => {
        toggle.addEventListener("click", function() {
            const submenu = this.closest(".mobile-menu-item").querySelector(".mobile-submenu");

            if (submenu) {
                const expanded = this.getAttribute("aria-expanded") === "true";
                this.setAttribute("aria-expanded", !expanded);
                submenu.classList.toggle("hidden");
                this.querySelector("svg").classList.toggle("rotate-180");
            }
        });
    });
});

const header = document.getElementById("header");
const content = document.getElementById("page");
let lastScrollY = window.scrollY;
let scrollThreshold = 50; // The amount of scroll before header hides
let isScrollingDown = false;


window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > scrollThreshold) {
        // User scrolled down past the threshold
        if (!isScrollingDown) {
            header.style.top = `-${header.offsetHeight}px`; // Hide header
            isScrollingDown = true;
        }
    } else {
        // User scrolled up
        header.style.top = "0px"; // Show header
        header.style.transition = "top 0.5s ease-out"; // Smooth downward movement
        isScrollingDown = false;
    }

    lastScrollY = currentScrollY;
});