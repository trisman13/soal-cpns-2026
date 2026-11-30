// questions.js — Master loader & distribusi soal per sesi
// Memuat BANK_TWK, BANK_TIU, BANK_TKP dan mengembalikan
// 30 TWK + 35 TIU + 45 TKP per sesi (total 110 soal/sesi).
//
// Strategi: Random Shuffle Per-Sesi (berbasis seeded LCG)
//   Bank yang tersedia : TWK=600, TIU=700, TKP=600
//   Soal per sesi      : TWK=30,  TIU=35,  TKP=45
//   Jumlah sesi        : 30 sesi
//
//   Cara kerja:
//     1. Seluruh bank di-shuffle dengan seed unik per sesi
//     2. Ambil N soal pertama dari hasil shuffle
//     3. Shuffle lagi slice tersebut (seed berbeda) untuk acak urutan tampil
//
//   Seed TWK sesi-i : i * 7919 + 101
//   Seed TIU sesi-i : i * 6271 + 202
//   Seed TKP sesi-i : i * 5381 + 303
//   Seed urutan     : seed * 31337 + sesiId
//
//   Rata-rata overlap antar dua sesi acak:
//     TWK ~1.5 soal, TIU ~1.75 soal, TKP ~3.4 soal dari total soal/sesi
//   Sangat mirip distribusi try out CPNS nyata.

// ─── Load bank soal ──────────────────────────────────────────────────────────
if (typeof require !== 'undefined') {
  if (typeof BANK_TWK === 'undefined') { const m = require('./questions_twk.js'); if(Array.isArray(m)) { /* eslint-disable-next-line no-global-assign */ BANK_TWK = m; } }
  if (typeof BANK_TIU === 'undefined') { const m = require('./questions_tiu.js'); if(Array.isArray(m)) { /* eslint-disable-next-line no-global-assign */ BANK_TIU = m; } }
  if (typeof BANK_TKP === 'undefined') { const m = require('./questions_tkp.js'); if(Array.isArray(m)) { /* eslint-disable-next-line no-global-assign */ BANK_TKP = m; } }
}

// ─── Seeded LCG Fisher-Yates shuffle ─────────────────────────────────────────
function seededShuffle(arr, seed) {
  const a = [...arr];
  let s = seed >>> 0;
  function rand() {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 4294967296;
  }
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── Ambil N soal acak dari bank untuk satu sesi ──────────────────────────────
// 1. Shuffle seluruh bank dengan bankSeed → distribusi unik per sesi
// 2. Ambil N soal pertama
// 3. Shuffle ulang slice dengan orderSeed → urutan tampil acak
function pickRandom(bank, N, bankSeed, orderSeed) {
  const shuffled = seededShuffle(bank, bankSeed);
  const slice    = shuffled.slice(0, N);
  return seededShuffle(slice, orderSeed);
}

// ─── API publik ───────────────────────────────────────────────────────────────

// SKD Lengkap — sesiId 1–30 → 30 TWK + 35 TIU + 45 TKP (110 soal)
function getQuestionsForSesi(sesiId) {
  const twkBankSeed  = sesiId * 7919 + 101;
  const tiuBankSeed  = sesiId * 6271 + 202;
  const tkpBankSeed  = sesiId * 5381 + 303;
  const twkOrderSeed = twkBankSeed * 31337 + sesiId;
  const tiuOrderSeed = tiuBankSeed * 31337 + sesiId;
  const tkpOrderSeed = tkpBankSeed * 31337 + sesiId;

  const twk = pickRandom(BANK_TWK, 30, twkBankSeed, twkOrderSeed);
  const tiu = pickRandom(BANK_TIU, 35, tiuBankSeed, tiuOrderSeed);
  const tkp = pickRandom(BANK_TKP, 45, tkpBankSeed, tkpOrderSeed);
  return { twk, tiu, tkp };
}

// ─── Konfigurasi materi per paket latihan ────────────────────────────────────
// Null = ambil dari seluruh bank (semua materi)
// Array string = hanya ambil soal yang materi-nya ada di daftar ini
const PAKET_MATERI_CONFIG = {
  // TWK id 31–40
  31: null,  // Semua materi TWK
  32: ['Pancasila','UUD 1945','UUD NRI 1945','NKRI'],
  33: ['Bhinneka Tunggal Ika','Nasionalisme','Wawasan Nusantara'],
  34: ['Wawasan Nusantara','NKRI','Tata Negara','Otonomi Daerah'],
  35: ['Bela Negara','Nasionalisme','HAM'],
  36: ['Sejarah Perjuangan','Pancasila','Bhinneka Tunggal Ika'],
  37: ['Sistem Pemerintahan','Tata Negara','Hukum & Perundangan'],
  38: ['HAM','Hukum & Perundangan','UUD 1945','UUD NRI 1945'],
  39: ['Otonomi Daerah','Tata Negara','Sistem Pemerintahan'],
  40: null,  // Campuran semua materi TWK (level HOTS)

  // TIU id 41–50
  41: null,  // Semua materi TIU
  42: ['Sinonim','Antonim','Analogi','Analogi Kata'],
  43: ['Aritmatika','Aritmetika','Aljabar'],
  44: ['Geometri','Pengukuran'],
  45: ['Statistika','Peluang','Pemahaman Bacaan','Persentase'],
  46: ['Deret Angka','Deret Huruf'],
  47: ['Silogisme','Penalaran Logis','Logika Perbandingan','Logika Urutan'],
  48: ['Penalaran Logis','Silogisme','Logika Perbandingan'],
  49: ['Aritmatika','Aritmetika','Persentase','Aljabar'],
  50: null,  // Campuran semua materi TIU (level HOTS)

  // TKP id 51–60
  51: null,  // Semua materi TKP
  52: ['Integritas','Akuntabel','Akuntabilitas','Etika Kerja','Etika Publik','Komitmen & Disiplin'],
  53: ['Jejaring Kerja','Kolaboratif','Harmonis'],
  54: ['TIK & Digital','Teknologi & Inovasi','Inovasi'],
  55: ['Semangat Berprestasi','Inovasi','Adaptif'],
  56: ['Pengembangan Diri','Pengembangan Organisasi','Kompeten','Manajemen Diri'],
  57: ['Manajemen Diri','Adaptif','Kepemimpinan'],
  58: ['Berorientasi Pelayanan','Pelayanan Prima','Akuntabel','Akuntabilitas'],
  59: ['Jejaring Kerja','Kepemimpinan','Kolaboratif','Loyal'],
  60: null,  // Campuran semua materi TKP (level mahir)
};

// Paket TWK Only — paketId 31–40 → 30 soal acak dari BANK_TWK (filter materi jika ada)
// Paket TIU Only — paketId 41–50 → 35 soal acak dari BANK_TIU (filter materi jika ada)
// Paket TKP Only — paketId 51–60 → 45 soal acak dari BANK_TKP (filter materi jika ada)
function getQuestionsForPaket(paketId) {
  if (paketId >= 31 && paketId <= 40) {
    const slot      = paketId - 30;                       // 1–10
    const bankSeed  = slot * 8191 + 7331;
    const orderSeed = bankSeed * 31337 + slot;
    const materiFilter = PAKET_MATERI_CONFIG[paketId];
    const bank = materiFilter
      ? BANK_TWK.filter(q => materiFilter.includes(q.materi))
      : BANK_TWK;
    // Pastikan bank cukup soal, fallback ke seluruh bank jika kurang
    const src  = bank.length >= 30 ? bank : BANK_TWK;
    const twk  = pickRandom(src, Math.min(30, src.length), bankSeed, orderSeed);
    return { twk, tiu: [], tkp: [] };
  }
  if (paketId >= 41 && paketId <= 50) {
    const slot      = paketId - 40;
    const bankSeed  = slot * 7577 + 6113;
    const orderSeed = bankSeed * 31337 + slot;
    const materiFilter = PAKET_MATERI_CONFIG[paketId];
    const bank = materiFilter
      ? BANK_TIU.filter(q => materiFilter.includes(q.materi))
      : BANK_TIU;
    const src  = bank.length >= 35 ? bank : BANK_TIU;
    const tiu  = pickRandom(src, Math.min(35, src.length), bankSeed, orderSeed);
    return { twk: [], tiu, tkp: [] };
  }
  if (paketId >= 51 && paketId <= 60) {
    const slot      = paketId - 50;
    const bankSeed  = slot * 6997 + 5003;
    const orderSeed = bankSeed * 31337 + slot;
    const materiFilter = PAKET_MATERI_CONFIG[paketId];
    const bank = materiFilter
      ? BANK_TKP.filter(q => materiFilter.includes(q.materi))
      : BANK_TKP;
    const src  = bank.length >= 45 ? bank : BANK_TKP;
    const tkp  = pickRandom(src, Math.min(45, src.length), bankSeed, orderSeed);
    return { twk: [], tiu: [], tkp };
  }
  // Fallback ke SKD jika id tidak dikenal
  return getQuestionsForSesi(paketId);
}

if (typeof module !== 'undefined') module.exports = { getQuestionsForSesi, getQuestionsForPaket, seededShuffle, PAKET_MATERI_CONFIG };
