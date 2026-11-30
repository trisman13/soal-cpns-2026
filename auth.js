/**
 * auth.js — CPNS Master 2026
 * Shared authentication utility. Include on every protected page.
 * Usage: <script src="auth.js"></script>
 */

// ─── Core helpers ────────────────────────────────────────────────────────────

function getUser() {
  try { return JSON.parse(localStorage.getItem('cpns_user')) || null; }
  catch (e) { return null; }
}

function requireAuth() {
  const user = getUser();
  if (!user || !user.loggedIn) {
    // Save intended destination so we can redirect back after login
    sessionStorage.setItem('cpns_redirect', window.location.href);
    window.location.href = 'auth.html';
    return null;
  }
  return user;
}

function requireAdmin() {
  const user = requireAuth();
  if (!user) return null;
  if (user.role !== 'admin') {
    window.location.href = 'index.html';
    return null;
  }
  return user;
}

function logout() {
  localStorage.removeItem('cpns_user');
  window.location.href = 'auth.html';
}

// ─── Navbar injection ────────────────────────────────────────────────────────
// Call injectUserNav() after DOM is ready. Replaces the static "Mulai Tryout"
// button with an authenticated user menu.

function injectUserNav() {
  const user = getUser();
  if (!user || !user.loggedIn) return;

  // ── desktop nav-actions ──
  const navActions = document.querySelector('.nav-actions');
  if (navActions) {
    // Remove old "Mulai Tryout" button if it links to exam without auth
    const oldBtn = navActions.querySelector('.btn-nav');
    if (oldBtn) oldBtn.remove();

    const initials = user.name.split(' ').slice(0,2).map(w=>w[0].toUpperCase()).join('');
    const userMenu = document.createElement('div');
    userMenu.style.cssText = 'position:relative;';
    userMenu.innerHTML = `
      <button id="userMenuBtn" onclick="toggleUserMenu()" style="
        display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.1);
        border:1px solid rgba(255,255,255,.2);border-radius:9px;padding:7px 13px;
        cursor:pointer;color:#fff;font-size:.88rem;font-weight:600;transition:.2s;
      " onmouseover="this.style.background='rgba(255,255,255,.18)'"
         onmouseout="this.style.background='rgba(255,255,255,.1)'">
        <span style="
          width:28px;height:28px;border-radius:7px;
          background:linear-gradient(135deg,#f0b429,#ffe07a);
          color:#0a1628;display:flex;align-items:center;justify-content:center;
          font-size:.8rem;font-weight:900;min-width:28px;
        ">${initials}</span>
        <span style="max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${user.name.split(' ')[0]}</span>
        <span style="font-size:.7rem;opacity:.7">▼</span>
      </button>
      <div id="userDropdown" style="
        display:none;position:absolute;right:0;top:calc(100% + 8px);
        background:var(--card);border:1px solid var(--border);border-radius:12px;
        box-shadow:0 8px 32px rgba(0,0,0,.18);min-width:220px;z-index:999;overflow:hidden;
      ">
        <div style="padding:14px 16px;border-bottom:1px solid var(--border);background:var(--bg);">
          <div style="font-size:.88rem;font-weight:700;color:var(--text);">${user.name}</div>
          <div style="font-size:.78rem;color:var(--muted);margin-top:2px;">${user.email}</div>
          <div style="font-size:.74rem;color:var(--muted);margin-top:2px;">No: ${user.noRef||'-'}</div>
        </div>
        <div style="padding:6px;">
          ${user.role === 'admin' ? `<a href="admin.html" style="${dropItemStyle('#7c3aed')}">⚙️ Panel Admin</a><div style="border-top:1px solid var(--border);margin:4px 0;"></div>` : `<a href="exam.html" style="${dropItemStyle('#059669')}">🚀 Mulai Tryout</a><a href="ranking.html" style="${dropItemStyle()}">🏆 Ranking Nasional</a><a href="history.html" style="${dropItemStyle()}">📊 Riwayat Nilai</a><a href="profil.html" style="${dropItemStyle()}">👤 Profil Saya</a><div style="border-top:1px solid var(--border);margin:4px 0;"></div>`}
          <a href="#" onclick="logout()" style="${dropItemStyle('#ef4444')}">🚪 Keluar</a>
        </div>
      </div>`;
    navActions.appendChild(userMenu);
  }

  // ── mobile menu ──
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) {
    // Replace the static "Mulai Tryout" link with logout option
    const oldLink = Array.from(mobileMenu.querySelectorAll('a')).find(a => a.href && a.href.includes('exam.html') && !a.id);
    // Add logout at bottom
    const logoutLink = document.createElement('a');
    logoutLink.href = '#';
    logoutLink.textContent = '🚪 Keluar';
    logoutLink.style.cssText = 'color:#ef4444!important;font-weight:700;';
    logoutLink.addEventListener('click', e => { e.preventDefault(); logout(); });
    mobileMenu.appendChild(logoutLink);
  }
}

function dropItemStyle(color='') {
  return `display:block;padding:9px 12px;border-radius:8px;text-decoration:none;
    font-size:.87rem;font-weight:600;color:${color||'var(--text)'};
    transition:background .15s;cursor:pointer;`
    .replace(/\n/g,'') + 'onmouseover="this.style.background=\'var(--bg)\'"';
}

function toggleUserMenu() {
  const dd = document.getElementById('userDropdown');
  if (!dd) return;
  dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
}

// Close dropdown on outside click
document.addEventListener('click', function(e) {
  const dd = document.getElementById('userDropdown');
  const btn = document.getElementById('userMenuBtn');
  if (dd && btn && !btn.contains(e.target) && !dd.contains(e.target)) {
    dd.style.display = 'none';
  }
});
