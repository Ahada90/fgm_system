// Update navigation when a user or admin is logged in.

async function updateSessionNav() {
  try {
    const res = await fetch('/api/auth/me');
    const data = await res.json();

    // Find all nav elements that use the login translation
    const els = document.querySelectorAll('[data-i18n="nav_login"]');
    els.forEach(function (el) {
      if (data.admin || data.user) {
        // Turn the login link into a logout trigger
        el.textContent = typeof t === 'function' ? t('nav_logout') : 'Logout';
        if (el.tagName.toLowerCase() === 'a') el.href = '#';
        el.addEventListener('click', async function (e) {
          e.preventDefault();
          try {
            await fetch('/api/auth/logout', { method: 'POST' });
          } catch (err) {}
          location.reload();
        });
      }
    });
  } catch (e) {
    // Leave the navigation unchanged if the session check fails.
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', updateSessionNav);
} else {
  updateSessionNav();
}
