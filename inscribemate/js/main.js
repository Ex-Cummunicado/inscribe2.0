// Inscribemate Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Theme toggle functionality
  setupThemeToggle();
  
  // Disable all external links
  disableExternalLinks();
});

/**
 * Sets up theme toggle functionality for accessibility
 */
function setupThemeToggle() {
  const darkToggle = document.getElementById('dark-toggle');
  const contrastToggle = document.getElementById('contrast-toggle');
  const normalToggle = document.getElementById('normal-toggle');
  
  // Check for saved theme preference
  const savedTheme = localStorage.getItem('inscribemate-theme');
  if (savedTheme) {
    document.body.className = savedTheme;
  }
  
  // Dark theme toggle
  if (darkToggle) {
    darkToggle.addEventListener('click', function() {
      document.body.className = 'dark-theme';
      localStorage.setItem('inscribemate-theme', 'dark-theme');
    });
  }
  
  // High contrast theme toggle
  if (contrastToggle) {
    contrastToggle.addEventListener('click', function() {
      document.body.className = 'contrast-theme';
      localStorage.setItem('inscribemate-theme', 'contrast-theme');
    });
  }
  
  // Normal theme toggle
  if (normalToggle) {
    normalToggle.addEventListener('click', function() {
      document.body.className = '';
      localStorage.setItem('inscribemate-theme', '');
    });
  }
}

/**
 * Disables all external links to act as placeholders
 */
function disableExternalLinks() {
  const links = document.querySelectorAll('a');
  
  links.forEach(link => {
    // Skip anchor links (links to sections within the page)
    if (link.getAttribute('href').startsWith('#')) {
      return;
    }
    
    // Add a click event listener to prevent default behavior
    link.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Link clicked: ' + link.getAttribute('href'));
    });
    
    // Add a title attribute to indicate the link is a placeholder
    const originalTitle = link.getAttribute('title') || '';
    link.setAttribute('title', originalTitle + ' (Placeholder link)');
  });
}

/**
 * Placeholder for future Jitsi integration
 */
function initJitsiContainer() {
  const jitsiContainer = document.getElementById('jitsi-container');
  
  if (jitsiContainer) {
    jitsiContainer.innerHTML = '<div class="jitsi-placeholder">Jitsi Call Container Placeholder</div>';
  }
}

/**
 * Responsive design adjustments for WXGA compatibility
 */
function checkWXGACompatibility() {
  const isWXGA = window.innerWidth <= 1366 && window.innerHeight <= 768;
  
  if (isWXGA) {
    document.body.classList.add('wxga-layout');
  } else {
    document.body.classList.remove('wxga-layout');
  }
}

// Add resize listener for WXGA compatibility
window.addEventListener('resize', checkWXGACompatibility);
// Initial check
checkWXGACompatibility();