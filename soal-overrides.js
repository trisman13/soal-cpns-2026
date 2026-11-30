/**
 * soal-overrides.js — CPNS Master 2026
 * Helper untuk menyimpan & membaca override soal oleh Admin.
 * Data disimpan di localStorage key: cpns_soal_overrides
 * Format: {
 *   [soalId]: {
 *     ans:     2,                   // indeks jawaban benar
 *     discuss: 'Pembahasan...',     // uraian pembahasan
 *     text:    'Teks soal baru...', // teks pertanyaan (opsional)
 *     opts:    ['A','B','C','D','E'] // teks pilihan jawaban (opsional)
 *   }
 * }
 */

const SOAL_OVERRIDES_KEY = 'cpns_soal_overrides';

/** Ambil semua override */
function getOverrides() {
  try { return JSON.parse(localStorage.getItem(SOAL_OVERRIDES_KEY) || '{}'); }
  catch(e) { return {}; }
}

/** Ambil override satu soal (by id) */
function getOverride(id) {
  return getOverrides()[id] || null;
}

/**
 * Simpan override satu soal.
 * @param {number} id  - ID soal
 * @param {object} data - { ans, discuss, text, opts }
 */
function saveOverride(id, { ans, discuss, text, opts }) {
  const all = getOverrides();
  if (!all[id]) all[id] = {};
  if (ans     !== undefined && ans     !== null) all[id].ans     = ans;
  if (discuss !== undefined && discuss !== null) all[id].discuss = discuss;
  if (text    !== undefined && text    !== null) all[id].text    = text;
  if (opts    !== undefined && opts    !== null) all[id].opts    = opts;
  localStorage.setItem(SOAL_OVERRIDES_KEY, JSON.stringify(all));
}

/** Hapus override satu soal (kembalikan ke default) */
function deleteOverride(id) {
  const all = getOverrides();
  delete all[id];
  localStorage.setItem(SOAL_OVERRIDES_KEY, JSON.stringify(all));
}

/**
 * Terapkan override ke array soal.
 * Dipanggil sebelum ujian dimulai di exam.html.
 * Menimpa ans, discuss, text, dan opts jika ada override.
 */
function applyOverridesToBank(questionsArray) {
  const overrides = getOverrides();
  questionsArray.forEach(q => {
    const ov = overrides[q.id];
    if (!ov) return;
    if (ov.ans     !== undefined) q.ans     = ov.ans;
    if (ov.discuss !== undefined) q.discuss = ov.discuss;
    if (ov.text    !== undefined) q.text    = ov.text;
    if (ov.opts    !== undefined) q.opts    = ov.opts;
  });
}

/**
 * Ambil teks pembahasan untuk soal (cek override dulu, fallback ke DISCUSS_MAP).
 * Digunakan di results.html.
 */
function getDiscuss(soalId, discussMap) {
  const ov = getOverride(soalId);
  if (ov && ov.discuss) return ov.discuss;
  return discussMap[soalId] || null;
}
