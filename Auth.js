/* ═══════════════════════════════════════════════════
   CHRONOS — auth.js
   Complete client-side authentication system.
   Uses localStorage for session persistence.
   No backend required — simulates JWT-style tokens.
   ═══════════════════════════════════════════════════ */

'use strict';

/* ─── Constants ─────────────────────────────────── */
const AUTH_KEY    = 'chronos_auth';
const USERS_KEY   = 'chronos_users';
const REDIRECT_KEY= 'chronos_redirect';

/* ─── Protected pages (redirect to login if guest) ─ */
const PROTECTED_PAGES = ['basket.html', 'product.html'];

/* ─── Fake token generator ───────────────────────── */
function generateToken(email) {
  const payload = btoa(JSON.stringify({ email, ts: Date.now(), exp: Date.now() + 30 * 24 * 3600 * 1000 }));
  return `chr.${payload}.${Math.random().toString(36).slice(2)}`;
}

function isTokenValid(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp > Date.now();
  } catch { return false; }
}

/* ─── User store helpers ─────────────────────────── */
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
  catch { return []; }
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/* ─── Session helpers ────────────────────────────── */
function getSession() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY)); }
  catch { return null; }
}
function saveSession(user, token) {
  localStorage.setItem(AUTH_KEY, JSON.stringify({ user, token, savedAt: Date.now() }));
}
function clearSession() {
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem('chronosBasket');
}

/* ─── Auth API ───────────────────────────────────── */
const Auth = {

  /* Current user — restored from localStorage on every page load */
  currentUser: null,

  /* Initialise — call once on DOMContentLoaded */
  init() {
    const session = getSession();
    if (session && session.token && isTokenValid(session.token)) {
      this.currentUser = session.user;
    } else {
      clearSession();
      this.currentUser = null;
    }
    this._updateUI();
    this._guardPage();
    return this.currentUser;
  },

  /* Register a new account */
  register({ firstName, lastName, email, password }) {
    const users = getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const user = { id: Date.now().toString(), firstName, lastName, email, createdAt: new Date().toISOString() };
    users.push({ ...user, password }); // store password alongside (client-side sim)
    saveUsers(users);
    const token = generateToken(email);
    saveSession(user, token);
    this.currentUser = user;
    this._updateUI();
    return { ok: true, user };
  },

  /* Login */
  login({ email, password }) {
    const users = getUsers();
    const record = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!record) {
      return { ok: false, error: 'Incorrect email or password.' };
    }
    const { password: _pw, ...user } = record;
    const token = generateToken(email);
    saveSession(user, token);
    this.currentUser = user;
    this._updateUI();
    return { ok: true, user };
  },

  /* Logout */
  logout() {
    clearSession();
    this.currentUser = null;
    this._updateUI();
    window.location.href = 'index.html';
  },

  /* Is the user authenticated? */
  isAuth() {
    return !!this.currentUser;
  },

  /* Require auth — redirect to login if not authed */
  require(redirectBack) {
    if (!this.isAuth()) {
      if (redirectBack) localStorage.setItem(REDIRECT_KEY, redirectBack);
      window.location.href = 'login.html';
      return false;
    }
    return true;
  },

  /* Guard current page if it's protected */
  _guardPage() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    if (PROTECTED_PAGES.includes(page) && !this.isAuth()) {
      localStorage.setItem(REDIRECT_KEY, window.location.href);
      window.location.href = 'login.html';
    }
  },

  /* Update all auth-aware UI elements on the page */
  _updateUI() {
    const user = this.currentUser;

    /* Navbar user area */
    const authArea = document.getElementById('navAuthArea');
    if (authArea) {
      if (user) {
        authArea.innerHTML = `
          <div class="nav-user-menu">
            <button class="nav-user-btn" id="navUserBtn">
              <span class="nav-user-avatar">${user.firstName[0]}${user.lastName[0]}</span>
              <span class="nav-user-name">${user.firstName}</span>
              <i class="fas fa-chevron-down nav-user-chevron"></i>
            </button>
            <div class="nav-user-dropdown" id="navUserDropdown">
              <div class="nud-header">
                <strong>${user.firstName} ${user.lastName}</strong>
                <span>${user.email}</span>
              </div>
              <a href="basket.html" class="nud-item"><i class="fas fa-shopping-bag"></i> My Basket</a>
              <button class="nud-item nud-logout" id="navLogoutBtn"><i class="fas fa-sign-out-alt"></i> Sign Out</button>
            </div>
          </div>`;
        document.getElementById('navUserBtn')?.addEventListener('click', () => {
          document.getElementById('navUserDropdown')?.classList.toggle('open');
        });
        document.getElementById('navLogoutBtn')?.addEventListener('click', () => Auth.logout());
        document.addEventListener('click', e => {
          if (!e.target.closest('.nav-user-menu')) {
            document.getElementById('navUserDropdown')?.classList.remove('open');
          }
        });
      } else {
        authArea.innerHTML = `<a href="login.html" class="nav-login-btn"><i class="fas fa-user"></i> Sign In</a>`;
      }
    }

    /* Mobile menu auth links */
    const mobAuth = document.getElementById('mobAuthArea');
    if (mobAuth) {
      if (user) {
        mobAuth.innerHTML = `<li><a href="basket.html" class="mob-link">Basket</a></li><li><button class="mob-link mob-logout" id="mobLogoutBtn">Sign Out</button></li>`;
        document.getElementById('mobLogoutBtn')?.addEventListener('click', () => Auth.logout());
      } else {
        mobAuth.innerHTML = `<li><a href="login.html" class="mob-link">Sign In / Register</a></li>`;
      }
    }

    /* Auth badges on protected action buttons */
    document.querySelectorAll('[data-auth-required]').forEach(el => {
      el.dataset.authReady = user ? 'true' : 'false';
    });
  },

  /* Gate an action — returns true if authed, else redirects to login */
  gate(currentPage) {
    if (this.isAuth()) return true;
    localStorage.setItem(REDIRECT_KEY, currentPage || window.location.href);
    window.location.href = 'login.html';
    return false;
  },

  /* After login, go back to where the user was trying to go */
  consumeRedirect(fallback = 'index.html') {
    const dest = localStorage.getItem(REDIRECT_KEY) || fallback;
    localStorage.removeItem(REDIRECT_KEY);
    window.location.href = dest;
  },
};

/* ─── Login page logic ───────────────────────────── */
function initLoginPage() {
  const loginTab    = document.getElementById('tabLogin');
  const registerTab = document.getElementById('tabRegister');
  const loginForm   = document.getElementById('loginForm');
  const regForm     = document.getElementById('regForm');

  if (!loginTab) return;

  /* If already logged in, skip login page */
  if (Auth.currentUser) {
    Auth.consumeRedirect();
    return;
  }

  function switchTab(tab) {
    const isLogin = tab === 'login';
    loginTab.classList.toggle('active', isLogin);
    registerTab.classList.toggle('active', !isLogin);
    loginForm.classList.toggle('hidden', !isLogin);
    regForm.classList.toggle('hidden', isLogin);
    clearAllErrors();
  }

  loginTab.addEventListener('click', () => switchTab('login'));
  registerTab.addEventListener('click', () => switchTab('register'));

  /* ── Login form ── */
  loginForm?.addEventListener('submit', e => {
    e.preventDefault();
    clearAllErrors();
    const email    = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    let ok = true;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr('loginEmail', 'Enter a valid email.'); ok = false; }
    if (!password) { showErr('loginPassword', 'Enter your password.'); ok = false; }
    if (!ok) return;

    setLoading('loginBtn', true);
    setTimeout(() => {                      // simulate async network call
      const res = Auth.login({ email, password });
      setLoading('loginBtn', false);
      if (res.ok) {
        showToast('Welcome back, ' + res.user.firstName + '!', 'success');
        setTimeout(() => Auth.consumeRedirect(), 900);
      } else {
        showFormError('loginFormErr', res.error);
      }
    }, 700);
  });

  /* ── Register form ── */
  regForm?.addEventListener('submit', e => {
    e.preventDefault();
    clearAllErrors();
    const firstName = document.getElementById('regFirst').value.trim();
    const lastName  = document.getElementById('regLast').value.trim();
    const email     = document.getElementById('regEmail').value.trim();
    const password  = document.getElementById('regPassword').value;
    const confirm   = document.getElementById('regConfirm').value;
    let ok = true;
    if (!firstName) { showErr('regFirst', 'Required.'); ok = false; }
    if (!lastName)  { showErr('regLast',  'Required.'); ok = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr('regEmail', 'Enter a valid email.'); ok = false; }
    if (password.length < 6)  { showErr('regPassword', 'Min. 6 characters.'); ok = false; }
    if (confirm !== password) { showErr('regConfirm', 'Passwords do not match.'); ok = false; }
    if (!ok) return;

    setLoading('regBtn', true);
    setTimeout(() => {
      const res = Auth.register({ firstName, lastName, email, password });
      setLoading('regBtn', false);
      if (res.ok) {
        showToast('Account created! Welcome, ' + res.user.firstName + '.', 'success');
        setTimeout(() => Auth.consumeRedirect(), 900);
      } else {
        showFormError('regFormErr', res.error);
      }
    }, 700);
  });

  /* Password visibility toggles */
  document.querySelectorAll('.pw-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const inp = document.getElementById(btn.dataset.target);
      if (!inp) return;
      const shown = inp.type === 'text';
      inp.type = shown ? 'password' : 'text';
      btn.querySelector('i').className = shown ? 'fas fa-eye' : 'fas fa-eye-slash';
    });
  });
}

/* ─── Shared UI helpers ──────────────────────────── */
function showErr(inputId, msg) {
  const inp = document.getElementById(inputId);
  const err = document.getElementById(inputId + 'Err');
  if (inp) inp.classList.add('input-error');
  if (err) err.textContent = msg;
}
function clearAllErrors() {
  document.querySelectorAll('.auth-err').forEach(el => el.textContent = '');
  document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
  document.querySelectorAll('.form-level-err').forEach(el => el.textContent = '');
}
function showFormError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}
function setLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled = loading;
  btn.dataset.origText = btn.dataset.origText || btn.innerHTML;
  btn.innerHTML = loading
    ? '<i class="fas fa-spinner fa-spin"></i> Please wait...'
    : btn.dataset.origText;
}
function showToast(msg, type = 'success') {
  let toast = document.getElementById('authToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'authToast';
    document.body.appendChild(toast);
  }
  toast.className = `auth-toast auth-toast--${type}`;
  toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${msg}`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ─── Init on every page ─────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  Auth.init();
  initLoginPage();

  /* Gate: add-to-basket & wishlist on index/product pages */
  document.querySelectorAll('.wheart').forEach(btn => {
    btn.addEventListener('click', e => {
      if (!Auth.isAuth()) {
        e.stopImmediatePropagation();
        showToast('Please sign in to add items to your wishlist.', 'info');
        setTimeout(() => { window.location.href = 'login.html'; }, 1000);
      }
    }, true); // capture phase — fires before product.js handlers
  });
});

/* Export so other scripts can use it */
window.Auth = Auth;
window.showToast = showToast;