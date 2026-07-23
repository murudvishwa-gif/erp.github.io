(() => {
  const loginForm = document.querySelector('#page-login form');
  if (loginForm && !loginForm.querySelector('[name="role"]')) {
    const field = document.createElement('div');
    field.className = 'field role-field';
    field.innerHTML = `
      <span class="role-label">Sign in as</span>
      <input type="hidden" name="role" value="user">
      <div class="role-choice" role="group" aria-label="Sign in as">
        <button class="role-option active" type="button" data-role="user" aria-pressed="true">User workspace</button>
        <button class="role-option" type="button" data-role="admin" aria-pressed="false">Administrator</button>
      </div>`;
    loginForm.querySelector('.auth-row').before(field);
    field.querySelectorAll('.role-option').forEach(option => {
      option.addEventListener('click', () => {
        field.querySelector('[name="role"]').value = option.dataset.role;
        field.querySelectorAll('.role-option').forEach(button => {
          const active = button === option;
          button.classList.toggle('active', active);
          button.setAttribute('aria-pressed', String(active));
        });
      });
    });
  }

  window.handleAuthSubmit = (event, buttonId) => {
    event.preventDefault();
    const button = document.getElementById(buttonId);
    const role = buttonId === 'loginBtn'
      ? (event.currentTarget.querySelector('[name="role"]')?.value || 'user')
      : 'user';
    button.classList.add('loading');
    button.disabled = true;
    setTimeout(() => {
      button.querySelector('.label-text').textContent = 'Success — redirecting…';
      try { sessionStorage.setItem('stacklyRole', role); } catch (_) {}
      location.href = role === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
    }, 700);
    return false;
  };
})();
