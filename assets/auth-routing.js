(() => {
  window.handleAuthSubmit = (event, buttonId) => {
    event.preventDefault();
    const button = document.getElementById(buttonId);
    button.classList.add('loading');
    button.disabled = true;

    setTimeout(() => {
      button.querySelector('.label-text').textContent = 'Opening demo…';
      location.href = 'user-dashboard.html';
    }, 400);

    return false;
  };
})();
