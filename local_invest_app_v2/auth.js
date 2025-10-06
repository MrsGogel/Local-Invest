function $(selector) {
  return document.querySelector(selector);
}

function showFeedback(element, message, type = 'error') {
  if (!element) return;
  element.textContent = message;
  element.className = `form-feedback ${type}`;
}

function clearFeedback(element) {
  if (!element) return;
  element.textContent = '';
  element.className = 'form-feedback';
}

function switchTab(target) {
  document.querySelectorAll('.auth-tab').forEach((tab) => {
    const isActive = tab.dataset.authTab === target;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  document.querySelectorAll('.auth-form').forEach((panel) => {
    const isActive = panel.dataset.panel === target;
    panel.classList.toggle('hidden', !isActive);
  });
}

function parseRedirectParam() {
  const params = new URLSearchParams(window.location.search);
  const redirect = params.get('redirect');
  return redirect ? decodeURIComponent(redirect) : 'profile.html';
}

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = $('#login-form');
  const registerForm = $('#register-form');
  const loginFeedback = $('#login-feedback');
  const registerFeedback = $('#register-feedback');
  const redirectTarget = parseRedirectParam();

  // If already logged in, skip auth
  const currentUser = window.LocalInvestStore.getCurrentUser();
  if (currentUser) {
    window.location.href = redirectTarget;
    return;
  }

  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.authTab));
  });

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFeedback(loginFeedback);
    const email = $('#login-email').value;
    const password = $('#login-password').value;

    try {
      window.LocalInvestStore.login({ email, password });
      showFeedback(loginFeedback, 'Login erfolgreich. Weiterleitung...', 'success');
      setTimeout(() => {
        window.location.href = redirectTarget;
      }, 400);
    } catch (error) {
      showFeedback(loginFeedback, error.message || 'Login fehlgeschlagen.');
    }
  });

  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFeedback(registerFeedback);
    const firstName = $('#register-firstname').value;
    const lastName = $('#register-lastname').value;
    const email = $('#register-email').value;
    const password = $('#register-password').value;
    const confirmPassword = $('#register-password-confirm').value;

    if (password !== confirmPassword) {
      showFeedback(registerFeedback, 'Passwörter stimmen nicht überein.');
      return;
    }

    if (password.length < 6) {
      showFeedback(registerFeedback, 'Passwort sollte mindestens 6 Zeichen haben.');
      return;
    }

    try {
      const user = window.LocalInvestStore.registerUser({
        firstName,
        lastName,
        email,
        password,
      });
      window.LocalInvestStore.login({ email, password });
      showFeedback(registerFeedback, `Willkommen ${user.firstName}! Du wirst weitergeleitet...`, 'success');
      setTimeout(() => {
        window.location.href = redirectTarget;
      }, 500);
    } catch (error) {
      showFeedback(registerFeedback, error.message || 'Registrierung fehlgeschlagen.');
    }
  });
});
