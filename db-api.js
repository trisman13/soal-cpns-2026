/**
 * db-api.js — CPNS Master 2026
 * Dual-mode: Supabase (online) dengan fallback ke localStorage (offline).
 * Jika supabase-client.js dikonfigurasi dan terhubung → pakai Supabase.
 * Jika tidak → fallback ke localStorage (mode offline/lokal).
 */

// ─── localStorage helpers ────────────────────────────────────────────────────
const _UK = 'cpns_users';
function _loadUsers() { try { return JSON.parse(localStorage.getItem(_UK)||'[]'); } catch(e){ return []; } }
function _saveUsers(arr) { localStorage.setItem(_UK, JSON.stringify(arr)); }
function _nextId(arr) { return arr.length ? Math.max(...arr.map(u=>u.id||0))+1 : 1; }

function _ensureAdmin() {
  const users = _loadUsers();
  if (!users.find(u => u.role === 'admin')) {
    users.unshift({ id:1, name:'Admin CPNS', email:'admin@cpns.com', phone:'08000000000',
      provinsi:'DKI Jakarta', instansi:'BKN', password:'admin1234',
      role:'admin', status:'approved', joinDate: new Date().toISOString() });
    _saveUsers(users);
  }
}

// ─── PUBLIC API ───────────────────────────────────────────────────────────────

/**
 * Login: cari user berdasarkan email + password.
 * Supabase-first, fallback localStorage.
 */
async function dbFindUser(email, password) {
  // ── Mode Supabase ──
  if (typeof isSupabaseReady === 'function' && isSupabaseReady()) {
    const { data, error } = await db
      .from('users')
      .select('*')
      .eq('email', email.toLowerCase())
      .eq('password', password)
      .maybeSingle();

    if (error) throw new Error('Gagal menghubungi server. Coba lagi.');
    if (!data) return null;
    if (data.status === 'pending')  throw new Error('Akun menunggu persetujuan admin.');
    if (data.status === 'rejected') throw new Error('Akun ditolak. Hubungi admin.');
    return { ...data, joinDate: data.join_date };
  }

  // ── Fallback localStorage ──
  _ensureAdmin();
  const users = _loadUsers();
  const u = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!u) return null;
  if (u.status === 'pending')  throw new Error('Akun menunggu persetujuan admin.');
  if (u.status === 'rejected') throw new Error('Akun ditolak. Hubungi admin.');
  return u;
}

/**
 * Cek apakah email sudah terdaftar.
 */
async function dbEmailExists(email) {
  if (typeof isSupabaseReady === 'function' && isSupabaseReady()) {
    const { data } = await db.from('users').select('id').eq('email', email.toLowerCase()).maybeSingle();
    return !!data;
  }
  return _loadUsers().some(u => u.email.toLowerCase() === email.toLowerCase());
}

/**
 * Daftar user baru.
 */
async function dbCreateUser({ name, email, phone, provinsi, instansi, password }) {
  if (typeof isSupabaseReady === 'function' && isSupabaseReady()) {
    const { data, error } = await db
      .from('users')
      .insert({ name, email: email.toLowerCase(), phone, provinsi, instansi,
                password, role: 'user', status: 'pending' })
      .select().single();
    if (error) throw new Error(error.message === 'duplicate key value violates unique constraint "users_email_key"'
      ? 'Email sudah terdaftar.' : error.message);
    return { ...data, joinDate: data.join_date };
  }

  // localStorage
  const users = _loadUsers();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase()))
    throw new Error('Email sudah terdaftar.');
  const newUser = { id: _nextId(users), name, email: email.toLowerCase(), phone, provinsi,
    instansi: instansi||'', password, role:'user', status:'pending', joinDate: new Date().toISOString() };
  users.push(newUser);
  _saveUsers(users);
  return newUser;
}

/**
 * Ambil semua user (admin panel).
 */
async function dbGetAllUsers() {
  if (typeof isSupabaseReady === 'function' && isSupabaseReady()) {
    const { data, error } = await db.from('users').select('*').order('join_date', { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(u => ({ ...u, joinDate: u.join_date }));
  }
  return _loadUsers();
}

/** Alias sinkron untuk kompabilitas admin.html lama */
function dbGetAllUsersSync() { return _loadUsers(); }

/**
 * Update field user berdasarkan id.
 */
async function dbUpdateUser(id, fields) {
  if (typeof isSupabaseReady === 'function' && isSupabaseReady()) {
    const dbFields = { ...fields };
    if (dbFields.joinDate) { dbFields.join_date = dbFields.joinDate; delete dbFields.joinDate; }
    const { data, error } = await db.from('users').update(dbFields).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return { ...data, joinDate: data.join_date };
  }

  // localStorage
  const users = _loadUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) throw new Error('User tidak ditemukan.');
  users[idx] = { ...users[idx], ...fields };
  _saveUsers(users);

  // Sinkron session jika user yang diedit sedang login
  try {
    const session = JSON.parse(localStorage.getItem('cpns_user'));
    if (session && session.id === id) {
      localStorage.setItem('cpns_user', JSON.stringify({ ...session, ...fields }));
    }
  } catch(_) {}
  return users[idx];
}

/**
 * Hapus user berdasarkan id.
 */
async function dbDeleteUser(id) {
  if (typeof isSupabaseReady === 'function' && isSupabaseReady()) {
    const { error } = await db.from('users').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const users = _loadUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) throw new Error('User tidak ditemukan.');
  users.splice(idx, 1);
  _saveUsers(users);
}

// ─── RESULTS ─────────────────────────────────────────────────────────────────

/**
 * Simpan hasil ujian ke Supabase / localStorage.
 */
async function dbSaveResult({ userId, name, kota, paketId, sesi, twk, tiu, tkp, total, answers }) {
  if (typeof isSupabaseReady === 'function' && isSupabaseReady()) {
    const { error } = await db.from('results').insert({
      user_id: userId || null, name, kota, paket_id: paketId,
      sesi: sesi || null, twk, tiu, tkp, total,
      answers: answers ? JSON.stringify(answers) : null,
    });
    if (error) throw new Error(error.message);
    return;
  }

  // localStorage
  const all = JSON.parse(localStorage.getItem('cpns_sesi_results') || '[]');
  all.push({ name, kota, paketId, sesi, twk, tiu, tkp, total,
             answers, date: new Date().toISOString() });
  localStorage.setItem('cpns_sesi_results', JSON.stringify(all));
}

/**
 * Ambil semua hasil (untuk ranking).
 */
async function dbGetAllResults() {
  if (typeof isSupabaseReady === 'function' && isSupabaseReady()) {
    const { data, error } = await db
      .from('results')
      .select('id, name, kota, sesi, paket_id, twk, tiu, tkp, total, submitted_at')
      .order('total', { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(r => ({ ...r, date: r.submitted_at }));
  }
  return JSON.parse(localStorage.getItem('cpns_sesi_results') || '[]');
}
