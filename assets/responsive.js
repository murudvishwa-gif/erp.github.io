(() => {
  const nav = document.getElementById('navlinks');
  const navActions = document.querySelector('.navcta');
  if (!nav || !navActions) return;

  const syncAuthView = () => {
    const activePage = document.querySelector('.page.active');
    document.body.classList.toggle(
      'auth-view',
      activePage?.id === 'page-login' || activePage?.id === 'page-signup'
    );
  };
  syncAuthView();
  const main = document.querySelector('main');
  if (main) {
    new MutationObserver(syncAuthView).observe(main, {
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
  }

  const button = document.createElement('button');
  button.className = 'hamburger';
  button.type = 'button';
  button.setAttribute('aria-label', 'Open navigation menu');
  button.setAttribute('aria-controls', 'navlinks');
  button.setAttribute('aria-expanded', 'false');
  button.innerHTML =
    '<svg class="menu-open" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
    '<svg class="menu-close" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  navActions.after(button);

  const mobileAuth = document.createElement('div');
  mobileAuth.className = 'mobile-menu-auth';
  mobileAuth.innerHTML =
    '<a class="btn" href="login.html">Log in</a>' +
    '<a class="btn btn-primary" href="signup.html">Sign up</a>';
  nav.appendChild(mobileAuth);

  const closeMenu = () => {
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open navigation menu');
  };

  button.addEventListener('click', () => {
    const opening = !nav.classList.contains('open');
    nav.classList.toggle('open', opening);
    document.body.classList.toggle('menu-open', opening);
    button.setAttribute('aria-expanded', String(opening));
    button.setAttribute('aria-label', opening ? 'Close navigation menu' : 'Open navigation menu');
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      button.focus();
    }
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !button.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });

  document.querySelectorAll('[data-briefing-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      const status = form.querySelector('.briefing-status');
      button.textContent = 'Subscribed ✓';
      button.disabled = true;
      status.textContent = 'You’re on the list. Watch your inbox for the next briefing.';
      form.reset();
    });
  });
})();
