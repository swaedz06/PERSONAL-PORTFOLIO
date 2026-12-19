// ============================================================================
// R. Swathini — Personal Developer Portfolio Script
// ============================================================================

const navToggle = document.getElementById('nav-toggle');
const primaryNav = document.getElementById('primary-nav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const copyrightYearEl = document.getElementById('copyright-year');

// ============================================================================
// 1. Mobile Navigation Toggle
// ============================================================================

function closeMobileNav() {
  if (!navToggle || !primaryNav) return;
  primaryNav.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
}

function toggleMobileNav() {
  if (!navToggle || !primaryNav) return;
  const isOpen = primaryNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', toggleMobileNav);

  // Close mobile drawer when a navigation link is clicked
  primaryNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMobileNav();
    }
  });

  // Allow keyboard Escape key to close the mobile menu cleanly
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
      closeMobileNav();
      navToggle.focus();
    }
  });
}

// ============================================================================
// 2. Active Navigation Link Tracking on Scroll
// ============================================================================

/**
 * Highlight the navigation link matching the given section ID.
 * @param {string} activeId
 */
function setActiveNavLink(activeId) {
  navLinks.forEach((link) => {
    const isMatch = link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('is-active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if ('IntersectionObserver' in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNavLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

// ============================================================================
// 3. Footer Year Sync
// ============================================================================

if (copyrightYearEl) {
  copyrightYearEl.textContent = String(new Date().getFullYear());
}
