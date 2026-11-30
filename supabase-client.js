/**
 * supabase-client.js
 * Ganti SUPABASE_URL dan SUPABASE_KEY dengan nilai dari
 * Supabase Dashboard → Project Settings → API
 */

const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';  // ← GANTI INI
const SUPABASE_KEY = 'YOUR_ANON_PUBLIC_KEY';                  // ← GANTI INI

// Inisialisasi client (CDN supabase-js harus dimuat sebelum file ini)
let db = null;
if (typeof supabase !== 'undefined') {
  db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
}

/** Cek apakah Supabase sudah dikonfigurasi dan terhubung */
function isSupabaseReady() {
  return db !== null &&
    SUPABASE_URL !== 'https://YOUR_PROJECT_ID.supabase.co' &&
    SUPABASE_KEY !== 'YOUR_ANON_PUBLIC_KEY';
}
