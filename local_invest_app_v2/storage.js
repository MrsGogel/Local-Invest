(function () {
  const KEYS = {
    users: 'li_users',
    session: 'li_session',
    investments: 'li_investments',
  };

  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch (err) {
      console.warn('LocalInvestStore: konnte Daten nicht lesen', err);
      return fallback;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getUsers() {
    return read(KEYS.users, []);
  }

  function saveUsers(users) {
    write(KEYS.users, users);
  }

  function getInvestments() {
    return read(KEYS.investments, {});
  }

  function saveInvestments(investments) {
    write(KEYS.investments, investments);
  }

  function getSession() {
    return read(KEYS.session, null);
  }

  function saveSession(session) {
    if (session) {
      write(KEYS.session, session);
    } else {
      localStorage.removeItem(KEYS.session);
    }
  }

  function generateId() {
    return `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function hashPassword(password) {
    return btoa(unescape(encodeURIComponent(password)));
  }

  function registerUser({ firstName, lastName, email, password }) {
    const users = getUsers();
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((user) => user.email === normalizedEmail)) {
      throw new Error('E-Mail-Adresse ist bereits registriert.');
    }
    const newUser = {
      id: generateId(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    saveUsers(users);
    return newUser;
  }

  function login({ email, password }) {
    const users = getUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const candidate = users.find((user) => user.email === normalizedEmail);
    if (!candidate || candidate.passwordHash !== hashPassword(password)) {
      throw new Error('Login nicht erfolgreich. Bitte E-Mail und Passwort prüfen.');
    }
    saveSession({ userId: candidate.id, loggedInAt: new Date().toISOString() });
    return candidate;
  }

  function logout() {
    saveSession(null);
  }

  function getCurrentUser() {
    const session = getSession();
    if (!session) return null;
    return getUsers().find((user) => user.id === session.userId) || null;
  }

  function requireAuth(redirectUrl) {
    const user = getCurrentUser();
    if (!user) {
      const params = new URLSearchParams();
      if (redirectUrl) params.set('redirect', redirectUrl);
      window.location.href = `auth.html${params.toString() ? `?${params.toString()}` : ''}`;
    }
    return user;
  }

  function addInvestment(userId, investment) {
    const investments = getInvestments();
    const list = investments[userId] || [];
    list.push({ ...investment, id: generateId(), createdAt: new Date().toISOString() });
    investments[userId] = list;
    saveInvestments(investments);
  }

  function getInvestmentsByUser(userId) {
    const investments = getInvestments();
    return investments[userId] || [];
  }

  function resetAll() {
    saveUsers([]);
    saveInvestments({});
    logout();
  }

  window.LocalInvestStore = {
    registerUser,
    login,
    logout,
    getCurrentUser,
    requireAuth,
    addInvestment,
    getInvestmentsByUser,
    resetAll,
  };
})();
