document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');

    const toggleMobileMenu = (show, viaKeyboard = false) => {
        mobileMenu.classList.toggle('hidden', !show);
        mobileMenu.setAttribute('aria-hidden', !show);
        mobileMenuToggle.setAttribute('aria-expanded', show);
        menuIcon.classList.toggle('hidden', show);
        closeIcon.classList.toggle('hidden', !show);

        if (show) {
            mobileMenu.querySelector('a') ? .focus();
        } else if (viaKeyboard) {
            // Only set focus back to the toggle button when closed via keyboard
            mobileMenuToggle.focus();
        }
    };

    mobileMenuToggle.addEventListener('click', () => toggleMobileMenu(true));
    mobileMenuClose.addEventListener('click', () => toggleMobileMenu(false, true)); // Indicate this was triggered via keyboard-accessible element

    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            toggleMobileMenu(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.getAttribute('aria-hidden') === 'false') {
            toggleMobileMenu(false, true); // Indicate this was triggered via keyboard
        }
    });
});