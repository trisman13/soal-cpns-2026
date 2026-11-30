// materi-data.js — Data materi SKD CPNS 2026 (EDISI LENGKAP)
// TWK: 12 sub | TIU: 10 sub | TKP: 11 sub = 33 sub-materi × 10 soal = 330 soal quiz
const MATERI_DATA = { twk: [], tiu: [], tkp: [] };

// ═══════════════════════════════════════════════════════════════════════
// TWK — TES WAWASAN KEBANGSAAN (12 Sub-Materi)
// ═══════════════════════════════════════════════════════════════════════

MATERI_DATA.twk.push({
  id:'twk-pancasila', icon:'🌟', label:'Pancasila',
  content:`
<h2>🌟 Pancasila</h2>
<p class="mc-sub">Dasar negara, ideologi, pandangan hidup, dan sumber hukum tertinggi Indonesia</p>

<h3>1. Sejarah Perumusan Pancasila</h3>
<p><strong>BPUPKI</strong> (Badan Penyelidik Usaha Persiapan Kemerdekaan Indonesia) dibentuk Jepang pada <strong>29 April 1945</strong>, diketuai <strong>Dr. KRT Radjiman Wedyodiningrat</strong>. Sidang pertama 29 Mei – 1 Juni 1945 membahas dasar negara.</p>
<table class="tbl"><thead><tr><th>Tokoh</th><th>Tanggal</th><th>Usulan Dasar Negara</th></tr></thead><tbody>
<tr><td><strong>Moh. Yamin</strong></td><td>29 Mei 1945</td><td>Peri kebangsaan, peri kemanusiaan, peri ketuhanan, peri kerakyatan, kesejahteraan rakyat</td></tr>
<tr><td><strong>Soepomo</strong></td><td>31 Mei 1945</td><td>Teori integralistik (negara persatuan organis)</td></tr>
<tr><td><strong>Ir. Soekarno</strong></td><td>1 Juni 1945</td><td>Nasionalisme, Internasionalisme, Demokrasi, Keadilan Sosial, Ketuhanan — pertama menyebut <em>"Pancasila"</em></td></tr>
</tbody></table>

<div class="hl"><strong>📅 Tanggal Kunci Pancasila:</strong><br>
• <strong>1 Juni 1945</strong> = Hari Lahir Pancasila (Perpres No. 24/2016)<br>
• <strong>22 Juni 1945</strong> = Piagam Jakarta — Panitia Sembilan menambahkan 7 kata tentang syariat Islam<br>
• <strong>18 Agustus 1945</strong> = PPKI mengesahkan Pancasila; 7 kata dihapus demi persatuan bangsa</div>

<h3>2. Rumusan Resmi Pancasila (Pembukaan UUD 1945, Alinea IV)</h3>
<ol>
<li>Ketuhanan Yang Maha Esa</li>
<li>Kemanusiaan yang Adil dan Beradab</li>
<li>Persatuan Indonesia</li>
<li>Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan</li>
<li>Keadilan Sosial bagi Seluruh Rakyat Indonesia</li>
</ol>

<h3>3. Kedudukan dan Fungsi Pancasila</h3>
<table class="tbl"><thead><tr><th>Fungsi</th><th>Penjelasan</th></tr></thead><tbody>
<tr><td><strong>Dasar Negara (Grundnorm)</strong></td><td>Sumber dari segala sumber hukum nasional; semua UU tak boleh bertentangan</td></tr>
<tr><td><strong>Pandangan Hidup (Weltanschauung)</strong></td><td>Pedoman nilai dalam kehidupan sehari-hari bangsa Indonesia</td></tr>
<tr><td><strong>Ideologi Nasional</strong></td><td>Sistem nilai dan cita-cita kolektif bangsa yang memandu kebijakan</td></tr>
<tr><td><strong>Kepribadian Bangsa</strong></td><td>Jati diri yang membedakan Indonesia dari bangsa lain</td></tr>
<tr><td><strong>Perjanjian Luhur</strong></td><td>Kesepakatan founding fathers yang mengikat seluruh generasi</td></tr>
<tr><td><strong>Pemersatu Bangsa</strong></td><td>Pengikat keberagaman suku, agama, ras, adat-budaya</td></tr>
</tbody></table>

<h3>4. Hubungan Antar Sila — Hierarkis-Piramidal</h3>
<p>Sila ke-1 menjadi fondasi spiritual yang mendasari sila ke-2 s.d. ke-5. Setiap sila tidak terpisah.</p>
<table class="tbl"><thead><tr><th>Sila</th><th>Nilai Utama</th><th>Lambang</th><th>Butir</th></tr></thead><tbody>
<tr><td>1 — Ketuhanan YME</td><td>Religiusitas, toleransi antarumat</td><td>Bintang emas</td><td>7</td></tr>
<tr><td>2 — Kemanusiaan</td><td>HAM, persamaan derajat, non-diskriminasi</td><td>Rantai emas</td><td>10</td></tr>
<tr><td>3 — Persatuan</td><td>Nasionalisme, cinta tanah air</td><td>Pohon beringin</td><td>7</td></tr>
<tr><td>4 — Kerakyatan</td><td>Demokrasi, musyawarah mufakat</td><td>Kepala banteng</td><td>10</td></tr>
<tr><td>5 — Keadilan Sosial</td><td>Pemerataan, gotong royong</td><td>Padi dan kapas</td><td>11</td></tr>
</tbody></table>
<div class="hl"><strong>Total: 45 butir pengamalan</strong> (TAP MPR No. I/MPR/2003)</div>

<h3>5. Pancasila sebagai Ideologi Terbuka</h3>
<div class="info"><strong>Tiga Level Nilai Pancasila:</strong><br>
① <strong>Nilai Dasar</strong> — abstrak, universal, permanen (5 sila itu sendiri). Tidak dapat diubah.<br>
② <strong>Nilai Instrumental</strong> — penjabaran operasional berupa UU, PP, kebijakan. Dapat berubah.<br>
③ <strong>Nilai Praksis</strong> — pengamalan nyata dalam kehidupan sehari-hari. Sangat dinamis.</div>

<h3>6. Panitia Sembilan dan Piagam Jakarta</h3>
<p>Dibentuk dari Panitia Kecil BPUPKI (9 orang): Soekarno, Hatta, A.A. Maramis, Abikusno, A.K. Muzakir, H.A. Salim, A. Soebardjo, Wachid Hasjim, Moh. Yamin. Menghasilkan <strong>Piagam Jakarta</strong> yang menjadi cikal bakal Pembukaan UUD 1945.</p>

<h3>7. Ancaman terhadap Pancasila</h3>
<ul>
<li><strong>Radikalisme & Terorisme</strong>: menolak Pancasila sebagai dasar negara</li>
<li><strong>Komunisme</strong>: bertentangan dengan sila ke-1 (negasi agama) dan sila ke-5</li>
<li><strong>Separatisme</strong>: bertentangan dengan sila ke-3 (memecah persatuan)</li>
<li><strong>Liberalisme ekstrem</strong>: bertentangan dengan sila ke-5 (ketidakadilan sosial)</li>
</ul>

<h3>8. BPIP — Badan Pembinaan Ideologi Pancasila</h3>
<p>Dibentuk berdasarkan <strong>Perpres No. 7 Tahun 2018</strong>. Tugas: merumuskan arah kebijakan pembinaan ideologi Pancasila, mengoordinasikan pemasyarakatan, dan memberikan rekomendasi kebijakan kepada Presiden.</p>

<h3>9. Pancasila dalam Praktik ASN</h3>
<ul>
<li><strong>Sila 1</strong> → Menjamin kebebasan beragama; tidak diskriminatif atas dasar agama</li>
<li><strong>Sila 2</strong> → Melayani tanpa memandang suku/ras/gender/status sosial</li>
<li><strong>Sila 3</strong> → Mendahulukan kepentingan bangsa di atas golongan dan partai</li>
<li><strong>Sila 4</strong> → Mengambil keputusan melalui musyawarah; menghormati hasil</li>
<li><strong>Sila 5</strong> → Distribusi layanan yang adil dan merata hingga ke pelosok</li>
</ul>`,
  quiz:[
    {q:'Tanggal berapa Ir. Soekarno pertama kali menyebut nama "Pancasila" sebagai dasar negara?',opts:['29 Mei 1945','31 Mei 1945','1 Juni 1945','22 Juni 1945','18 Agustus 1945'],ans:2,discuss:'1 Juni 1945: Soekarno pertama kali menyebut nama "Pancasila" dalam sidang BPUPKI. Tanggal ini diperingati sebagai Hari Lahir Pancasila berdasarkan Perpres No. 24/2016.'},
    {q:'Rumusan Pancasila yang sah secara konstitusional tercantum dalam ...',opts:['Piagam Jakarta 22 Juni 1945','Pidato Soekarno 1 Juni 1945','Pembukaan UUD NRI 1945 Alinea IV','TAP MPR No. XVIII/MPR/1998','Dekrit Presiden 5 Juli 1959'],ans:2,discuss:'Rumusan resmi dan sah konstitusional hanya yang ada dalam Pembukaan UUD 1945 Alinea IV, bukan Piagam Jakarta (ada 7 kata yang dihapus) maupun pidato Soekarno.'},
    {q:'Alasan tujuh kata dalam Piagam Jakarta dihapus pada 18 Agustus 1945 adalah ...',opts:['Permintaan Jepang','Usulan Ir. Soekarno secara sepihak','Demi menjaga persatuan karena keberatan dari tokoh Indonesia Timur non-Muslim','Tidak ada alasan yang jelas','Karena dianggap bertentangan dengan Islam'],ans:2,discuss:'Mohammad Hatta menerima masukan dari tokoh Protestan dan Katolik Indonesia Timur yang khawatir 7 kata tersebut mendiskriminasi mereka. Demi persatuan, 7 kata dihapus.'},
    {q:'Total butir pengamalan Pancasila dalam TAP MPR No. I/MPR/2003 adalah ...',opts:['36 butir','40 butir','45 butir','50 butir','55 butir'],ans:2,discuss:'45 butir: sila 1 = 7, sila 2 = 10, sila 3 = 7, sila 4 = 10, sila 5 = 11 butir.'},
    {q:'Pancasila sebagai "Ideologi Terbuka" berarti ...',opts:['Nilai-nilai Pancasila bisa diubah sewaktu-waktu','Semua ideologi asing boleh masuk menggantikan Pancasila','Dapat menyesuaikan diri dengan perkembangan zaman tanpa mengubah nilai dasarnya','Pancasila terbuka untuk dikritik secara bebas','Tidak memiliki nilai yang tetap'],ans:2,discuss:'Ideologi terbuka = nilai instrumental dan praktisnya dapat berkembang sesuai zaman, tapi nilai dasar (5 sila) bersifat permanen dan tidak dapat diubah.'},
    {q:'Lembaga yang bertugas membina ideologi Pancasila berdasarkan Perpres No. 7 Tahun 2018 adalah ...',opts:['Kemendagri','MPR RI','BPIP (Badan Pembinaan Ideologi Pancasila)','Lemhannas','Bawaslu'],ans:2,discuss:'BPIP (Badan Pembinaan Ideologi Pancasila) dibentuk berdasarkan Perpres No. 7 Tahun 2018 untuk merumuskan, mengoordinasikan, dan memasyarakatkan Pancasila.'},
    {q:'Panitia Sembilan yang merumuskan Piagam Jakarta terdiri dari tokoh-tokoh berikut, KECUALI ...',opts:['Ir. Soekarno','Drs. Mohammad Hatta','Mr. A.A. Maramis','Dr. KRT Radjiman Wedyodiningrat','Mr. Ahmad Soebardjo'],ans:3,discuss:'Dr. Radjiman adalah Ketua BPUPKI, bukan anggota Panitia Sembilan. Panitia Sembilan: Soekarno, Hatta, Maramis, Abikusno, Muzakir, H.A. Salim, Soebardjo, Wachid Hasjim, Moh. Yamin.'},
    {q:'Hubungan antar sila Pancasila bersifat hierarkis-piramidal berarti ...',opts:['Sila ke-5 paling penting','Sila ke-1 menjadi fondasi yang mendasari dan menjiwai sila ke-2 sampai ke-5','Sila-sila dapat ditukar urutannya','Setiap sila berdiri sendiri','Sila ke-3 menjadi inti seluruh Pancasila'],ans:1,discuss:'Hierarkis-piramidal = sila ke-1 (Ketuhanan YME) menjadi landasan spiritual yang mendasari sila ke-2 s.d. ke-5 secara berurutan dan organis — tidak terpisahkan.'},
    {q:'Ketika ASN menolak suap dari kontraktor dan melaporkannya ke KPK, ia mengamalkan Pancasila sila ke- ...',opts:['1','2','3','4','5'],ans:3,discuss:'Menolak suap mencerminkan sila ke-4 (Kerakyatan) dan sila ke-5 (Keadilan Sosial) — menjaga keuangan negara untuk keadilan rakyat, namun lebih tepat ke sila ke-4 tentang tanggung jawab dan ke sila ke-5 tentang keadilan sosial. Jawaban paling tepat sila ke-5 (mencegah korupsi = menjaga keadilan sosial).'},
    {q:'Nilai instrumental Pancasila adalah nilai yang bersifat ...',opts:['Abstrak, universal, dan permanen seperti 5 sila itu sendiri','Penjabaran operasional dalam UU, PP, dan kebijakan yang dapat berubah sesuai kebutuhan','Pengamalan nyata dalam kehidupan sehari-hari yang sangat dinamis','Hanya berlaku di lingkungan pemerintahan','Tidak dapat diubah dalam kondisi apapun'],ans:1,discuss:'Nilai instrumental = penjabaran Pancasila ke dalam UU, PP, Perpres, dan kebijakan — dapat berubah sesuai perkembangan zaman, berbeda dari nilai dasar yang permanen.'}
  ]
});

// ─── TWK 2: UUD NRI 1945 ───────────────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-uud', icon:'📜', label:'UUD NRI 1945',
  content:`
<h2>📜 UUD NRI 1945</h2>
<p class="mc-sub">Konstitusi dasar Negara Kesatuan Republik Indonesia — sistematika, amandemen, dan pasal-pasal kunci</p>

<h3>1. Sistematika UUD 1945 Pasca Amandemen</h3>
<table class="tbl"><thead><tr><th>Bagian</th><th>Isi</th><th>Keterangan</th></tr></thead><tbody>
<tr><td><strong>Pembukaan</strong></td><td>4 alinea</td><td>Tidak dapat diubah — memuat Pancasila & tujuan negara</td></tr>
<tr><td><strong>Batang Tubuh</strong></td><td>21 bab, 73 pasal</td><td>Pasca 4× amandemen (1999, 2000, 2001, 2002)</td></tr>
<tr><td><strong>Aturan Peralihan</strong></td><td>3 pasal</td><td>Mengatur masa transisi</td></tr>
<tr><td><strong>Aturan Tambahan</strong></td><td>2 pasal</td><td>MPR wajib tinjau UUD dalam 5 tahun</td></tr>
</tbody></table>
<div class="hl"><strong>Makna 4 Alinea Pembukaan:</strong><br>
I: Kemerdekaan adalah hak segala bangsa → dasar antikolonialisme<br>
II: Perjuangan bangsa Indonesia → pengakuan historis<br>
III: Pernyataan kemerdekaan — atas berkat rahmat Allah Yang Maha Kuasa<br>
IV: Tujuan negara, Pancasila, bentuk negara, dan UUD</div>

<h3>2. Pasal-Pasal Kunci UUD 1945</h3>
<table class="tbl"><thead><tr><th>Pasal</th><th>Isi Pokok</th></tr></thead><tbody>
<tr><td><strong>1(1)</strong></td><td>NKRI: negara kesatuan berbentuk republik — tidak dapat diubah</td></tr>
<tr><td><strong>1(2)</strong></td><td>Kedaulatan di tangan rakyat menurut UUD — demokrasi konstitusional</td></tr>
<tr><td><strong>1(3)</strong></td><td>Indonesia adalah negara hukum (ditambahkan amandemen III)</td></tr>
<tr><td><strong>7</strong></td><td>Presiden 5 tahun, maks. 2 periode berturut-turut</td></tr>
<tr><td><strong>7C</strong></td><td>Presiden tidak dapat membubarkan DPR</td></tr>
<tr><td><strong>14(1)</strong></td><td>Grasi & rehabilitasi → pertimbangan Mahkamah Agung</td></tr>
<tr><td><strong>14(2)</strong></td><td>Amnesti & abolisi → pertimbangan DPR</td></tr>
<tr><td><strong>23E</strong></td><td>BPK periksa keuangan negara secara bebas dan mandiri</td></tr>
<tr><td><strong>24C</strong></td><td>MK: 4 kewenangan + 1 kewajiban</td></tr>
<tr><td><strong>28I(1)</strong></td><td>Hak non-derogable — tidak dapat dikurangi dalam kondisi apapun</td></tr>
<tr><td><strong>31(4)</strong></td><td>Anggaran pendidikan minimal 20% APBN/APBD</td></tr>
<tr><td><strong>33(3)</strong></td><td>SDA dikuasai negara untuk kemakmuran rakyat sebesar-besarnya</td></tr>
<tr><td><strong>37</strong></td><td>Proses amandemen: 1/3 usul → 2/3 hadiri → 50%+1 setuju</td></tr>
</tbody></table>

<h3>3. Lembaga Negara Pasca Amandemen</h3>
<table class="tbl"><thead><tr><th>Lembaga</th><th>Pasal</th><th>Fungsi Utama</th></tr></thead><tbody>
<tr><td><strong>MPR</strong></td><td>2–3</td><td>Ubah/tetapkan UUD, lantik Presiden, berhentikan Presiden dalam proses impeachment</td></tr>
<tr><td><strong>DPR</strong></td><td>19–22B</td><td>Legislasi (3 fungsi), anggaran, dan pengawasan pemerintah</td></tr>
<tr><td><strong>DPD</strong></td><td>22C–22D</td><td>Mewakili daerah, legislasi terbatas (bidang daerah)</td></tr>
<tr><td><strong>Presiden</strong></td><td>4–16</td><td>Kepala negara sekaligus kepala pemerintahan</td></tr>
<tr><td><strong>MA</strong></td><td>24A</td><td>Peradilan tertinggi, kasasi, judicial review PP ke bawah</td></tr>
<tr><td><strong>MK</strong></td><td>24C</td><td>Judicial review UU, sengketa kewenangan, pembubaran parpol, PHPU Presiden, dan sengketa pilkada (via UU)</td></tr>
<tr><td><strong>KY</strong></td><td>24B</td><td>Usulkan calon hakim agung, awasi martabat hakim</td></tr>
<tr><td><strong>BPK</strong></td><td>23E–23G</td><td>Audit keuangan negara bebas dan mandiri, 9 anggota</td></tr>
</tbody></table>

<h3>4. Hak Non-Derogable (Pasal 28I ayat 1)</h3>
<p>Hak-hak yang tidak dapat dikurangi dalam keadaan apapun, termasuk perang atau bencana:</p>
<div class="info">① Hak untuk hidup &nbsp;② Hak tidak disiksa &nbsp;③ Hak kemerdekaan pikiran dan hati nurani<br>
④ Hak beragama &nbsp;⑤ Hak tidak diperbudak &nbsp;⑥ Hak diakui sebagai pribadi di hadapan hukum<br>
⑦ Hak tidak dituntut atas dasar hukum retroaktif (berlaku surut)</div>

<h3>5. 4 Kewenangan Mahkamah Konstitusi</h3>
<div class="info">
① <strong>Judicial review UU</strong> terhadap UUD 1945<br>
② <strong>Memutus sengketa kewenangan</strong> lembaga negara yang kewenangannya diberikan UUD<br>
③ <strong>Memutus pembubaran partai politik</strong><br>
④ <strong>Memutus PHPU</strong> (Perselisihan Hasil Pemilihan Umum Presiden/Wapres & legislatif)<br>
+ <strong>1 Kewajiban:</strong> Memutus pendapat DPR terkait pelanggaran hukum Presiden (pra-impeachment)
</div>

<h3>6. Checks and Balances</h3>
<ul>
<li>Presiden tidak dapat membubarkan DPR (Pasal 7C)</li>
<li>DPR tidak dapat menjatuhkan Presiden langsung — harus melalui MK → MPR</li>
<li>MK mengawasi konstitusionalitas UU yang dibuat DPR + Presiden</li>
<li>KY mengawasi perilaku hakim MA (Pasal 24A(3))</li>
<li>BPK mengaudit semua lembaga negara secara independen</li>
</ul>

<h3>7. Tujuan Negara (Pembukaan Alinea IV)</h3>
<div class="hl">
① Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia<br>
② Memajukan kesejahteraan umum<br>
③ Mencerdaskan kehidupan bangsa<br>
④ Ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial
</div>

<h3>8. Amandemen UUD 1945 (1999–2002)</h3>
<table class="tbl"><thead><tr><th>Amandemen</th><th>Tahun</th><th>Perubahan Utama</th></tr></thead><tbody>
<tr><td><strong>I</strong></td><td>1999</td><td>Pembatasan kekuasaan Presiden (pasal 5–15); DPR diperkuat</td></tr>
<tr><td><strong>II</strong></td><td>2000</td><td>Pemerintahan daerah, DPR, HAM (Bab XA)</td></tr>
<tr><td><strong>III</strong></td><td>2001</td><td>Pemilu presiden langsung, MK, KY, BPK diperkuat</td></tr>
<tr><td><strong>IV</strong></td><td>2002</td><td>DPD, pendidikan, perekonomian, APBN, MPR (tidak ada Utusan Golongan)</td></tr>
</tbody></table>`,
  quiz:[
    {q:'Pasal dalam UUD 1945 yang menegaskan "Negara Indonesia adalah negara hukum" adalah ...',opts:['Pasal 1 ayat (1)','Pasal 1 ayat (2)','Pasal 1 ayat (3)','Pasal 2 ayat (1)','Pasal 3'],ans:2,discuss:'Pasal 1 ayat (3): "Negara Indonesia adalah negara hukum." — ditambahkan dalam Amandemen III tahun 2001.'},
    {q:'Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan ...',opts:['DPR','MPR','Mahkamah Agung','Mahkamah Konstitusi','Komisi Yudisial'],ans:2,discuss:'Pasal 14(1): grasi & rehabilitasi → pertimbangan MA. Pasal 14(2): amnesti & abolisi → pertimbangan DPR — keduanya berbeda.'},
    {q:'Kewenangan yang TIDAK dimiliki Mahkamah Konstitusi berdasarkan Pasal 24C UUD 1945 adalah ...',opts:['Menguji UU terhadap UUD','Memutus sengketa kewenangan lembaga','Memutus pembubaran parpol','Menguji Peraturan Pemerintah terhadap UU','Memutus PHPU Presiden'],ans:3,discuss:'Menguji PP terhadap UU adalah kewenangan MA (Mahkamah Agung), bukan MK. MK hanya menguji UU terhadap UUD 1945.'},
    {q:'Proses amandemen UUD 1945: putusan perubahan ditetapkan oleh ...',opts:['1/3 anggota MPR','2/3 anggota MPR yang hadir','50%+1 dari seluruh anggota MPR yang hadir','Semua anggota MPR bulat','2/3 dari seluruh anggota MPR'],ans:2,discuss:'Pasal 37: dihadiri minimal 2/3 anggota MPR, putusan dengan dukungan 50%+1 dari seluruh anggota MPR yang hadir.'},
    {q:'Anggaran pendidikan minimal dari APBN berdasarkan Pasal 31 ayat (4) UUD 1945 adalah ...',opts:['10%','15%','20%','25%','30%'],ans:2,discuss:'Pasal 31(4): negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD untuk memenuhi kebutuhan penyelenggaraan pendidikan nasional.'},
    {q:'Hak yang termasuk dalam hak non-derogable (tidak dapat dikurangi dalam kondisi apapun) adalah ...',opts:['Hak berkumpul dan berserikat','Hak mendapat pendidikan','Hak untuk hidup','Hak atas informasi','Hak memilih dan dipilih'],ans:2,discuss:'Hak non-derogable (Pasal 28I(1)) mencakup: hak hidup, tidak disiksa, kemerdekaan pikiran, beragama, tidak diperbudak, diakui di hadapan hukum, dan tidak dituntut retroaktif.'},
    {q:'Makna Pembukaan UUD 1945 Alinea I "kemerdekaan itu ialah hak segala bangsa" adalah ...',opts:['Semua orang berhak merdeka secara pribadi','Indonesia hanya merdeka untuk warganya','Dasar antikolonialisme — penjajahan di atas dunia harus dihapuskan','Hanya berlaku saat kemerdekaan 1945','Kemerdekaan adalah pemberian Jepang'],ans:2,discuss:'Alinea I adalah pernyataan antikolonialisme yang bersifat universal — kemerdekaan adalah hak segala bangsa di dunia, sehingga penjajahan harus dihapuskan.'},
    {q:'Amandemen UUD 1945 yang memperkenalkan pemilihan presiden secara langsung oleh rakyat adalah ...',opts:['Amandemen I (1999)','Amandemen II (2000)','Amandemen III (2001)','Amandemen IV (2002)','Belum ada amandemen'],ans:2,discuss:'Amandemen III (2001) memperkenalkan pemilu presiden langsung (Pasal 6A), pembentukan MK, KY, dan penguatan BPK.'},
    {q:'Pasal yang mengatur bahwa SDA dikuasai negara dan dipergunakan sebesar-besarnya untuk kemakmuran rakyat adalah ...',opts:['Pasal 27','Pasal 31','Pasal 33 ayat (3)','Pasal 34','Pasal 23'],ans:2,discuss:'Pasal 33(3): "Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat."'},
    {q:'Lembaga yang bertugas mengusulkan pengangkatan calon hakim agung dan menjaga martabat hakim adalah ...',opts:['MPR','Mahkamah Konstitusi','Komisi Yudisial','Mahkamah Agung','Kejaksaan Agung'],ans:2,discuss:'Komisi Yudisial (KY) berdasarkan Pasal 24B UUD 1945 bersifat mandiri, berwenang mengusulkan pengangkatan hakim agung dan menjaga/menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.'}
  ]
});

// ─── TWK 3: Bhinneka Tunggal Ika ─────────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-bhinneka', icon:'🕊️', label:'Bhinneka Tunggal Ika',
  content:`
<h2>🕊️ Bhinneka Tunggal Ika</h2>
<p class="mc-sub">Semboyan negara: persatuan dalam keberagaman — asal-usul, makna, dan implementasi</p>

<h3>1. Asal-Usul Semboyan</h3>
<p>Semboyan <em>"Bhinneka Tunggal Ika"</em> berasal dari <strong>Kakawin Sutasoma</strong> karya <strong>Mpu Tantular</strong> pada abad ke-14, masa Kerajaan <strong>Majapahit</strong> di bawah Raja Hayam Wuruk dan Mahapatih Gajah Mada.</p>
<div class="hl">
<strong>Kutipan lengkap:</strong> <em>"Bhinnêka tunggal ika tan hana dharma mangrwa"</em><br>
<strong>Artinya:</strong> "Berbeda-beda tetapi tetap satu, tidak ada kebenaran yang mendua."<br>
<strong>Konteks asli:</strong> kerukunan antara agama Hindu (Siwa) dan Buddha di Majapahit.
</div>
<table class="tbl"><thead><tr><th>Instrumen Hukum</th><th>Ketentuan</th></tr></thead><tbody>
<tr><td>PP No. 66 Tahun 1951</td><td>Menetapkan lambang negara termasuk semboyan Bhinneka Tunggal Ika</td></tr>
<tr><td>UU No. 24 Tahun 2009</td><td>Bendera, Bahasa, Lambang Negara, dan Lagu Kebangsaan</td></tr>
</tbody></table>
<p><strong>Letak semboyan:</strong> tertulis pada <strong>pita putih</strong> yang dicengkeram kedua cakar Garuda Pancasila.</p>

<h3>2. Dimensi Keberagaman Indonesia</h3>
<table class="tbl"><thead><tr><th>Dimensi</th><th>Fakta</th><th>Tantangan</th></tr></thead><tbody>
<tr><td>Bahasa daerah</td><td>Lebih dari 700 bahasa</td><td>Pemeliharaan bahasa daerah vs homogenisasi</td></tr>
<tr><td>Suku bangsa</td><td>Lebih dari 1.300 suku</td><td>Potensi etnosentrisme</td></tr>
<tr><td>Agama yang diakui negara</td><td>6 agama (Islam, Kristen, Katolik, Hindu, Buddha, Konghucu)</td><td>Kerukunan antaragama</td></tr>
<tr><td>Provinsi</td><td>38 provinsi (2022)</td><td>Disparitas pembangunan antar daerah</td></tr>
<tr><td>Pulau yang dihuni</td><td>Lebih dari 6.000 pulau</td><td>Konektivitas, pemerataan layanan</td></tr>
</tbody></table>

<h3>3. Toleransi Aktif vs Pasif</h3>
<div class="info"><strong>Toleransi Pasif:</strong> membiarkan perbedaan ada tanpa interaksi — "biarkan mereka begitu, asal tidak ganggu kita."<br><br>
<strong>Toleransi Aktif:</strong> secara proaktif menghargai, memahami, dan berinteraksi positif dengan perbedaan — membangun jembatan pemahaman lintas budaya dan agama.</div>

<h3>4. Ancaman terhadap Bhinneka Tunggal Ika</h3>
<div class="info">
<strong>Ancaman Internal:</strong><br>
• Eksklusivisme — menganggap suku/agama sendiri paling benar/unggul<br>
• Chauvinisme — merasa bangsa sendiri superior, merendahkan bangsa lain<br>
• Separatisme — upaya memisahkan diri dari NKRI<br>
• Radikalisme — ideologi yang menolak Pancasila sebagai dasar negara<br>
• Konten SARA di media sosial — hoaks dan kebencian<br><br>
<strong>Ancaman Eksternal:</strong><br>
• Proxy war — pihak asing memecah belah melalui agen dalam negeri
</div>

<h3>5. Instrumen Kerukunan Nasional</h3>
<table class="tbl"><thead><tr><th>Instrumen</th><th>Dasar Hukum</th><th>Fungsi</th></tr></thead><tbody>
<tr><td>FKUB</td><td>Perber Mendagri-Menag</td><td>Forum Kerukunan Umat Beragama di daerah</td></tr>
<tr><td>UU No. 40/2008</td><td>UU</td><td>Penghapusan diskriminasi ras dan etnis</td></tr>
<tr><td>UU No. 7/2012</td><td>UU</td><td>Penanganan konflik sosial</td></tr>
<tr><td>Perpres No. 7/2021</td><td>Perpres</td><td>Rencana Aksi Nasional Pencegahan Ekstremisme</td></tr>
</tbody></table>

<h3>6. Keberagaman sebagai Modal Sosial</h3>
<p>Keberagaman yang dikelola dengan baik menjadi modal sosial: kreativitas tinggi (berbagai sudut pandang → inovasi), ketahanan budaya, dan daya saing internasional. Kearifan lokal tiap daerah menjadi sumber solusi yang khas Indonesia.</p>

<h3>7. Implementasi bagi ASN</h3>
<ul>
<li>Melayani semua warga tanpa diskriminasi SARA</li>
<li>Menggunakan bahasa yang inklusif dan menghormati budaya lokal</li>
<li>Menjadi teladan toleransi aktif di lingkungan kerja dan masyarakat</li>
<li>Tidak menyebarkan konten SARA meski "sekadar lelucon"</li>
<li>Memahami kearifan lokal dalam pelaksanaan program pemerintah</li>
</ul>`,
  quiz:[
    {q:'Kakawin Sutasoma yang memuat semboyan Bhinneka Tunggal Ika ditulis pada masa kerajaan ...',opts:['Sriwijaya','Singasari','Kediri','Majapahit','Mataram Kuno'],ans:3,discuss:'Kakawin Sutasoma ditulis Mpu Tantular pada masa Majapahit abad ke-14, pada zaman Raja Hayam Wuruk dan Mahapatih Gajah Mada.'},
    {q:'Makna terdalam semboyan "Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa" adalah ...',opts:['Bersatu kita teguh bercerai kita runtuh','Berbeda-beda tetapi tetap satu, tidak ada kebenaran yang mendua','Dari Sabang sampai Merauke satu Indonesia','Perbedaan adalah rahmat Tuhan','Keberagaman adalah kekuatan bangsa'],ans:1,discuss:'Terjemahan harfiah: berbeda-beda tetapi tetap satu, tidak ada dharma/kebenaran yang mendua — merujuk pada kerukunan Hindu-Buddha dalam konteks asli Majapahit.'},
    {q:'Toleransi aktif berbeda dari toleransi pasif karena toleransi aktif ...',opts:['Hanya membiarkan perbedaan ada tanpa interaksi','Mewajibkan semua kelompok beradaptasi menjadi sama','Secara proaktif menghargai dan berinteraksi positif dengan perbedaan','Hanya berlaku untuk perbedaan agama','Menghilangkan perbedaan melalui asimilasi'],ans:2,discuss:'Toleransi aktif = secara proaktif menghargai, memahami, dan berinteraksi positif dengan perbedaan, bukan sekadar membiarkan perbedaan ada (toleransi pasif).'},
    {q:'UU yang melarang diskriminasi ras dan etnis di Indonesia adalah ...',opts:['UU No. 7/1984','UU No. 40/2008','UU No. 11/2008','UU No. 39/1999','UU No. 24/2009'],ans:1,discuss:'UU No. 40 Tahun 2008 tentang Penghapusan Diskriminasi Ras dan Etnis mengatur larangan dan sanksi terhadap diskriminasi berbasis ras dan etnis.'},
    {q:'Perilaku ASN yang BERTENTANGAN dengan nilai Bhinneka Tunggal Ika adalah ...',opts:['Melayani semua warga tanpa memandang suku','Menghormati ritual agama rekan kerja yang berbeda','Menolak melayani warga dari agama berbeda','Menggunakan bahasa daerah setempat saat berkoordinasi','Mempelajari budaya lokal wilayah penugasan'],ans:2,discuss:'Menolak melayani berdasarkan perbedaan agama adalah bentuk diskriminasi langsung yang bertentangan dengan nilai Bhinneka Tunggal Ika dan kewajiban ASN sebagai pelayan publik.'},
    {q:'Semboyan Bhinneka Tunggal Ika dalam lambang negara Garuda Pancasila terletak pada ...',opts:['Perisai di dada Garuda','Kepala Garuda','Pita putih yang dicengkeram kedua cakar Garuda','Sayap kanan Garuda','Bagian bawah lambang'],ans:2,discuss:'Semboyan Bhinneka Tunggal Ika tertulis pada pita putih yang dicengkeram kedua cakar Garuda Pancasila.'},
    {q:'Indonesia secara resmi mengakui berapa agama dalam kebijakan negara?',opts:['4','5','6','7','8'],ans:2,discuss:'6 agama yang diakui negara: Islam, Kristen Protestan, Katolik, Hindu, Buddha, dan Konghucu (sejak Perpres No. 1/1965 ditambah Konghucu pada era reformasi).'},
    {q:'Lembaga di tingkat daerah yang berfungsi memupuk kerukunan antar umat beragama disebut ...',opts:['MUI','KWI','FKUB','Walubi','Parisada'],ans:2,discuss:'FKUB (Forum Kerukunan Umat Beragama) adalah lembaga di tingkat provinsi/kabupaten/kota yang berfungsi memupuk kerukunan antar umat beragama secara lintas agama.'},
    {q:'Ancaman yang disebut "proxy war" terkait Bhinneka Tunggal Ika merujuk pada ...',opts:['Perang antar suku di pedalaman','Pihak asing memecah belah persatuan Indonesia melalui agen dalam negeri','Bencana alam yang menghancurkan infrastruktur','Persaingan ekonomi antar daerah','Konflik antara pusat dan daerah'],ans:1,discuss:'Proxy war = pihak asing (negara atau kelompok) yang menggunakan agen/konflik dalam negeri untuk melemahkan persatuan dan kedaulatan suatu bangsa, tanpa konfrontasi langsung.'},
    {q:'Jumlah suku bangsa di Indonesia diperkirakan mencapai ...',opts:['Lebih dari 300 suku','Lebih dari 500 suku','Lebih dari 1.300 suku','Lebih dari 2.000 suku','Lebih dari 100 suku'],ans:2,discuss:'Indonesia memiliki lebih dari 1.300 suku bangsa yang tersebar di seluruh Nusantara, menjadikannya salah satu negara dengan keragaman etnis terbesar di dunia.'}
  ]
});

// ─── TWK 4: NKRI & Wilayah ───────────────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-nkri', icon:'🗺️', label:'NKRI & Wilayah',
  content:`
<h2>🗺️ NKRI & Wilayah</h2>
<p class="mc-sub">Kesatuan wilayah, administrasi, dan kedaulatan Indonesia</p>

<h3>1. Titik Ekstrem Wilayah NKRI</h3>
<table class="tbl"><thead><tr><th>Titik Ekstrem</th><th>Lokasi</th><th>Berbatasan</th></tr></thead><tbody>
<tr><td><strong>Paling Barat</strong></td><td>Pulau Weh/Sabang, Aceh (~95°BT)</td><td>Samudra Hindia</td></tr>
<tr><td><strong>Paling Timur</strong></td><td>Merauke, Papua Selatan (~141°BT)</td><td>Papua Nugini</td></tr>
<tr><td><strong>Paling Utara</strong></td><td>Pulau Miangas, Sulawesi Utara (~5°LU)</td><td>Filipina</td></tr>
<tr><td><strong>Paling Selatan</strong></td><td>Pulau Rote, NTT (~11°LS)</td><td>Australia (laut)</td></tr>
</tbody></table>
<div class="hl"><strong>Luas wilayah Indonesia:</strong> ±5,19 juta km² (darat + laut)<br>
<strong>Panjang garis pantai:</strong> ±95.181 km (terpanjang ke-2 di dunia)</div>

<h3>2. Batas Wilayah</h3>
<table class="tbl"><thead><tr><th>Jenis Batas</th><th>Negara / Wilayah</th><th>Pulau/Provinsi</th></tr></thead><tbody>
<tr><td><strong>Darat</strong></td><td>Malaysia</td><td>Kalimantan (1.782 km)</td></tr>
<tr><td><strong>Darat</strong></td><td>Papua Nugini</td><td>Papua (736 km)</td></tr>
<tr><td><strong>Darat</strong></td><td>Timor Leste</td><td>Pulau Timor dan Pulau Atauro</td></tr>
<tr><td><strong>Laut Utara</strong></td><td>Malaysia, Singapura, Vietnam, Filipina</td><td>Selat Malaka, Laut China Selatan</td></tr>
<tr><td><strong>Laut Selatan</strong></td><td>Australia, Timor Leste</td><td>Laut Timor, Laut Arafura</td></tr>
</tbody></table>

<h3>3. Daerah Otonomi Khusus/Istimewa</h3>
<table class="tbl"><thead><tr><th>Daerah</th><th>Dasar Hukum</th><th>Kekhususan</th></tr></thead><tbody>
<tr><td><strong>Aceh</strong></td><td>UU No. 11/2006</td><td>Otonomi khusus + penerapan qanun syariat Islam</td></tr>
<tr><td><strong>Papua & Papua Barat</strong></td><td>UU No. 21/2001 jo. 2/2021</td><td>Otonomi khusus + dana Otsus 2%</td></tr>
<tr><td><strong>DKI Jakarta</strong></td><td>UU No. 29/2007 → UU No. 2/2024</td><td>Daerah Khusus setelah perpindahan IKN ke Nusantara</td></tr>
<tr><td><strong>DIY Yogyakarta</strong></td><td>UU No. 13/2012</td><td>Keistimewaan sultanat — Gubernur harus Sri Sultan HB</td></tr>
</tbody></table>

<h3>4. Pemekaran Provinsi Papua (2022)</h3>
<p>Indonesia kini memiliki <strong>38 provinsi</strong> setelah pemekaran 4 provinsi baru dari Papua:</p>
<div class="info">
① Papua Selatan (ibukota: Merauke) &nbsp;&nbsp;② Papua Tengah (ibukota: Nabire)<br>
③ Papua Pegunungan (ibukota: Jayawijaya) &nbsp;&nbsp;④ Papua Barat Daya (ibukota: Sorong)<br><br>
Ibukota baru "Nusantara" di Kab. Penajam Paser Utara, Kalimantan Timur (UU No. 3/2022)
</div>

<h3>5. Pemberontakan Mengancam NKRI</h3>
<table class="tbl"><thead><tr><th>Pemberontakan</th><th>Tahun</th><th>Lokasi</th><th>Pemimpin</th></tr></thead><tbody>
<tr><td>PKI Madiun</td><td>1948</td><td>Jawa Timur</td><td>Muso, Amir Sjarifuddin</td></tr>
<tr><td>DI/TII</td><td>1949–1962</td><td>Jawa Barat</td><td>Kartosuwiryo</td></tr>
<tr><td>PRRI/Permesta</td><td>1958–1961</td><td>Sumatera & Sulawesi</td><td>Simbolon, Ventje Sumual</td></tr>
<tr><td>G30S/PKI</td><td>1965</td><td>Jakarta</td><td>D.N. Aidit</td></tr>
</tbody></table>

<h3>6. Prinsip NKRI vs Negara Federal</h3>
<table class="tbl"><thead><tr><th>Aspek</th><th>Negara Kesatuan (NKRI)</th><th>Negara Federal</th></tr></thead><tbody>
<tr><td>Kedaulatan</td><td>Tunggal, di tangan pemerintah pusat</td><td>Dibagi antara pusat dan negara bagian</td></tr>
<tr><td>Pemerintah daerah</td><td>Dibentuk pusat, diberi otonomi</td><td>Negara bagian punya konstitusi sendiri</td></tr>
<tr><td>UU</td><td>Satu sistem hukum nasional</td><td>Hukum federal + hukum negara bagian</td></tr>
<tr><td>Contoh</td><td>Indonesia, Prancis, Jepang</td><td>AS, Jerman, Australia</td></tr>
</tbody></table>`,
  quiz:[
    {q:'Ibukota baru Indonesia yang menggantikan Jakarta secara resmi bernama ...',opts:['Palangkaraya','Samarinda','Nusantara','Balikpapan','Penajam'],ans:2,discuss:'Ibukota baru resmi bernama "Nusantara", berlokasi di Kab. Penajam Paser Utara, Kalimantan Timur — ditetapkan UU No. 3/2022.'},
    {q:'Indonesia saat ini memiliki berapa provinsi?',opts:['33','34','36','38','40'],ans:3,discuss:'38 provinsi — setelah pemekaran 4 provinsi baru di Papua (Papua Selatan, Papua Tengah, Papua Pegunungan, Papua Barat Daya) tahun 2022.'},
    {q:'Titik paling utara wilayah Indonesia adalah ...',opts:['Sabang, Aceh','Pulau Miangas, Sulawesi Utara','Kepulauan Natuna','Pulau Rote','Merauke'],ans:1,discuss:'Pulau Miangas (Sulawesi Utara) adalah titik paling utara Indonesia, berbatasan dengan wilayah Filipina.'},
    {q:'Daerah yang mendapat otonomi khusus dengan kewenangan menerapkan qanun syariat Islam adalah ...',opts:['DKI Jakarta','Papua','Aceh','Yogyakarta','Riau'],ans:2,discuss:'Aceh mendapat otonomi khusus melalui UU No. 11/2006, termasuk kewenangan menerapkan syariat Islam di daerahnya.'},
    {q:'Prinsip "otonomi nyata" dalam desentralisasi berarti ...',opts:['Otonomi hanya di atas kertas','Daerah melaksanakan kewenangan berdasarkan kondisi dan potensi riil daerah','Semua daerah punya kewenangan identik','Pusat menentukan semua kebijakan daerah','Otonomi hanya untuk provinsi besar'],ans:1,discuss:'Otonomi nyata = kewenangan dilaksanakan berdasarkan tugas dan kewajiban yang senyatanya sesuai kondisi dan potensi riil masing-masing daerah.'},
    {q:'4 provinsi baru yang dimekarkan dari Papua pada tahun 2022 adalah ...',opts:['Papua Utara, Papua Barat, Papua Timur, Papua Tengah','Papua Selatan, Papua Tengah, Papua Pegunungan, Papua Barat Daya','Papua Selatan, Papua Utara, Papua Timur, Papua Tengah','Papua Barat Daya, Papua Utara, Papua Selatan, Papua Timur','Papua Tengah, Papua Raya, Papua Selatan, Papua Timur'],ans:1,discuss:'4 provinsi baru: Papua Selatan (Merauke), Papua Tengah (Nabire), Papua Pegunungan (Jayawijaya), Papua Barat Daya (Sorong).'},
    {q:'Negara yang berbatasan darat dengan Indonesia di Pulau Kalimantan adalah ...',opts:['Brunei Darussalam saja','Malaysia saja','Malaysia dan Brunei Darussalam','Malaysia dan Papua Nugini','Filipina dan Malaysia'],ans:2,discuss:'Indonesia berbatasan darat di Kalimantan dengan Malaysia (1.782 km). Brunei Darussalam juga berbatasan, tetapi Indonesia tidak langsung berbatasan dengan Brunei karena dipisahkan Malaysia.'},
    {q:'Gubernur Daerah Istimewa Yogyakarta berdasarkan UU No. 13/2012 harus dijabat oleh ...',opts:['Orang yang dipilih DPRD','Orang yang diangkat Presiden','Sri Sultan Hamengku Buwono yang bertahta','Orang pilihan rakyat lewat Pilkada','Pejabat Pusat yang ditunjuk'],ans:2,discuss:'UU No. 13/2012 menetapkan keistimewaan DIY: Gubernur adalah Sri Sultan Hamengku Buwono yang bertahta dan Wakil Gubernur adalah Sri Paku Alam yang bertahta.'},
    {q:'Pemberontakan yang dipimpin Kartosuwiryo dan bertujuan mendirikan Negara Islam Indonesia adalah ...',opts:['PKI Madiun','G30S/PKI','DI/TII','PRRI/Permesta','OPM'],ans:2,discuss:'DI/TII (Darul Islam/Tentara Islam Indonesia) dipimpin Kartosuwiryo di Jawa Barat (1949-1962), bertujuan mendirikan Negara Islam Indonesia.'},
    {q:'Panjang garis pantai Indonesia yang menjadikannya terpanjang ke-2 di dunia adalah ...',opts:['±35.000 km','±54.000 km','±75.000 km','±95.181 km','±120.000 km'],ans:3,discuss:'Garis pantai Indonesia sekitar 95.181 km, menjadikannya negara dengan garis pantai terpanjang ke-2 di dunia setelah Kanada.'}
  ]
});

// ─── TWK 5: Wawasan Nusantara ─────────────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-wawasan', icon:'🌏', label:'Wawasan Nusantara',
  content:`
<h2>🌏 Wawasan Nusantara</h2>
<p class="mc-sub">Geopolitik, hukum laut internasional, dan wawasan pertahanan Indonesia</p>

<h3>1. Pengertian Wawasan Nusantara</h3>
<p>Wawasan Nusantara adalah <strong>cara pandang dan sikap bangsa Indonesia</strong> tentang diri dan lingkungannya berdasarkan Pancasila dan UUD 1945, yang mengutamakan <strong>persatuan dan kesatuan</strong> bangsa dalam segala aspek kehidupan nasional.</p>
<div class="info">
<strong>Aspek Kesatuan Wawasan Nusantara:</strong><br>
① Kesatuan Politik (satu kebijakan nasional)<br>
② Kesatuan Ekonomi (satu pola ekonomi nasional)<br>
③ Kesatuan Sosial-Budaya (satu tekad membina budaya nasional)<br>
④ Kesatuan Pertahanan-Keamanan (satu sistem pertahanan semesta)<br>
⑤ Kesatuan Wilayah (darat, laut, udara — satu kesatuan)</div>

<h3>2. Deklarasi Djuanda (13 Desember 1957)</h3>
<p>PM <strong>Djuanda Kartawidjaja</strong> mendeklarasikan bahwa seluruh perairan di antara dan sekitar kepulauan Indonesia merupakan bagian wilayah kedaulatan NKRI yang tidak terpisahkan. Tanggal ini diperingati <strong>Hari Nusantara</strong>.</p>
<table class="tbl"><thead><tr><th>Aspek</th><th>Sebelum</th><th>Sesudah Deklarasi Djuanda</th></tr></thead><tbody>
<tr><td>Laut teritorial</td><td>3 mil dari tiap pantai pulau (Ordonansi Belanda 1939)</td><td>Laut antar pulau = bagian integral NKRI</td></tr>
<tr><td>Status laut antar pulau</td><td>Laut bebas internasional</td><td>Perairan kepulauan Indonesia</td></tr>
</tbody></table>

<h3>3. UNCLOS 1982 dan Zona Maritim Indonesia</h3>
<p>Indonesia meratifikasi UNCLOS 1982 melalui <strong>UU No. 17 Tahun 1985</strong>. UNCLOS secara resmi mengakui konsep negara kepulauan (Archipelagic State).</p>
<table class="tbl"><thead><tr><th>Zona</th><th>Jarak dari Garis Pangkal</th><th>Hak Indonesia</th></tr></thead><tbody>
<tr><td><strong>Perairan Kepulauan</strong></td><td>Di dalam garis pangkal</td><td>Kedaulatan penuh (setara daratan)</td></tr>
<tr><td><strong>Laut Teritorial</strong></td><td>12 mil laut</td><td>Kedaulatan penuh</td></tr>
<tr><td><strong>Zona Tambahan</strong></td><td>24 mil laut</td><td>Penegakan bea cukai, imigrasi, fiskal, sanitasi</td></tr>
<tr><td><strong>ZEE</strong></td><td>200 mil laut</td><td>Hak eksklusif eksplorasi & eksploitasi SDA</td></tr>
<tr><td><strong>Landas Kontinen</strong></td><td>Hingga 350 mil / lereng benua</td><td>Hak eksplorasi SDA dasar laut</td></tr>
</tbody></table>

<h3>4. ALKI (Alur Laut Kepulauan Indonesia)</h3>
<table class="tbl"><thead><tr><th>ALKI</th><th>Jalur</th></tr></thead><tbody>
<tr><td><strong>ALKI I</strong></td><td>Laut China Selatan → Selat Karimata → Laut Jawa → Selat Sunda → Samudra Hindia</td></tr>
<tr><td><strong>ALKI II</strong></td><td>Laut Sulawesi → Selat Makassar → Selat Lombok → Samudra Hindia</td></tr>
<tr><td><strong>ALKI III</strong></td><td>Samudra Pasifik → Laut Maluku/Banda → Laut Timor → Samudra Hindia</td></tr>
</tbody></table>

<h3>5. Sengketa Wilayah Indonesia</h3>
<table class="tbl"><thead><tr><th>Sengketa</th><th>Status</th><th>Putusan/Keterangan</th></tr></thead><tbody>
<tr><td><strong>Sipadan-Ligitan</strong></td><td>Selesai</td><td>ICJ 2002 → milik Malaysia (Indonesia kalah effective occupation)</td></tr>
<tr><td><strong>Ambalat</strong></td><td>Masih sengketa</td><td>Blok minyak di Laut Sulawesi (Indonesia vs Malaysia)</td></tr>
<tr><td><strong>Laut Natuna Utara</strong></td><td>Tegang</td><td>Tumpang tindih dengan nine-dash line China di ZEE Indonesia</td></tr>
</tbody></table>

<h3>6. Ketahanan Nasional — Asta Gatra</h3>
<div class="hl"><strong>Asta Gatra = 8 aspek Ketahanan Nasional:</strong><br>
<strong>Trigatra</strong> (aspek alamiah/statis): ① Posisi geografi &nbsp;② Sumber Daya Alam &nbsp;③ Kependudukan<br>
<strong>Pancagatra</strong> (aspek sosial/dinamis): ④ Ideologi &nbsp;⑤ Politik &nbsp;⑥ Ekonomi &nbsp;⑦ Sosial-Budaya &nbsp;⑧ Hankam</div>

<h3>7. Fungsi Wawasan Nusantara</h3>
<ul>
<li><strong>Pedoman</strong>: acuan bangsa dalam menentukan sikap dan tindakan berkaitan dengan kebangsaan</li>
<li><strong>Motivasi</strong>: semangat untuk mewujudkan persatuan dan kesatuan</li>
<li><strong>Rambu-rambu</strong>: batasan dalam bertindak agar tidak melanggar kepentingan nasional</li>
<li><strong>Tolok ukur</strong>: dalam menilai keberhasilan penyelenggaraan negara</li>
</ul>`,
  quiz:[
    {q:'Deklarasi Djuanda 1957 yang memperluas wilayah laut Indonesia dideklarasikan pada tanggal ...',opts:['17 Agustus 1957','13 Desember 1957','1 Maret 1957','5 Juli 1957','28 Oktober 1957'],ans:1,discuss:'Deklarasi Djuanda dideklarasikan PM Djuanda pada 13 Desember 1957, kemudian diperingati sebagai Hari Nusantara.'},
    {q:'ZEE (Zona Ekonomi Eksklusif) Indonesia membentang sejauh ... dari garis pangkal.',opts:['12 mil laut','24 mil laut','100 mil laut','200 mil laut','350 mil laut'],ans:3,discuss:'ZEE Indonesia berdasarkan UNCLOS 1982 = 200 mil laut dari garis pangkal. Di ZEE Indonesia memiliki hak eksklusif eksplorasi dan eksploitasi SDA hayati maupun non-hayati.'},
    {q:'Indonesia meratifikasi UNCLOS 1982 melalui ...',opts:['UU No. 17 Tahun 1985','UU No. 32 Tahun 2004','UU No. 6 Tahun 1996','Perpres No. 7/1960','Kepres No. 61/1960'],ans:0,discuss:'Indonesia meratifikasi UNCLOS 1982 melalui UU No. 17 Tahun 1985. UNCLOS secara resmi mengakui konsep negara kepulauan (Archipelagic State) yang menjadi dasar klaim Indonesia.'},
    {q:'Putusan ICJ 2002 tentang sengketa Sipadan-Ligitan memenangkan Malaysia karena ...',opts:['Indonesia tidak mengajukan klaim','Malaysia memiliki bukti pengelolaan (effective occupation) yang lebih kuat','PBB memutuskan demikian','Indonesia menjualnya','Perjanjian bilateral lama'],ans:1,discuss:'ICJ memutuskan Malaysia berdasarkan bukti effective occupation: Malaysia mengeluarkan peraturan penyu dan mendirikan mercusuar, Indonesia tidak memiliki bukti serupa.'},
    {q:'Konsep "Asta Gatra" dalam Ketahanan Nasional terdiri dari ...',opts:['5 aspek sosial dan 3 aspek alam','8 aspek: 3 Trigatra (alam) + 5 Pancagatra (sosial)','8 aspek militer semua','4 aspek ideologi + 4 aspek ekonomi','3 TNI + 5 Polri'],ans:1,discuss:'Asta Gatra = 8 aspek: Trigatra (posisi geografi, SDA, penduduk) + Pancagatra (ideologi, politik, ekonomi, sosial-budaya, hankam).'},
    {q:'Alur Laut Kepulauan Indonesia (ALKI) II menghubungkan ...',opts:['Laut China Selatan → Selat Sunda → Samudra Hindia','Laut Sulawesi → Selat Makassar → Selat Lombok → Samudra Hindia','Samudra Pasifik → Laut Banda → Laut Timor → Samudra Hindia','Selat Malaka → Laut Jawa → Selat Bali','Samudra Hindia → Selat Karimata → Laut Jawa'],ans:1,discuss:'ALKI II: Laut Sulawesi → Selat Makassar → Selat Lombok → Samudra Hindia — jalur ini sangat penting untuk pelayaran dari Pasifik ke Hindia melalui Nusantara bagian tengah.'},
    {q:'Laut Natuna Utara menjadi sengketa karena China mengklaim wilayah tersebut berdasarkan ...',opts:['Perjanjian bilateral lama','Warisan sejarah Dinasti Ming','Nine-dash line yang tumpang tindih dengan ZEE Indonesia','UNCLOS yang direvisi','Putusan ICJ'],ans:2,discuss:'China mengklaim Laut Natuna Utara berdasarkan nine-dash line (garis sembilan putus) yang bertumpang tindih dengan ZEE Indonesia — klaim yang tidak diakui oleh UNCLOS 1982.'},
    {q:'Salah satu fungsi Wawasan Nusantara bagi bangsa Indonesia adalah ...',opts:['Alat untuk memperluas wilayah ke negara lain','Pedoman dan rambu-rambu dalam bertindak untuk menjaga persatuan nasional','Dasar hukum menolak investasi asing','Argumen untuk keluar dari ASEAN','Alat memaksa daerah tunduk pada pusat'],ans:1,discuss:'Wawasan Nusantara berfungsi sebagai pedoman, motivasi, rambu-rambu, dan tolok ukur dalam bertindak dan bersikap untuk menjaga persatuan dan kesatuan nasional.'},
    {q:'Laut teritorial Indonesia berdasarkan UNCLOS 1982 adalah ...',opts:['3 mil laut','6 mil laut','12 mil laut','24 mil laut','200 mil laut'],ans:2,discuss:'Laut teritorial = 12 mil laut dari garis pangkal. Di zona ini Indonesia memiliki kedaulatan penuh seperti di wilayah daratan.'},
    {q:'Wawasan Nusantara merupakan cara pandang bangsa Indonesia yang dilandasi oleh ...',opts:['Deklarasi Djuanda 1957','Proklamasi 17 Agustus 1945','Pancasila dan UUD 1945','Konvensi ASEAN','UNCLOS 1982'],ans:2,discuss:'Wawasan Nusantara dilandasi oleh Pancasila sebagai falsafah bangsa dan UUD 1945 sebagai konstitusi negara, dalam memandang diri dan lingkungan dengan mengutamakan persatuan dan kesatuan.'}
  ]
});

// ─── TWK 6: Nasionalisme & Sejarah ───────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-nasionalisme', icon:'🇮🇩', label:'Nasionalisme & Sejarah',
  content:`
<h2>🇮🇩 Nasionalisme & Sejarah Perjuangan</h2>
<p class="mc-sub">Perjuangan bangsa, pergerakan nasional, kemerdekaan, dan era reformasi</p>

<h3>1. Era Penjajahan</h3>
<table class="tbl"><thead><tr><th>Penjajah</th><th>Periode</th><th>Peristiwa Kunci</th></tr></thead><tbody>
<tr><td><strong>Portugis</strong></td><td>1511–1641</td><td>Menguasai Malaka (1511), rempah-rempah Maluku</td></tr>
<tr><td><strong>VOC/Belanda</strong></td><td>1602–1942</td><td>VOC berdiri 1602, Cultuurstelsel 1830, VOC bubar 1799</td></tr>
<tr><td><strong>Inggris</strong></td><td>1811–1816</td><td>Raffles jadi Gubernur Jenderal, reformasi administrasi</td></tr>
<tr><td><strong>Jepang</strong></td><td>1942–1945</td><td>Menduduki Indonesia 8 Mar 1942, bom atom → menyerah 15 Agt 1945</td></tr>
</tbody></table>
<div class="hl"><strong>Cultuurstelsel (Tanam Paksa, 1830):</strong> Diberlakukan Van den Bosch — rakyat wajib menanam 1/5 lahan untuk tanaman ekspor. Dikritik novel <em>Max Havelaar</em> (Multatuli, 1860). Dicabut 1870 → era Politik Etis (van Deventer, 1901): irigasi, edukasi, emigrasi (3i).</div>

<h3>2. Organisasi Pergerakan Nasional</h3>
<table class="tbl"><thead><tr><th>Organisasi</th><th>Tahun</th><th>Tokoh</th><th>Corak</th></tr></thead><tbody>
<tr><td><strong>Boedi Oetomo</strong></td><td>1908</td><td>Dr. Sutomo</td><td>Pendidikan & budaya Jawa → Hari Kebangkitan Nasional 20 Mei</td></tr>
<tr><td><strong>Sarekat Islam</strong></td><td>1912</td><td>HOS Cokroaminoto</td><td>Ekonomi & keagamaan, gerakan massa pertama</td></tr>
<tr><td><strong>Indische Partij</strong></td><td>1912</td><td>Tiga Serangkai (Douwes Dekker, Cipto, Suwardi)</td><td>Pertama eksplisit menuntut kemerdekaan</td></tr>
<tr><td><strong>Muhammadiyah</strong></td><td>1912</td><td>KH Ahmad Dahlan</td><td>Pemurnian Islam & modernisasi pendidikan</td></tr>
<tr><td><strong>PNI</strong></td><td>1927</td><td>Ir. Soekarno</td><td>Nasionalisme radikal, kemerdekaan penuh</td></tr>
</tbody></table>

<h3>3. Sumpah Pemuda (28 Oktober 1928)</h3>
<div class="info">
<em>Kami putera dan puteri Indonesia mengaku bertumpah darah yang satu, tanah air Indonesia.<br>
Kami putera dan puteri Indonesia mengaku berbangsa yang satu, bangsa Indonesia.<br>
Kami putera dan puteri Indonesia menjunjung bahasa persatuan, bahasa Indonesia.</em><br><br>
Kongres Pemuda II, 27-28 Oktober 1928, Batavia. Lagu "Indonesia Raya" (W.R. Supratman) pertama kali dikumandangkan.
</div>

<h3>4. Perjuangan Kemerdekaan 1945</h3>
<table class="tbl"><thead><tr><th>Tanggal</th><th>Peristiwa</th></tr></thead><tbody>
<tr><td>29 April 1945</td><td>BPUPKI dibentuk Jepang (67 anggota), diketuai Dr. Radjiman</td></tr>
<tr><td>29 Mei – 1 Jun 1945</td><td>Sidang BPUPKI I: perumusan dasar negara</td></tr>
<tr><td>22 Juni 1945</td><td>Piagam Jakarta ditandatangani Panitia Sembilan</td></tr>
<tr><td>7 Agustus 1945</td><td>PPKI dibentuk (21 anggota), BPUPKI dibubarkan</td></tr>
<tr><td>15 Agustus 1945</td><td>Jepang menyerah kepada Sekutu</td></tr>
<tr><td>16 Agustus 1945</td><td>Peristiwa Rengasdengklok (penculikan Soekarno-Hatta oleh pemuda)</td></tr>
<tr><td><strong>17 Agustus 1945</strong></td><td><strong>Proklamasi Kemerdekaan RI (pukul 10.00 WIB)</strong></td></tr>
<tr><td>18 Agustus 1945</td><td>PPKI mengesahkan UUD 1945, memilih Soekarno-Hatta sebagai Presiden-Wapres</td></tr>
</tbody></table>

<h3>5. Perjuangan Mempertahankan Kemerdekaan</h3>
<table class="tbl"><thead><tr><th>Peristiwa</th><th>Tanggal</th><th>Makna</th></tr></thead><tbody>
<tr><td>Pertempuran Surabaya</td><td>10 Nov 1945</td><td>Hari Pahlawan — arek Surabaya vs Sekutu/Belanda</td></tr>
<tr><td>Agresi Militer I</td><td>21 Jul 1947</td><td>Belanda melanggar Perjanjian Linggarjati</td></tr>
<tr><td>Agresi Militer II</td><td>19 Des 1948</td><td>Belanda serbu Yogyakarta — Hari Bela Negara (PDRI berdiri)</td></tr>
<tr><td>Serangan Umum 1 Maret</td><td>1 Mar 1949</td><td>TNI buktikan RI masih kuat (Letkol Soeharto)</td></tr>
<tr><td>KMB</td><td>27 Des 1949</td><td>Pengakuan kedaulatan RI oleh Belanda</td></tr>
</tbody></table>

<h3>6. Era Reformasi (1998)</h3>
<p>Soeharto mundur <strong>21 Mei 1998</strong> setelah 32 tahun berkuasa. Hasil Reformasi: amandemen UUD 1945 (4×), otonomi daerah, pemilihan presiden langsung, kebebasan pers, dan pemilu multi-partai.</p>

<h3>7. Hari-Hari Nasional Penting</h3>
<table class="tbl"><thead><tr><th>Hari</th><th>Tanggal</th><th>Makna</th></tr></thead><tbody>
<tr><td>Hari Kemerdekaan</td><td>17 Agustus</td><td>Proklamasi 1945</td></tr>
<tr><td>Hari Lahir Pancasila</td><td>1 Juni</td><td>Soekarno menyebut "Pancasila" (Perpres 24/2016)</td></tr>
<tr><td>Hari Pahlawan</td><td>10 November</td><td>Pertempuran Surabaya 1945</td></tr>
<tr><td>Hari Kebangkitan Nasional</td><td>20 Mei</td><td>Berdirinya Boedi Oetomo 1908</td></tr>
<tr><td>Hari Sumpah Pemuda</td><td>28 Oktober</td><td>Kongres Pemuda II 1928</td></tr>
<tr><td>Hari Bela Negara</td><td>19 Desember</td><td>PDRI berdiri 1948</td></tr>
<tr><td>Hari Nusantara</td><td>13 Desember</td><td>Deklarasi Djuanda 1957</td></tr>
</tbody></table>`,
  quiz:[
    {q:'Tanggal berapa Proklamasi Kemerdekaan Indonesia dibacakan?',opts:['15 Agustus 1945','16 Agustus 1945','17 Agustus 1945','18 Agustus 1945','19 Agustus 1945'],ans:2,discuss:'Proklamasi dibacakan Soekarno-Hatta pada 17 Agustus 1945 pukul 10.00 WIB di Jalan Pegangsaan Timur No. 56, Jakarta.'},
    {q:'Peristiwa Rengasdengklok (16 Agustus 1945) adalah ...',opts:['Pertempuran melawan Belanda','Sidang PPKI yang mengesahkan UUD 1945','Penculikan Soekarno-Hatta oleh pemuda agar segera proklamasikan kemerdekaan','Penandatanganan Piagam Jakarta','Pembentukan BPUPKI'],ans:2,discuss:'Pemuda (Sukarni, Chaerul Saleh, dll.) menculik Soekarno-Hatta ke Rengasdengklok agar segera memproklamasikan kemerdekaan tanpa menunggu restu Jepang.'},
    {q:'Organisasi pergerakan nasional yang pertama kali secara eksplisit menuntut kemerdekaan Indonesia adalah ...',opts:['Boedi Oetomo','Sarekat Islam','Indische Partij','Muhammadiyah','PNI'],ans:2,discuss:'Indische Partij (1912, Tiga Serangkai: Douwes Dekker, Cipto Mangunkusumo, Suwardi Suryaningrat) adalah pertama yang secara eksplisit memperjuangkan kemerdekaan Indonesia.'},
    {q:'Hari Pahlawan 10 November diperingati untuk mengenang ...',opts:['Proklamasi kemerdekaan','Pertempuran Surabaya melawan Belanda/Sekutu','Berdirinya Boedi Oetomo','Sumpah Pemuda 1928','Pembentukan TNI'],ans:1,discuss:'10 November diperingati sebagai Hari Pahlawan untuk mengenang pertempuran Surabaya (1945) di mana arek-arek Surabaya berjuang melawan pasukan Sekutu/Belanda.'},
    {q:'Hari Kebangkitan Nasional 20 Mei diperingati untuk mengenang berdirinya ...',opts:['Sarekat Islam','Partai Nasional Indonesia','Boedi Oetomo','Muhammadiyah','Indische Partij'],ans:2,discuss:'Boedi Oetomo berdiri 20 Mei 1908 dan diperingati sebagai Hari Kebangkitan Nasional — awal pergerakan nasional modern Indonesia.'},
    {q:'Peristiwa Agresi Militer II (19 Desember 1948) menghasilkan ...',opts:['Perjanjian Renville','Proklamasi kemerdekaan ulang','Berdirinya PDRI (Pemerintah Darurat Republik Indonesia) yang diperingati Hari Bela Negara','Pembentukan TNI','Sidang KMB di Den Haag'],ans:2,discuss:'Ketika Belanda menyerbu Yogyakarta dan menangkap Soekarno-Hatta, Sjafruddin Prawiranegara membentuk PDRI di Sumatera Barat pada 19 Desember 1948 — Hari Bela Negara.'},
    {q:'Cultuurstelsel (Tanam Paksa) dihapuskan pada tahun ...',opts:['1830','1850','1860','1870','1900'],ans:3,discuss:'Cultuurstelsel dihapuskan tahun 1870 dan diganti era Politik Liberal. Max Havelaar (Multatuli, 1860) turut mendorong penghapusannya dengan mengekspos kekejaman tanam paksa.'},
    {q:'Konferensi Meja Bundar (KMB) yang menghasilkan pengakuan kedaulatan RI oleh Belanda berlangsung di ...',opts:['Jakarta','Yogyakarta','Den Haag','Bandung','New York'],ans:2,discuss:'KMB berlangsung di Den Haag, Belanda (Agustus–November 1949), menghasilkan pengakuan kedaulatan RI pada 27 Desember 1949.'},
    {q:'Presiden Soeharto mengundurkan diri pada tanggal ...',opts:['17 Agustus 1998','21 Mei 1998','10 Mei 1998','1 Juni 1998','27 Desember 1998'],ans:1,discuss:'Soeharto mengundurkan diri pada 21 Mei 1998 setelah 32 tahun berkuasa, akibat tekanan gerakan reformasi mahasiswa dan krisis ekonomi 1997/1998.'},
    {q:'Lagu "Indonesia Raya" pertama kali dikumandangkan pada acara ...',opts:['Proklamasi 17 Agustus 1945','Sidang BPUPKI 1 Juni 1945','Kongres Pemuda II 28 Oktober 1928','KMB 1949','Pembentukan PPKI 1945'],ans:2,discuss:'W.R. Supratman pertama kali memperdengarkan lagu "Indonesia Raya" (secara instrumental) pada Kongres Pemuda II, 28 Oktober 1928, di Batavia.'}
  ]
});

// ─── TWK 7: Bela Negara ──────────────────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-belanegara', icon:'🛡️', label:'Bela Negara',
  content:`
<h2>🛡️ Bela Negara</h2>
<p class="mc-sub">Hak dan kewajiban warga negara dalam mempertahankan kedaulatan bangsa</p>

<h3>1. Dasar Hukum Bela Negara</h3>
<table class="tbl"><thead><tr><th>Dasar Hukum</th><th>Ketentuan</th></tr></thead><tbody>
<tr><td><strong>Pasal 27(3) UUD 1945</strong></td><td>"Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara"</td></tr>
<tr><td><strong>Pasal 30(1) UUD 1945</strong></td><td>"Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara"</td></tr>
<tr><td><strong>UU No. 3/2002</strong></td><td>Pertahanan Negara — mengatur Sishankamrata</td></tr>
<tr><td><strong>UU No. 23/2019</strong></td><td>Pengelolaan Sumber Daya Nasional untuk Pertahanan</td></tr>
</tbody></table>

<h3>2. Nilai-Nilai Bela Negara</h3>
<div class="hl">
① <strong>Cinta Tanah Air</strong> — mengenal, mencintai, dan memiliki rasa kebanggaan terhadap Indonesia<br>
② <strong>Sadar Berbangsa dan Bernegara</strong> — mengutamakan kepentingan bangsa di atas pribadi<br>
③ <strong>Yakin Pancasila sebagai Ideologi Negara</strong> — Pancasila sebagai dasar dan pandangan hidup<br>
④ <strong>Rela Berkorban</strong> — kesediaan berkorban waktu, tenaga, pikiran, dan jiwa raga<br>
⑤ <strong>Kemampuan Awal Bela Negara</strong> — fisik, psikis, pengetahuan, dan keterampilan
</div>

<h3>3. Komponen Pertahanan Negara</h3>
<table class="tbl"><thead><tr><th>Komponen</th><th>Contoh</th><th>Dasar Hukum</th></tr></thead><tbody>
<tr><td><strong>Utama</strong></td><td>TNI (AD, AL, AU)</td><td>UU No. 34/2004</td></tr>
<tr><td><strong>Cadangan</strong></td><td>Rakyat terlatih (Ratih), Komponen Cadangan (Komcad)</td><td>UU No. 23/2019</td></tr>
<tr><td><strong>Pendukung</strong></td><td>Warga sipil, lembaga, SDA, dan sumber daya nasional lainnya</td><td>UU No. 3/2002</td></tr>
</tbody></table>

<h3>4. Sistem Pertahanan Semesta (Sishankamrata)</h3>
<p>Indonesia menganut sistem <strong>Pertahanan Rakyat Semesta</strong>: seluruh warga negara, wilayah, dan sumber daya, serta semua sektor kehidupan dikerahkan secara total untuk mempertahankan kedaulatan negara.</p>
<div class="info"><strong>Perbedaan TNI dan Polri:</strong><br>
• TNI → ancaman militer dan pertahanan (ke luar)<br>
• Polri → keamanan dalam negeri dan ketertiban masyarakat (ke dalam)</div>

<h3>5. Ancaman terhadap Negara</h3>
<table class="tbl"><thead><tr><th>Jenis Ancaman</th><th>Contoh</th></tr></thead><tbody>
<tr><td><strong>Militer langsung</strong></td><td>Serangan bersenjata negara lain, invasi</td></tr>
<tr><td><strong>Non-militer</strong></td><td>Terorisme, spionase, siber, disinformasi, proxy war</td></tr>
<tr><td><strong>Nirmiliter</strong></td><td>Peredaran narkoba, korupsi, bencana alam</td></tr>
<tr><td><strong>Hibrida</strong></td><td>Kombinasi militer-nirmiliter, grey zone</td></tr>
</tbody></table>

<h3>6. Bela Negara di Era Modern</h3>
<p>Bela negara tidak harus berwujud angkat senjata. Bagi ASN dan warga sipil, bentuk nyata bela negara meliputi:</p>
<ul>
<li>Bekerja profesional dan berdedikasi (ASN)</li>
<li>Membayar pajak tepat waktu</li>
<li>Menjaga informasi rahasia negara</li>
<li>Tidak menyebarkan hoaks dan disinformasi</li>
<li>Menjaga persatuan dan kerukunan bangsa</li>
<li>Mengembangkan inovasi untuk kemajuan bangsa</li>
</ul>

<h3>7. Komponen Cadangan (Komcad)</h3>
<p>Dibentuk melalui UU No. 23/2019. Warga negara secara sukarela dapat mendaftar menjadi Komcad — dilatih kemiliteran, namun dipekerjakan seperti biasa dan hanya diaktifkan saat mobilisasi/ancaman nyata.</p>`,
  quiz:[
    {q:'Pasal dalam UUD 1945 yang menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara adalah ...',opts:['Pasal 25','Pasal 26','Pasal 27 ayat (3)','Pasal 30 ayat (1)','Pasal 33'],ans:2,discuss:'Pasal 27(3): "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara." Pasal 30(1) mengatur tentang pertahanan dan keamanan.'},
    {q:'Nilai bela negara yang pertama dan paling fundamental adalah ...',opts:['Rela berkorban','Kemampuan awal bela negara','Cinta tanah air','Yakin terhadap Pancasila','Sadar berbangsa'],ans:2,discuss:'5 nilai bela negara: ① Cinta tanah air → ② Sadar berbangsa-bernegara → ③ Yakin Pancasila → ④ Rela berkorban → ⑤ Kemampuan awal. Cinta tanah air adalah fondasi pertama.'},
    {q:'Komponen utama pertahanan negara Indonesia adalah ...',opts:['Polri','Satpol PP','TNI (AD, AL, AU)','Komponen Cadangan','BIN'],ans:2,discuss:'TNI (Tentara Nasional Indonesia) yang terdiri dari AD, AL, dan AU merupakan komponen utama pertahanan negara berdasarkan UU No. 34/2004 tentang TNI.'},
    {q:'Perbedaan utama antara TNI dan Polri dalam sistem pertahanan-keamanan Indonesia adalah ...',opts:['TNI lebih senior','Polri memiliki anggota lebih banyak','TNI untuk ancaman militer/pertahanan ke luar; Polri untuk keamanan dalam negeri','Keduanya sama fungsinya','TNI di bawah Polri'],ans:2,discuss:'TNI bertugas mempertahankan kedaulatan negara dari ancaman militer (ke luar), sedangkan Polri bertugas menjaga keamanan dan ketertiban masyarakat dalam negeri.'},
    {q:'Sistem pertahanan yang dianut Indonesia yang melibatkan seluruh warga negara disebut ...',opts:['Pertahanan Aktif','Pertahanan Defensif','Pertahanan Preventif','Pertahanan Rakyat Semesta (Sishankamrata)','Pertahanan Militer Terpusat'],ans:3,discuss:'Indonesia menganut Sishankamrata (Sistem Pertahanan dan Keamanan Rakyat Semesta) — seluruh warga negara, wilayah, dan sumber daya dikerahkan untuk pertahanan negara.'},
    {q:'Contoh bela negara di era modern bagi seorang ASN adalah ...',opts:['Hanya dengan mengikuti latihan militer','Hanya dengan membayar pajak','Bekerja profesional dan berdedikasi penuh untuk pelayanan publik','Ikut perang jika terjadi konflik','Melatih diri berlatih menembak'],ans:2,discuss:'Bela negara tidak harus angkat senjata. Bagi ASN, bentuk bela negara adalah bekerja profesional, memberikan pelayanan prima, menjaga keuangan negara, dan tidak melakukan korupsi.'},
    {q:'UU yang mengatur pembentukan Komponen Cadangan (Komcad) pertahanan negara adalah ...',opts:['UU No. 34/2004','UU No. 3/2002','UU No. 23/2019','UU No. 2/2002','UU No. 7/2017'],ans:2,discuss:'UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan mengatur Komponen Cadangan (Komcad) yang dapat diikuti warga negara secara sukarela.'},
    {q:'Ancaman yang dikategorikan sebagai "ancaman hibrida" adalah ...',opts:['Serangan bersenjata langsung dari negara lain','Bencana alam saja','Kombinasi ancaman militer dan non-militer secara bersamaan (grey zone)','Peredaran narkoba saja','Hanya serangan siber'],ans:2,discuss:'Ancaman hibrida = kombinasi serangan militer dan non-militer (propaganda, siber, ekonomi, proxy) yang digunakan secara bersamaan dan terkoordinasi untuk melemahkan suatu negara.'},
    {q:'Hari Bela Negara 19 Desember diperingati untuk mengenang ...',opts:['Proklamasi kemerdekaan 1945','Pembentukan TNI 1945','Berdirinya PDRI (Pemerintah Darurat RI) oleh Sjafruddin Prawiranegara','Pertempuran Surabaya 1945','Konferensi Meja Bundar 1949'],ans:2,discuss:'19 Desember 1948: ketika Belanda menyerbu Yogyakarta dan menangkap Soekarno-Hatta, Sjafruddin Prawiranegara mendirikan PDRI di Sumatera — membuktikan RI masih ada (Hari Bela Negara).'},
    {q:'Rela berkorban sebagai nilai bela negara berarti ...',opts:['Hanya berkorban nyawa dalam perang','Kesediaan berkorban waktu, tenaga, pikiran, dan jiwa raga demi kepentingan bangsa','Hanya berlaku untuk TNI/Polri','Berkorban hanya jika ada imbalan','Hanya berkorban materi/uang'],ans:1,discuss:'Rela berkorban dalam bela negara meliputi kesediaan berkorban waktu, tenaga, pikiran, materi, bahkan jiwa raga demi kepentingan bangsa dan negara — tidak terbatas pada pengorbanan nyawa dalam perang.'}
  ]
});

// ─── TWK 8: Hukum & Perundangan ──────────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-hukum', icon:'⚖️', label:'Hukum & Perundangan',
  content:`
<h2>⚖️ Hukum & Perundangan</h2>
<p class="mc-sub">Hierarki peraturan, sistem hukum, dan penegakan hukum Indonesia</p>

<h3>1. Hierarki Peraturan Perundang-Undangan (UU No. 12/2011 jo. 15/2019)</h3>
<table class="tbl"><thead><tr><th>Urutan</th><th>Jenis Peraturan</th><th>Dibuat oleh</th></tr></thead><tbody>
<tr><td>1</td><td><strong>UUD NRI 1945</strong></td><td>MPR (via amandemen)</td></tr>
<tr><td>2</td><td><strong>Tap MPR</strong></td><td>MPR</td></tr>
<tr><td>3</td><td><strong>UU / Perppu</strong></td><td>DPR + Presiden / Presiden</td></tr>
<tr><td>4</td><td><strong>PP (Peraturan Pemerintah)</strong></td><td>Presiden</td></tr>
<tr><td>5</td><td><strong>Perpres (Peraturan Presiden)</strong></td><td>Presiden</td></tr>
<tr><td>6</td><td><strong>Perda Provinsi</strong></td><td>DPRD Provinsi + Gubernur</td></tr>
<tr><td>7</td><td><strong>Perda Kabupaten/Kota</strong></td><td>DPRD Kab/Kota + Bupati/Walikota</td></tr>
</tbody></table>
<div class="hl"><strong>Asas Hierarki:</strong> Peraturan yang lebih rendah tidak boleh bertentangan dengan peraturan yang lebih tinggi. Jika bertentangan, berlaku ketentuan yang lebih tinggi (lex superior derogat legi inferiori).</div>

<h3>2. Asas-Asas Hukum Penting</h3>
<table class="tbl"><thead><tr><th>Asas</th><th>Arti</th></tr></thead><tbody>
<tr><td><em>Lex superior</em></td><td>Hukum yang lebih tinggi mengalahkan hukum yang lebih rendah</td></tr>
<tr><td><em>Lex specialis</em></td><td>Hukum yang lebih khusus mengalahkan hukum yang lebih umum</td></tr>
<tr><td><em>Lex posterior</em></td><td>Hukum yang lebih baru mengalahkan hukum yang lama</td></tr>
<tr><td><em>Non-retroaktif</em></td><td>Hukum tidak berlaku surut (pengecualian: pelanggaran HAM berat)</td></tr>
<tr><td><em>Presumption of innocence</em></td><td>Seseorang dianggap tidak bersalah sampai terbukti di pengadilan</td></tr>
<tr><td><em>Equality before the law</em></td><td>Semua orang sama di hadapan hukum</td></tr>
</tbody></table>

<h3>3. Sistem Peradilan Indonesia</h3>
<div class="info">
<strong>4 Lingkungan Peradilan di bawah MA:</strong><br>
① <strong>Peradilan Umum</strong> — perkara pidana dan perdata umum (PN → PT → MA)<br>
② <strong>Peradilan Agama</strong> — perkara pernikahan, warisan, wakaf Muslim (PA → PTA → MA)<br>
③ <strong>Peradilan TUN</strong> — sengketa tata usaha negara/administrasi (PTUN → PT TUN → MA)<br>
④ <strong>Peradilan Militer</strong> — tindak pidana oleh prajurit TNI (Dilmil → Dilmilti → MA)
</div>

<h3>4. Lembaga Penegak Hukum</h3>
<table class="tbl"><thead><tr><th>Lembaga</th><th>Fungsi Utama</th><th>Dasar Hukum</th></tr></thead><tbody>
<tr><td><strong>Polri</strong></td><td>Penyelidikan, penyidikan, keamanan masyarakat</td><td>UU No. 2/2002</td></tr>
<tr><td><strong>Kejaksaan</strong></td><td>Penuntutan perkara pidana, eksekusi putusan</td><td>UU No. 11/2021</td></tr>
<tr><td><strong>KPK</strong></td><td>Pemberantasan korupsi (penyelidikan, penyidikan, penuntutan)</td><td>UU No. 19/2019</td></tr>
<tr><td><strong>PPATK</strong></td><td>Pusat Pelaporan dan Analisis Transaksi Keuangan — anti-TPPU</td><td>UU No. 8/2010</td></tr>
</tbody></table>

<h3>5. Hukum Pidana vs Hukum Perdata</h3>
<table class="tbl"><thead><tr><th>Aspek</th><th>Hukum Pidana</th><th>Hukum Perdata</th></tr></thead><tbody>
<tr><td>Pihak yang berperkara</td><td>Negara vs terdakwa</td><td>Orang/badan hukum vs orang/badan hukum</td></tr>
<tr><td>Tujuan</td><td>Menghukum pelanggar, efek jera</td><td>Mengganti kerugian, memulihkan hak</td></tr>
<tr><td>Inisiatif</td><td>Negara (Jaksa Penuntut Umum)</td><td>Pihak yang dirugikan (Penggugat)</td></tr>
<tr><td>Sanksi</td><td>Penjara, denda, mati</td><td>Ganti rugi, pembatalan, pemenuhan kewajiban</td></tr>
</tbody></table>

<h3>6. Perppu (Peraturan Pemerintah Pengganti UU)</h3>
<p>Dapat diterbitkan Presiden dalam keadaan <strong>darurat/hal ihwal kegentingan yang memaksa</strong>. Perppu harus mendapat persetujuan DPR dalam sidang berikutnya — jika ditolak, Perppu harus dicabut.</p>

<h3>7. Judicial Review</h3>
<ul>
<li><strong>MK</strong>: menguji <strong>UU</strong> terhadap UUD 1945</li>
<li><strong>MA</strong>: menguji <strong>PP ke bawah</strong> terhadap UU (Pasal 24A(1))</li>
</ul>`,
  quiz:[
    {q:'Dalam hierarki peraturan perundang-undangan, Peraturan Presiden (Perpres) berada di urutan ke- ...',opts:['3','4','5','6','7'],ans:2,discuss:'Hierarki: UUD→Tap MPR→UU/Perppu→PP→Perpres→Perda Provinsi→Perda Kab/Kota. Perpres ada di urutan ke-5.'},
    {q:'Asas "lex posterior derogat legi priori" berarti ...',opts:['Hukum khusus mengalahkan hukum umum','Hukum yang lebih tinggi mengalahkan yang lebih rendah','Hukum yang lebih baru mengalahkan hukum yang lama','Hukum tidak berlaku surut','Semua orang sama di hadapan hukum'],ans:2,discuss:'Lex posterior derogat legi priori = peraturan yang baru mengalahkan/mengesampingkan peraturan lama yang mengatur hal yang sama.'},
    {q:'Lembaga yang berwenang menguji (judicial review) Undang-Undang terhadap UUD 1945 adalah ...',opts:['Mahkamah Agung','DPR','Presiden','Mahkamah Konstitusi','Komisi Yudisial'],ans:3,discuss:'MK (Mahkamah Konstitusi) berwenang menguji UU terhadap UUD 1945. MA berwenang menguji PP ke bawah terhadap UU.'},
    {q:'Peradilan yang menangani sengketa antara warga dengan keputusan pejabat pemerintah adalah ...',opts:['Peradilan Umum','Peradilan Agama','Peradilan Militer','Peradilan Tata Usaha Negara (PTUN)','Mahkamah Konstitusi'],ans:3,discuss:'Peradilan Tata Usaha Negara (PTUN) menangani sengketa antara warga/badan hukum dengan keputusan (beschikking) yang dikeluarkan pejabat/badan TUN.'},
    {q:'KPK (Komisi Pemberantasan Korupsi) memiliki kewenangan ...',opts:['Hanya menyelidiki','Hanya menyidik','Hanya menuntut','Menyelidiki, menyidik, dan menuntut tindak pidana korupsi','Menghukum langsung tanpa pengadilan'],ans:3,discuss:'KPK memiliki 3 kewenangan utama: penyelidikan, penyidikan, dan penuntutan tindak pidana korupsi. KPK juga berwenang melakukan pencegahan, koordinasi, dan supervisi.'},
    {q:'Asas praduga tidak bersalah (presumption of innocence) berarti ...',opts:['Tersangka harus terbukti tidak bersalah sebelum bebas','Seseorang dianggap tidak bersalah sampai terbukti bersalah melalui putusan pengadilan yang inkracht','Polisi tidak bisa menahan tersangka','Semua tersangka pasti bebas','Jaksa harus membuktikan tersangka bersalah sebelum mengajukan ke pengadilan'],ans:1,discuss:'Presumption of innocence = seseorang harus dianggap tidak bersalah sampai ada putusan pengadilan yang berkekuatan hukum tetap (inkracht) yang menyatakan ia bersalah.'},
    {q:'Perppu (Peraturan Pemerintah Pengganti UU) diterbitkan oleh Presiden dalam kondisi ...',opts:['Kapan saja tanpa syarat','Hanya saat Presiden berhalangan','Hal ihwal kegentingan yang memaksa/keadaan darurat','Saat DPR sedang reses','Hanya untuk keperluan ekonomi'],ans:2,discuss:'Perppu diterbitkan Presiden berdasarkan Pasal 22 UUD 1945 "dalam hal ihwal kegentingan yang memaksa." Harus mendapat persetujuan DPR dalam sidang berikutnya.'},
    {q:'Lembaga yang bertugas menganalisis transaksi keuangan mencurigakan terkait pencucian uang adalah ...',opts:['KPK','Kejaksaan','OJK','PPATK (Pusat Pelaporan dan Analisis Transaksi Keuangan)','BI'],ans:3,discuss:'PPATK (Pusat Pelaporan dan Analisis Transaksi Keuangan) bertugas mencegah dan memberantas Tindak Pidana Pencucian Uang (TPPU) berdasarkan UU No. 8/2010.'},
    {q:'Perbedaan utama hukum pidana dan hukum perdata dalam hal inisiatif penuntutan adalah ...',opts:['Pidana oleh korban, perdata oleh negara','Keduanya oleh negara','Pidana oleh negara (JPU), perdata oleh pihak yang dirugikan (penggugat)','Keduanya oleh korban','Pidana oleh pengadilan, perdata oleh korban'],ans:2,discuss:'Hukum pidana: negara yang menuntut (Jaksa Penuntut Umum) atas nama kepentingan umum. Hukum perdata: pihak yang dirugikan (penggugat) yang mengajukan gugatan.'},
    {q:'Asas "equality before the law" dalam hukum Indonesia berarti ...',opts:['Pejabat negara bebas dari hukum','Semua orang memiliki hak yang sama di hadapan hukum tanpa pengecualian','Hukum hanya berlaku untuk rakyat biasa','Presiden tidak bisa dihukum','Hanya berlaku saat damai, tidak berlaku saat darurat'],ans:1,discuss:'Equality before the law = persamaan kedudukan di hadapan hukum — semua orang, tanpa memandang jabatan, kekayaan, atau status sosial, tunduk pada hukum yang sama.'}
  ]
});

// ─── TWK 9: Sistem Pemerintahan ──────────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-pemerintahan', icon:'🏛️', label:'Sistem Pemerintahan',
  content:`
<h2>🏛️ Sistem Pemerintahan Indonesia</h2>
<p class="mc-sub">Lembaga negara, hubungan antar lembaga, dan mekanisme pemerintahan</p>

<h3>1. Sistem Pemerintahan Indonesia</h3>
<p>Indonesia menganut <strong>sistem presidensial</strong> — eksekutif dipimpin Presiden yang bertanggung jawab kepada rakyat, bukan kepada parlemen. Presiden sekaligus Kepala Negara dan Kepala Pemerintahan.</p>
<table class="tbl"><thead><tr><th>Aspek</th><th>Sistem Presidensial (Indonesia)</th><th>Sistem Parlementer</th></tr></thead><tbody>
<tr><td>Eksekutif</td><td>Presiden, dipilih rakyat langsung</td><td>Perdana Menteri, dipilih parlemen</td></tr>
<tr><td>Masa jabatan</td><td>Tetap 5 tahun, maks. 2 periode</td><td>Bergantung kepercayaan parlemen</td></tr>
<tr><td>Pemberhentian</td><td>Melalui proses impeachment</td><td>Mosi tidak percaya parlemen</td></tr>
<tr><td>Contoh</td><td>Indonesia, AS, Brasil</td><td>Inggris, India, Jepang, Australia</td></tr>
</tbody></table>

<h3>2. Lembaga-Lembaga Negara dan Fungsinya</h3>
<table class="tbl"><thead><tr><th>Lembaga</th><th>Fungsi/Kewenangan Utama</th><th>Dasar Konstitusi</th></tr></thead><tbody>
<tr><td><strong>MPR</strong></td><td>Mengubah UUD, melantik/memberhentikan Presiden</td><td>Pasal 2–3</td></tr>
<tr><td><strong>DPR</strong></td><td>Legislasi (3 fungsi), anggaran, pengawasan</td><td>Pasal 19–22</td></tr>
<tr><td><strong>DPD</strong></td><td>Mewakili daerah, legislasi terbatas</td><td>Pasal 22C–22D</td></tr>
<tr><td><strong>Presiden</strong></td><td>Kepala negara, kepala pemerintahan, panglima tertinggi TNI</td><td>Pasal 4–16</td></tr>
<tr><td><strong>MA</strong></td><td>Puncak peradilan, kasasi, judicial review PP ke bawah</td><td>Pasal 24A</td></tr>
<tr><td><strong>MK</strong></td><td>Judicial review UU, sengketa pilpres, pembubaran parpol</td><td>Pasal 24C</td></tr>
<tr><td><strong>KY</strong></td><td>Usul hakim agung, awasi martabat hakim</td><td>Pasal 24B</td></tr>
<tr><td><strong>BPK</strong></td><td>Audit keuangan negara bebas dan mandiri</td><td>Pasal 23E</td></tr>
</tbody></table>

<h3>3. Proses Pembuatan UU</h3>
<div class="info">
① Usul RUU dari DPR (inisiatif DPR) atau Presiden (pemerintah)<br>
② Pembahasan bersama DPR dan Presiden dalam 2 tingkat pembicaraan<br>
③ Persetujuan DPR (voting atau musyawarah mufakat)<br>
④ Pengesahan Presiden (maks. 30 hari) — jika tidak disahkan, tetap sah demi hukum<br>
⑤ Pengundangan dalam Lembaran Negara
</div>

<h3>4. Proses Pemakzulan (Impeachment) Presiden</h3>
<div class="hl">
① DPR mengajukan usul pemakzulan (2/3 anggota)<br>
② MK memeriksa, mengadili, dan memutus pendapat DPR (maks. 90 hari)<br>
③ Jika MK mengabulkan → MPR wajib sidang dan memutuskan (maks. 30 hari)<br>
④ MPR memberhentikan Presiden jika disetujui ≥ 3/4 anggota yang hadir (> 2/3 hadiri)
</div>

<h3>5. Hubungan Pemerintah Pusat dan Daerah</h3>
<table class="tbl"><thead><tr><th>Urusan</th><th>Pemerintah Pusat</th><th>Pemerintah Daerah</th></tr></thead><tbody>
<tr><td><strong>Absolut</strong></td><td>Politik luar negeri, pertahanan, keamanan, yustisi, moneter, agama</td><td>Tidak ada kewenangan</td></tr>
<tr><td><strong>Konkuren wajib</strong></td><td>Standar nasional (NSPK)</td><td>Pendidikan dasar, kesehatan, perumahan, sosial, ketentraman</td></tr>
<tr><td><strong>Konkuren pilihan</strong></td><td>Koordinasi dan norma</td><td>Sesuai potensi unggulan daerah</td></tr>
</tbody></table>

<h3>6. Pemilu Serentak 2024</h3>
<p>Pemilu 2024 dilaksanakan secara serentak: pemilihan Presiden/Wapres, DPR RI, DPD RI, DPRD Provinsi, dan DPRD Kabupaten/Kota dilaksanakan dalam satu hari (14 Februari 2024). Pilkada serentak nasional dilaksanakan 27 November 2024.</p>

<h3>7. APBN dan Proses Penyusunannya</h3>
<p>APBN (Anggaran Pendapatan dan Belanja Negara) disusun setiap tahun. Prosedur: Pemerintah susun RAPBN → DPR bahas dan setujui → ditetapkan sebagai UU. Jika tidak disepakati, digunakan APBN tahun lalu.</p>`,
  quiz:[
    {q:'Sistem pemerintahan yang dianut Indonesia adalah ...',opts:['Parlementer','Campuran (semi-presidensial)','Presidensial','Monarki konstitusional','Federal'],ans:2,discuss:'Indonesia menganut sistem presidensial: Presiden dipilih langsung oleh rakyat, berkedudukan sebagai Kepala Negara sekaligus Kepala Pemerintahan.'},
    {q:'Proses pemakzulan (impeachment) Presiden Indonesia harus melalui ...',opts:['Langsung oleh MPR','Mosi tidak percaya DPR','DPR → MK → MPR','Referendum rakyat','MA → DPR → MPR'],ans:2,discuss:'Proses impeachment: DPR ajukan usul → MK periksa dan putus (maks. 90 hari) → jika dikabulkan MK → MPR wajib sidang dan memutuskan (maks. 30 hari).'},
    {q:'Presiden memegang masa jabatan berapa tahun dan berapa periode maksimal?',opts:['4 tahun, maks. 2 periode','5 tahun, maks. 2 periode','5 tahun, maks. 3 periode','6 tahun, maks. 2 periode','Tidak ada batasan'],ans:1,discuss:'Pasal 7 UUD 1945: Presiden dan Wakil Presiden memegang jabatan selama 5 tahun, dan sesudahnya dapat dipilih kembali dalam jabatan yang sama, hanya untuk satu kali masa jabatan.'},
    {q:'Urusan yang sepenuhnya menjadi kewenangan pemerintah pusat dan tidak dapat didelegasikan ke daerah disebut urusan ...',opts:['Konkuren wajib','Konkuren pilihan','Absolut','Desentralisasi','Otonomi'],ans:2,discuss:'Urusan absolut (politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, agama) sepenuhnya di tangan pemerintah pusat.'},
    {q:'Jika DPR dan Presiden tidak menyepakati RAPBN, maka yang digunakan adalah ...',opts:['RAPBN usulan DPR','RAPBN usulan Presiden','APBN tahun anggaran sebelumnya','APBN dari KPU','DPR yang menentukan sendiri'],ans:2,discuss:'Pasal 23 (3) UUD 1945: "Apabila DPR tidak menyetujui rancangan APBN yang diusulkan Presiden, pemerintah menjalankan APBN tahun yang lalu."'},
    {q:'DPR memiliki 3 fungsi utama, yaitu ...',opts:['Legislasi, eksekusi, yudikasi','Legislasi, anggaran, pengawasan','Anggaran, pertahanan, pengawasan','Legislasi, pengawasan, penegakan hukum','Legislasi, anggaran, penuntutan'],ans:1,discuss:'Tiga fungsi DPR berdasarkan Pasal 20A UUD 1945: (1) fungsi legislasi (membuat UU), (2) fungsi anggaran (menyetujui APBN), (3) fungsi pengawasan (mengawasi pemerintah).'},
    {q:'Berbeda dari sistem parlementer, keunggulan sistem presidensial adalah ...',opts:['Presiden lebih mudah diganti jika tidak efektif','Masa jabatan eksekutif lebih stabil dan tidak bergantung kepercayaan parlemen','Parlemen lebih kuat dari eksekutif','Tidak ada pemilu presiden yang mahal','Presiden bertanggung jawab ke parlemen'],ans:1,discuss:'Keunggulan presidensial: stabilitas eksekutif (masa jabatan tetap 5 tahun, tidak bergantung mosi tidak percaya), pemisahan kekuasaan yang tegas, dan akuntabilitas langsung ke rakyat.'},
    {q:'BPK (Badan Pemeriksa Keuangan) berdasarkan UUD 1945 bersifat ...',opts:['Di bawah Presiden','Di bawah DPR','Di bawah MPR','Bebas dan mandiri (independen)','Di bawah MA'],ans:3,discuss:'Pasal 23E(1): BPK merupakan lembaga yang bebas dan mandiri — tidak di bawah lembaga mana pun — untuk memeriksa pengelolaan dan tanggung jawab keuangan negara.'},
    {q:'Pemilu serentak 2024 dilaksanakan pada tanggal ...',opts:['17 Februari 2024','14 Februari 2024','7 Maret 2024','1 April 2024','27 November 2024'],ans:1,discuss:'Pemilu serentak nasional (Presiden, DPR, DPD, DPRD) dilaksanakan 14 Februari 2024. Pilkada serentak nasional dilaksanakan 27 November 2024.'},
    {q:'Proses pembuatan UU di Indonesia: jika Presiden tidak mengesahkan RUU yang telah disetujui DPR dalam 30 hari, maka ...',opts:['RUU gugur dengan sendirinya','RUU kembali dibahas DPR','RUU sah menjadi UU dan wajib diundangkan','MK mengambil alih','DPR menerbitkan Perppu'],ans:2,discuss:'Pasal 20(5) UUD 1945: "Dalam hal RUU yang telah disetujui bersama tidak disahkan Presiden dalam waktu 30 hari, RUU tersebut sah menjadi UU dan wajib diundangkan."'}
  ]
});

// ─── TWK 10: Masyarakat Majemuk & HAM ────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-sejarahmajemuk', icon:'🕌', label:'Masyarakat Majemuk & HAM',
  content:`
<h2>🕌 Masyarakat Majemuk & HAM</h2>
<p class="mc-sub">Hak Asasi Manusia, keberagaman sosial, dan perlindungan warga negara</p>

<h3>1. Pengertian HAM</h3>
<p>Hak Asasi Manusia (HAM) adalah hak-hak dasar yang melekat pada diri setiap manusia sejak lahir, bersifat universal, tidak dapat dicabut (inalienable), tidak dapat dibagi (indivisible), saling berkaitan (interdependent), dan wajib dilindungi oleh negara.</p>

<h3>2. Generasi HAM</h3>
<table class="tbl"><thead><tr><th>Generasi</th><th>Hak</th><th>Karakter</th><th>Contoh</th></tr></thead><tbody>
<tr><td><strong>Generasi I</strong></td><td>Hak sipil dan politik</td><td>Negatif: negara harus absen</td><td>Hak hidup, berpendapat, beragama</td></tr>
<tr><td><strong>Generasi II</strong></td><td>Hak ekonomi, sosial, budaya</td><td>Positif: negara harus bertindak</td><td>Hak pendidikan, kesehatan, pekerjaan</td></tr>
<tr><td><strong>Generasi III</strong></td><td>Hak kolektif dan solidaritas</td><td>Kolektif: hak bangsa</td><td>Hak pembangunan, hak lingkungan</td></tr>
</tbody></table>

<h3>3. Dasar Hukum HAM di Indonesia</h3>
<table class="tbl"><thead><tr><th>Instrumen</th><th>Isi Pokok</th></tr></thead><tbody>
<tr><td><strong>UUD 1945 Bab XA (Psl 28A–28J)</strong></td><td>Jaminan HAM dalam konstitusi Indonesia</td></tr>
<tr><td><strong>UU No. 39/1999</strong></td><td>Hak Asasi Manusia — instrumen nasional HAM</td></tr>
<tr><td><strong>UU No. 26/2000</strong></td><td>Pengadilan HAM — penanganan pelanggaran HAM berat</td></tr>
<tr><td><strong>Deklarasi Universal HAM (DUHAM 1948)</strong></td><td>Standar internasional HAM yang diadopsi PBB</td></tr>
</tbody></table>

<h3>4. Komnas HAM</h3>
<p><strong>Komnas HAM</strong> (Komisi Nasional Hak Asasi Manusia) dibentuk berdasarkan <strong>Perpres No. 50 Tahun 1993</strong>, diperkuat <strong>UU No. 39/1999</strong>. Fungsi: pemantauan, penyelidikan, mediasi, pengkajian, dan penyuluhan HAM. Bersifat independen.</p>

<h3>5. Kewajiban Negara dalam HAM</h3>
<div class="info">
① <strong>Menghormati (to respect)</strong> — negara tidak boleh melanggar HAM warganya<br>
② <strong>Melindungi (to protect)</strong> — negara harus mencegah pihak lain melanggar HAM warganya<br>
③ <strong>Memenuhi (to fulfill)</strong> — negara harus mengambil langkah aktif pemenuhan HAM
</div>

<h3>6. Pelanggaran HAM Berat di Indonesia</h3>
<table class="tbl"><thead><tr><th>Peristiwa</th><th>Tahun</th><th>Kategori</th></tr></thead><tbody>
<tr><td>Peristiwa 1965</td><td>1965–1966</td><td>Pembunuhan massal (sedang diinvestigasi)</td></tr>
<tr><td>Pelanggaran 1997–1998</td><td>1997–1998</td><td>Penculikan aktivis (Komnas HAM rekomendasikan)</td></tr>
<tr><td>Trisakti & Semanggi</td><td>1998</td><td>Penembakan mahasiswa</td></tr>
<tr><td>Pembunuhan Munir</td><td>2004</td><td>Pembunuhan berencana aktivis HAM</td></tr>
</tbody></table>

<h3>7. Masyarakat Majemuk Indonesia</h3>
<p>Indonesia adalah salah satu masyarakat paling majemuk di dunia. Tantangan masyarakat majemuk:</p>
<ul>
<li><strong>Konflik horizontal</strong>: antar kelompok masyarakat (suku, agama, ras)</li>
<li><strong>Diskriminasi</strong>: perlakuan berbeda berdasarkan identitas</li>
<li><strong>Segregasi</strong>: pemisahan kelompok dalam kehidupan sosial</li>
<li><strong>Marginalisasi</strong>: kelompok tertentu terpinggirkan dari akses ekonomi-sosial</li>
</ul>

<h3>8. Strategi Membangun Masyarakat Inklusif</h3>
<ul>
<li>Pendidikan multikultural yang menghargai perbedaan</li>
<li>Dialog antaragama dan antarsuku yang berkelanjutan</li>
<li>Pemberdayaan ekonomi inklusif untuk kelompok marginal</li>
<li>Penegakan hukum anti-diskriminasi yang konsisten</li>
<li>Kepemimpinan yang merefleksikan keberagaman</li>
</ul>`,
  quiz:[
    {q:'Sifat HAM yang berarti tidak dapat dicabut dan melekat sejak lahir adalah ...',opts:['Universal','Divisible','Inalienable','Positive','Relative'],ans:2,discuss:'Inalienable = tidak dapat dicabut/dipindahkan. HAM melekat pada diri manusia sejak lahir dan tidak dapat dicabut oleh siapapun, termasuk oleh negara.'},
    {q:'Generasi HAM yang mencakup hak atas pendidikan, kesehatan, dan pekerjaan disebut ...',opts:['Generasi I (hak sipil-politik)','Generasi II (hak ekonomi, sosial, budaya)','Generasi III (hak kolektif)','Generasi IV (hak digital)','Generasi V (hak lingkungan)'],ans:1,discuss:'Generasi II HAM mencakup hak ekonomi, sosial, budaya (esokbud) seperti hak atas pendidikan, pekerjaan, kesehatan, perumahan layak. Bersifat positif: negara harus aktif memenuhinya.'},
    {q:'UU yang mengatur penanganan pelanggaran HAM berat di Indonesia adalah ...',opts:['UU No. 39/1999','UU No. 26/2000','UU No. 7/1984','UU No. 40/2008','UU No. 11/2012'],ans:1,discuss:'UU No. 26 Tahun 2000 tentang Pengadilan HAM mengatur pengadilan khusus untuk pelanggaran HAM berat (genosida dan kejahatan terhadap kemanusiaan).'},
    {q:'Kewajiban negara "to fulfill" dalam konteks HAM berarti ...',opts:['Negara harus absen/tidak campur tangan','Negara mencegah pihak lain melanggar HAM warga','Negara harus aktif mengambil langkah-langkah pemenuhan HAM','Negara menghukum pelanggar HAM','Negara membuat laporan HAM ke PBB'],ans:2,discuss:'Tiga kewajiban: to respect (tidak melanggar), to protect (mencegah pihak lain melanggar), to fulfill (aktif memenuhi HAM warganya).'},
    {q:'Deklarasi Universal Hak Asasi Manusia (DUHAM) diadopsi PBB pada tahun ...',opts:['1945','1946','1947','1948','1950'],ans:3,discuss:'DUHAM (Universal Declaration of Human Rights) diadopsi dan diproklamasikan Majelis Umum PBB pada 10 Desember 1948 — diperingati sebagai Hari HAM Internasional.'},
    {q:'Pasal dalam UUD 1945 yang memuat hak-hak asasi manusia ada pada ...',opts:['Bab IV (Pasal 16–17)','Bab XA (Pasal 28A–28J)','Bab VI (Pasal 18)','Bab IX (Pasal 24–25)','Bab XIV (Pasal 33–34)'],ans:1,discuss:'Hak-hak asasi manusia dalam UUD 1945 diatur dalam Bab XA tentang Hak Asasi Manusia, Pasal 28A sampai 28J — ditambahkan dalam Amandemen II (2000).'},
    {q:'Komnas HAM bersifat ...',opts:['Di bawah Presiden','Di bawah DPR','Bagian dari Kementerian','Independen, tidak di bawah lembaga negara manapun','Di bawah MA'],ans:3,discuss:'Komnas HAM bersifat independen (mandiri), tidak di bawah lembaga atau kekuasaan negara manapun, agar dapat melaksanakan fungsi pemantauan dan pengkajian HAM secara objektif.'},
    {q:'Peristiwa yang disebut pelanggaran HAM berat karena memenuhi kriteria kejahatan terhadap kemanusiaan adalah ...',opts:['Korupsi oleh pejabat negara','Pencurian uang negara','Penculikan dan penghilangan paksa aktivis yang bersifat sistematis dan meluas','Pemalsuan dokumen','Penyalahgunaan wewenang'],ans:2,discuss:'Kejahatan terhadap kemanusiaan mencakup serangan yang meluas atau sistematis terhadap penduduk sipil — termasuk pembunuhan, penghilangan paksa, penyiksaan yang dilakukan secara terorganisir.'},
    {q:'Strategi yang paling efektif untuk membangun kohesi dalam masyarakat majemuk adalah ...',opts:['Memaksa semua kelompok berasimilasi menjadi satu budaya','Memisahkan kelompok-kelompok agar tidak berkonflik','Pendidikan multikultural + dialog lintas kelompok + penegakan anti-diskriminasi','Melarang diskusi tentang perbedaan','Hanya mengandalkan penegakan hukum'],ans:2,discuss:'Kohesi masyarakat majemuk dibangun melalui kombinasi: pendidikan multikultural (menghargai perbedaan), dialog aktif lintas kelompok, dan penegakan hukum anti-diskriminasi yang konsisten.'},
    {q:'Marginalisasi dalam konteks masyarakat majemuk berarti ...',opts:['Kelompok tertentu mendominasi ekonomi','Semua kelompok mendapat akses yang sama','Kelompok tertentu terpinggirkan dari akses ekonomi, sosial, dan politik','Pemisahan fisik antar kelompok','Konflik terbuka antar kelompok'],ans:2,discuss:'Marginalisasi = proses dimana kelompok tertentu (minoritas etnis, perempuan, difabel, dll.) terpinggirkan dan kehilangan akses terhadap sumber daya ekonomi, sosial, dan partisipasi politik.'}
  ]
});

// ─── TWK 11: Otonomi Daerah ───────────────────────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-otonomi', icon:'🏙️', label:'Otonomi Daerah & Hubungan Pusat-Daerah',
  content:`
<h2>🏙️ Otonomi Daerah & Hubungan Pusat-Daerah</h2>
<p class="mc-sub">Desentralisasi, transfer fiskal, dan tata kelola pemerintahan daerah</p>

<h3>1. Dasar Hukum Otonomi Daerah</h3>
<table class="tbl"><thead><tr><th>Dasar Hukum</th><th>Pengaturan</th></tr></thead><tbody>
<tr><td>Pasal 18 UUD 1945</td><td>Pembagian wilayah dan asas-asas pemerintahan daerah</td></tr>
<tr><td>UU No. 23 Tahun 2014</td><td>Pemerintahan Daerah (menggantikan UU 32/2004)</td></tr>
<tr><td>UU No. 1 Tahun 2022</td><td>Hubungan Keuangan antara Pemerintah Pusat dan Daerah</td></tr>
</tbody></table>

<h3>2. Asas-Asas Pemerintahan Daerah</h3>
<div class="info">
<strong>① Desentralisasi:</strong> penyerahan urusan pemerintahan dari pusat ke daerah otonom<br>
<strong>② Dekonsentrasi:</strong> pelimpahan wewenang pemerintahan dari Presiden kepada Gubernur sebagai wakil pemerintah pusat<br>
<strong>③ Tugas Pembantuan (medebewind):</strong> penugasan dari pemerintah pusat/provinsi kepada daerah untuk melaksanakan sebagian urusan pemerintahan
</div>

<h3>3. Prinsip Otonomi Daerah</h3>
<table class="tbl"><thead><tr><th>Prinsip</th><th>Makna</th></tr></thead><tbody>
<tr><td><strong>Otonomi Nyata</strong></td><td>Kewenangan berdasarkan kondisi dan potensi riil daerah</td></tr>
<tr><td><strong>Otonomi Luas</strong></td><td>Daerah berwenang mengurus semua urusan kecuali yang absolut pusat</td></tr>
<tr><td><strong>Otonomi Bertanggung Jawab</strong></td><td>Otonomi sebagai penyelenggaraan kepentingan nasional</td></tr>
</tbody></table>

<h3>4. Pembagian Urusan Pemerintahan (UU 23/2014)</h3>
<table class="tbl"><thead><tr><th>Jenis Urusan</th><th>Siapa?</th><th>Contoh</th></tr></thead><tbody>
<tr><td><strong>Absolut</strong></td><td>Pusat saja</td><td>Polugri, pertahanan, keamanan, yustisi, moneter, agama</td></tr>
<tr><td><strong>Konkuren Wajib Dasar</strong></td><td>Pusat + Prov + Kab/Kota</td><td>Pendidikan, kesehatan, PU, perumahan, sosial</td></tr>
<tr><td><strong>Konkuren Wajib Non-Dasar</strong></td><td>Pusat + Prov + Kab/Kota</td><td>Naker, pemuda-olahraga, statistik, persandian</td></tr>
<tr><td><strong>Konkuren Pilihan</strong></td><td>Pusat + Prov + Kab/Kota sesuai potensi</td><td>Pertanian, kelautan, pariwisata, industri</td></tr>
</tbody></table>

<h3>5. Transfer Fiskal ke Daerah</h3>
<table class="tbl"><thead><tr><th>Jenis Transfer</th><th>Singkatan</th><th>Tujuan</th></tr></thead><tbody>
<tr><td>Dana Alokasi Umum</td><td>DAU</td><td>Pemerataan kemampuan keuangan antar daerah</td></tr>
<tr><td>Dana Alokasi Khusus</td><td>DAK</td><td>Mendanai kegiatan khusus sesuai prioritas nasional</td></tr>
<tr><td>Dana Bagi Hasil</td><td>DBH</td><td>Bagian daerah dari penerimaan pajak dan SDA</td></tr>
<tr><td>Dana Otonomi Khusus</td><td>Otsus</td><td>Khusus Aceh, Papua, Papua Barat (2% DAU)</td></tr>
<tr><td>Dana Desa</td><td>DD</td><td>Pembangunan dan pemberdayaan desa</td></tr>
</tbody></table>

<h3>6. Kepala Daerah dan DPRD</h3>
<table class="tbl"><thead><tr><th>Daerah</th><th>Kepala Daerah</th><th>Wakil</th><th>Masa Jabatan</th></tr></thead><tbody>
<tr><td>Provinsi</td><td>Gubernur</td><td>Wakil Gubernur</td><td>5 tahun, maks. 2 periode</td></tr>
<tr><td>Kabupaten</td><td>Bupati</td><td>Wakil Bupati</td><td>5 tahun, maks. 2 periode</td></tr>
<tr><td>Kota</td><td>Walikota</td><td>Wakil Walikota</td><td>5 tahun, maks. 2 periode</td></tr>
</tbody></table>

<h3>7. Pengawasan atas Pemerintah Daerah</h3>
<ul>
<li><strong>Gubernur</strong> sebagai wakil pemerintah pusat mengawasi kabupaten/kota di bawahnya</li>
<li><strong>Kemendagri</strong> melakukan pembinaan dan pengawasan umum atas provinsi</li>
<li><strong>DPRD</strong> melakukan pengawasan atas kepala daerah di daerahnya</li>
<li><strong>BPK</strong> mengaudit keuangan daerah</li>
<li><strong>BPKP</strong> melakukan pengawasan intern pemerintah daerah</li>
</ul>`,
  quiz:[
    {q:'Asas pemerintahan daerah yang berarti penyerahan urusan pemerintahan dari pusat ke daerah otonom adalah ...',opts:['Dekonsentrasi','Desentralisasi','Tugas Pembantuan','Sentralisasi','Otonomi'],ans:1,discuss:'Desentralisasi = penyerahan urusan dari pemerintah pusat kepada daerah otonom (provinsi/kab/kota) berdasarkan asas otonomi.'},
    {q:'Dana yang bertujuan untuk pemerataan kemampuan keuangan antar daerah adalah ...',opts:['DAK','DBH','DAU','Dana Otsus','Dana Desa'],ans:2,discuss:'DAU (Dana Alokasi Umum) bertujuan untuk pemerataan kemampuan keuangan antar daerah, dihitung berdasarkan formula yang mempertimbangkan kebutuhan fiskal dan kapasitas fiskal daerah.'},
    {q:'Gubernur berkedudukan sebagai wakil pemerintah pusat di provinsi berdasarkan asas ...',opts:['Desentralisasi','Dekonsentrasi','Tugas pembantuan','Otonomi','Subsidiaritas'],ans:1,discuss:'Dekonsentrasi = pelimpahan wewenang dari Presiden kepada Gubernur sebagai WAKIL pemerintah pusat — berbeda dari desentralisasi di mana Gubernur bertindak sebagai kepala daerah otonom.'},
    {q:'Urusan yang bersifat "absolut" dan sepenuhnya menjadi kewenangan pemerintah pusat mencakup ...',opts:['Pendidikan, kesehatan, infrastruktur','Politik luar negeri, pertahanan, keamanan, yustisi, moneter, agama','Pertanian, pariwisata, industri','Olahraga, kebudayaan, ketenagakerjaan','Semua urusan tergantung kapasitas daerah'],ans:1,discuss:'6 urusan absolut: politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama — tidak dapat didelegasikan ke daerah.'},
    {q:'Dana Otonomi Khusus (Otsus) diberikan khusus kepada ...',opts:['Semua provinsi','Provinsi yang miskin saja','Aceh, Papua, dan Papua Barat (sekitar 2% dari DAU)','Provinsi di luar Jawa','Kalimantan, Sulawesi, Sumatera'],ans:2,discuss:'Dana Otsus diberikan kepada Aceh (UU 11/2006) dan Papua serta Papua Barat (UU 21/2001 jo. 2/2021), sebesar 2% dari total DAU nasional.'},
    {q:'UU yang mengatur Pemerintahan Daerah saat ini (menggantikan UU 32/2004) adalah ...',opts:['UU No. 25/2004','UU No. 23/2014','UU No. 32/2010','UU No. 1/2022','UU No. 6/2014'],ans:1,discuss:'UU No. 23 Tahun 2014 tentang Pemerintahan Daerah menggantikan UU No. 32/2004 dan menjadi landasan hukum utama penyelenggaraan pemerintahan daerah saat ini.'},
    {q:'Masa jabatan kepala daerah (Gubernur, Bupati, Walikota) adalah ...',opts:['4 tahun, maks. 3 periode','5 tahun, maks. 2 periode berturut-turut','6 tahun, maks. 2 periode','5 tahun tanpa batas periode','3 tahun, maks. 3 periode'],ans:1,discuss:'Kepala daerah menjabat selama 5 tahun dan dapat dipilih kembali maksimal 1 kali dalam jabatan yang sama, baik berturut-turut maupun tidak.'},
    {q:'Pengawasan DPRD terhadap kepala daerah termasuk dalam pelaksanaan asas ...',opts:['Desentralisasi','Dekonsentrasi','Checks and balances dalam pemerintahan daerah','Tugas pembantuan','Subsidiaritas'],ans:2,discuss:'DPRD melakukan pengawasan (oversight) terhadap kebijakan kepala daerah sebagai wujud checks and balances dalam sistem pemerintahan daerah — salah satu fungsi legislatif daerah.'},
    {q:'Dana Desa diperuntukkan bagi ...',opts:['Dana operasional kecamatan','Pembangunan dan pemberdayaan masyarakat desa','Dana gaji kepala desa','Dana pembangunan kabupaten','Dana pendidikan desa saja'],ans:1,discuss:'Dana Desa (UU No. 6/2014 tentang Desa) diperuntukkan bagi pembangunan dan pemberdayaan masyarakat desa — dikelola secara langsung oleh pemerintah desa.'},
    {q:'Prinsip "otonomi bertanggung jawab" dalam desentralisasi berarti ...',opts:['Daerah tidak perlu laporan ke pusat','Daerah bebas tanpa pengawasan apapun','Otonomi dilaksanakan untuk penyelenggaraan kepentingan nasional dalam kerangka NKRI','Daerah bisa membentuk angkatan perang sendiri','Kepala daerah tidak bertanggung jawab ke DPRD'],ans:2,discuss:'Otonomi bertanggung jawab = otonomi dilaksanakan bukan untuk kepentingan sempit daerah, melainkan untuk penyelenggaraan kepentingan nasional, kemakmuran rakyat, dalam kerangka NKRI.'}
  ]
});

// ─── TWK 12: ASN & Reformasi Birokrasi (BARU) ────────────────────────────
MATERI_DATA.twk.push({
  id:'twk-asn', icon:'👨‍💼', label:'ASN & Reformasi Birokrasi',
  content:`
<h2>👨‍💼 ASN & Reformasi Birokrasi</h2>
<p class="mc-sub">Aparatur Sipil Negara, manajemen ASN, dan reformasi birokrasi Indonesia</p>

<h3>1. Dasar Hukum ASN</h3>
<table class="tbl"><thead><tr><th>Peraturan</th><th>Isi Pokok</th></tr></thead><tbody>
<tr><td><strong>UU No. 5 Tahun 2014</strong></td><td>Aparatur Sipil Negara — dasar hukum utama ASN</td></tr>
<tr><td><strong>UU No. 20 Tahun 2023</strong></td><td>Perubahan UU ASN — Pegawai Pemerintah Non-Pegawai Negeri (P3K)</td></tr>
<tr><td><strong>PP No. 11 Tahun 2017</strong></td><td>Manajemen PNS</td></tr>
<tr><td><strong>PP No. 17 Tahun 2020</strong></td><td>Perubahan PP Manajemen PNS</td></tr>
</tbody></table>

<h3>2. Jenis ASN</h3>
<table class="tbl"><thead><tr><th>Jenis</th><th>Karakter</th><th>Status</th></tr></thead><tbody>
<tr><td><strong>PNS (Pegawai Negeri Sipil)</strong></td><td>Pegawai tetap, NIP, hak pensiun</td><td>Paling lengkap haknya</td></tr>
<tr><td><strong>PPPK (P3K)</strong></td><td>Pegawai tidak tetap berbasis kontrak 1–5 tahun, dapat diperpanjang</td><td>Tidak otomatis pensiun (kecuali UU 20/2023)</td></tr>
</tbody></table>

<h3>3. Nilai Dasar ASN — BerAKHLAK</h3>
<table class="tbl"><thead><tr><th>Nilai</th><th>Deskripsi Singkat</th></tr></thead><tbody>
<tr><td><strong>Ber</strong>orientasi Pelayanan</td><td>Memahami dan memenuhi kebutuhan masyarakat; ramah, cekatan, solutif, dapat diandalkan</td></tr>
<tr><td><strong>A</strong>kuntabel</td><td>Bertanggung jawab atas kepercayaan; melaksanakan tugas dengan jujur, cermat, disiplin, berintegritas</td></tr>
<tr><td><strong>K</strong>ompeten</td><td>Terus belajar dan mengembangkan kapabilitas; melaksanakan tugas dengan kualitas terbaik</td></tr>
<tr><td><strong>H</strong>armonis</td><td>Menghargai setiap orang; suka menolong; membangun lingkungan kerja yang kondusif</td></tr>
<tr><td><strong>L</strong>oyal</td><td>Berdedikasi dan mengutamakan kepentingan bangsa dan negara</td></tr>
<tr><td><strong>A</strong>daptif</td><td>Terus berinovasi dan antusias dalam menggerakkan dan menghadapi perubahan</td></tr>
<tr><td><strong>K</strong>olaboratif</td><td>Membangun kerjasama yang sinergis</td></tr>
</tbody></table>

<h3>4. Fungsi dan Tugas ASN</h3>
<div class="info">
<strong>3 Fungsi ASN:</strong><br>
① Pelaksana kebijakan publik<br>
② Pelayan publik<br>
③ Perekat dan pemersatu bangsa<br><br>
<strong>Tugas:</strong> melaksanakan kebijakan publik yang dibuat pejabat pembina kepegawaian; memberikan pelayanan publik yang profesional dan berkualitas; mempererat persatuan dan kesatuan NKRI.
</div>

<h3>5. Larangan ASN (Netralitas)</h3>
<ul>
<li>Menjadi anggota atau pengurus partai politik</li>
<li>Ikut serta aktif dalam kampanye pemilu/pilkada</li>
<li>Menyalahgunakan wewenang jabatan untuk kepentingan politik</li>
<li>Membuat keputusan yang menguntungkan pihak tertentu dalam pemilu</li>
</ul>
<div class="hl"><strong>ASN harus netral</strong> dalam pemilu dan pilkada. Pelanggaran netralitas ditangani KASN (Komisi Aparatur Sipil Negara) dan dapat berujung sanksi.</div>

<h3>6. Grand Design Reformasi Birokrasi</h3>
<p>Reformasi birokrasi 2010–2025 berfokus pada 3 sasaran:</p>
<table class="tbl"><thead><tr><th>Sasaran</th><th>Indikator</th></tr></thead><tbody>
<tr><td>Birokrasi bersih dan akuntabel</td><td>Indeks korupsi meningkat, opini WTP dari BPK</td></tr>
<tr><td>Birokrasi efektif dan efisien</td><td>Waktu layanan berkurang, biaya administrasi turun</td></tr>
<tr><td>Birokrasi yang memiliki pelayanan publik berkualitas</td><td>Indeks kepuasan masyarakat meningkat</td></tr>
</tbody></table>

<h3>7. KASN (Komisi Aparatur Sipil Negara)</h3>
<p>Dibentuk berdasarkan UU No. 5/2014. Fungsi: mengawasi pelaksanaan norma dasar, kode etik, dan kode perilaku ASN, serta penerapan sistem merit dalam kebijakan dan manajemen ASN.</p>`,
  quiz:[
    {q:'UU yang menjadi dasar hukum utama Aparatur Sipil Negara (ASN) adalah ...',opts:['UU No. 43/1999','UU No. 5/2014','UU No. 32/2004','UU No. 11/2017','UU No. 20/2003'],ans:1,discuss:'UU No. 5 Tahun 2014 tentang Aparatur Sipil Negara adalah dasar hukum utama yang mengatur kedudukan, hak, kewajiban, dan manajemen ASN Indonesia.'},
    {q:'BerAKHLAK adalah nilai dasar ASN yang terdiri dari 7 nilai. Yang merupakan kepanjangan huruf A yang pertama adalah ...',opts:['Adaptif','Akuntabel','Aktif','Amanah','Ahli'],ans:1,discuss:'BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif. A pertama = Akuntabel.'},
    {q:'Perbedaan utama antara PNS dan PPPK adalah ...',opts:['PNS lebih rendah dari PPPK','PPPK hanya untuk jabatan teknis','PNS berstatus pegawai tetap dengan pensiun; PPPK berstatus kontrak','PPPK lebih senior dari PNS','Tidak ada perbedaan'],ans:2,discuss:'PNS = pegawai tetap dengan NIP dan hak pensiun. PPPK = pegawai tidak tetap berbasis kontrak yang dapat diperpanjang — tidak memiliki hak pensiun otomatis (kecuali perubahan UU 20/2023).'},
    {q:'Salah satu larangan ASN terkait netralitas adalah ...',opts:['Memilih dalam pemilu','Memiliki pandangan politik','Ikut serta aktif dalam kampanye pemilu/pilkada','Membaca berita politik','Berdiskusi tentang kebijakan publik'],ans:2,discuss:'ASN dilarang ikut serta aktif dalam kampanye pemilu/pilkada. ASN tetap memiliki hak memilih, namun tidak boleh berkampanye atau menyalahgunakan jabatan untuk kepentingan politik.'},
    {q:'Fungsi ASN sebagai "perekat dan pemersatu bangsa" berarti ...',opts:['Memimpin pasukan bela negara','Menjaga unity keberagaman dalam pelaksanaan tugas dan pelayanan','Menulis lagu kebangsaan','Memaksa integrasi budaya','Melapor aktivitas separatisme'],ans:1,discuss:'ASN sebagai perekat dan pemersatu bangsa berarti dalam melaksanakan tugas selalu mengutamakan nilai-nilai persatuan, menghargai keberagaman, dan tidak melakukan diskriminasi.'},
    {q:'Lembaga yang berwenang mengawasi netralitas dan penerapan sistem merit ASN adalah ...',opts:['Kemenpan RB','BKN','KASN (Komisi Aparatur Sipil Negara)','KPK','Ombudsman'],ans:2,discuss:'KASN (Komisi Aparatur Sipil Negara) dibentuk UU No. 5/2014 berwenang mengawasi norma dasar, kode etik, dan kode perilaku ASN, serta penerapan sistem merit.'},
    {q:'Nilai BerAKHLAK "Adaptif" dalam konteks ASN berarti ...',opts:['Hanya mengikuti perintah atasan','Menolak perubahan karena berisiko','Terus berinovasi dan antusias dalam menggerakkan dan menghadapi perubahan','Beradaptasi hanya jika ada instruksi','Menghindari tugas baru'],ans:2,discuss:'Nilai Adaptif = ASN terus berinovasi, aktif mengembangkan kreativitas, dan antusias menghadapi serta mendorong perubahan yang positif.'},
    {q:'3 sasaran utama Reformasi Birokrasi Indonesia adalah ...',opts:['Efisiensi, efektivitas, dan produktivitas','Birokrasi bersih dan akuntabel; efektif dan efisien; pelayanan publik berkualitas','Deregulasi, desentralisasi, digitalisasi','SDM unggul, teknologi canggih, anggaran besar','Transparansi, partisipasi, akuntabilitas'],ans:1,discuss:'Grand Design Reformasi Birokrasi 2010-2025 menargetkan: (1) birokrasi bersih dan akuntabel, (2) birokrasi efektif dan efisien, (3) birokrasi yang memiliki pelayanan publik berkualitas.'},
    {q:'Nilai BerAKHLAK "Harmonis" menekankan pentingnya ...',opts:['Menyamakan semua pendapat','Menghindari konflik dengan cara apapun','Menghargai setiap orang dan membangun lingkungan kerja yang kondusif','Setuju dengan semua kebijakan','Tidak pernah berselisih dengan rekan'],ans:2,discuss:'Harmonis = menghargai setiap orang apapun latar belakangnya, suka menolong, dan aktif membangun lingkungan kerja yang kondusif dan saling mendukung.'},
    {q:'Sistem merit dalam manajemen ASN berarti seleksi dan promosi berdasarkan ...',opts:['Senioritas (masa kerja)','Hubungan dengan pejabat berwenang','Kompetensi, kualifikasi, dan kinerja secara objektif','Golongan dan eselon saja','Rekomendasi atasan langsung'],ans:2,discuss:'Sistem merit = manajemen ASN berdasarkan pada kualifikasi, kompetensi, dan kinerja secara adil dan wajar — bukan nepotisme, korupsi, atau diskriminasi.'}
  ]
});

// ═══════════════════════════════════════════════════════════════════════
// TIU — TES INTELEGENSI UMUM (10 Sub-Materi)
// ═══════════════════════════════════════════════════════════════════════

MATERI_DATA.tiu.push({
  id:'tiu-sinonim', icon:'📖', label:'Sinonim & Antonim',
  content:`
<h2>📖 Sinonim & Antonim</h2>
<p class="mc-sub">Persamaan kata, lawan kata, dan kekayaan kosakata bahasa Indonesia</p>

<h3>1. Sinonim (Persamaan Kata)</h3>
<p>Sinonim adalah kata yang memiliki makna sama atau mirip dengan kata lain. Meski maknanya serupa, sinonim sering berbeda dalam:</p>
<ul>
<li><strong>Nuansa</strong>: "mati" vs "meninggal" vs "mangkat" — sama-sama "tidak hidup" tapi berbeda formalitasnya</li>
<li><strong>Konteks</strong>: "lihat" vs "amati" — amati lebih teliti dan lama</li>
<li><strong>Tingkat intensitas</strong>: "marah" vs "murka" — murka lebih ekstrem</li>
</ul>

<h3>2. Kelompok Sinonim Penting SKD</h3>
<table class="tbl"><thead><tr><th>Kata</th><th>Sinonim Utama</th><th>Nuansa</th></tr></thead><tbody>
<tr><td>Absolut</td><td>Mutlak, sempurna, penuh</td><td>Tanpa syarat/pengecualian</td></tr>
<tr><td>Pragmatis</td><td>Praktis, realistis, berorientasi hasil</td><td>Fokus pada dampak nyata</td></tr>
<tr><td>Rekonsiliasi</td><td>Perdamaian, pemulihan hubungan</td><td>Proses, bukan hasil</td></tr>
<tr><td>Anomali</td><td>Penyimpangan, keanehan, irregularitas</td><td>Bertentangan dengan pola normal</td></tr>
<tr><td>Urgensi</td><td>Kemendesakan, kebutuhan segera</td><td>Tekanan waktu</td></tr>
<tr><td>Komprehensif</td><td>Menyeluruh, lengkap, inklusif</td><td>Mencakup semua aspek</td></tr>
<tr><td>Implementasi</td><td>Pelaksanaan, penerapan, eksekusi</td><td>Dari rencana ke aksi</td></tr>
<tr><td>Afirmasi</td><td>Penegasan, konfirmasi positif</td><td>Memperkuat keyakinan</td></tr>
<tr><td>Sintesis</td><td>Perpaduan, penggabungan, integrasi</td><td>Membuat sesuatu yang baru dari bagian-bagian</td></tr>
<tr><td>Paradigma</td><td>Kerangka berpikir, pola pikir dasar</td><td>Fundamen cara melihat dunia</td></tr>
<tr><td>Moratorium</td><td>Penghentian sementara, penangguhan</td><td>Jeda bukan penghentian permanen</td></tr>
<tr><td>Inaugurasi</td><td>Pelantikan, peresmian</td><td>Upacara formal awal</td></tr>
<tr><td>Arbitrase</td><td>Penyelesaian sengketa via pihak ketiga</td><td>Di luar pengadilan</td></tr>
<tr><td>Perseveransi</td><td>Ketekunan, ketabahan, kegigihan</td><td>Pantang menyerah saat sulit</td></tr>
<tr><td>Epistemologi</td><td>Teori pengetahuan, filsafat ilmu</td><td>Cabang filsafat</td></tr>
</tbody></table>

<h3>3. Antonim (Lawan Kata)</h3>
<p>Antonim adalah kata yang maknanya berlawanan. Ada 3 jenis antonim:</p>
<div class="info">
<strong>① Antonim Mutlak:</strong> berlawanan total — hidup ↔ mati, benar ↔ salah<br>
<strong>② Antonim Gradual:</strong> berlawanan dalam skala — panas ↔ dingin (ada hangat di tengah), besar ↔ kecil<br>
<strong>③ Antonim Relasional:</strong> saling membutuhkan — suami ↔ istri, guru ↔ murid, jual ↔ beli
</div>

<h3>4. Pasangan Antonim Penting SKD</h3>
<table class="tbl"><thead><tr><th>Kata</th><th>Antonim</th><th>Tipe</th></tr></thead><tbody>
<tr><td>Eksplisit</td><td>Implisit/Tersirat</td><td>Mutlak</td></tr>
<tr><td>Stagnan</td><td>Berkembang/Dinamis</td><td>Gradual</td></tr>
<tr><td>Homogen</td><td>Heterogen/Beragam</td><td>Mutlak</td></tr>
<tr><td>Represif</td><td>Preventif/Pencegahan</td><td>Relasional</td></tr>
<tr><td>Deduktif</td><td>Induktif/Khusus ke umum</td><td>Relasional</td></tr>
<tr><td>Sentralisasi</td><td>Desentralisasi</td><td>Relasional</td></tr>
<tr><td>Fleksibel</td><td>Kaku/Rigid/Infleksibel</td><td>Gradual</td></tr>
<tr><td>Konvensional</td><td>Inovatif/Non-konvensional</td><td>Gradual</td></tr>
<tr><td>Global</td><td>Lokal/Regional</td><td>Gradual</td></tr>
<tr><td>Destruksi</td><td>Konstruksi/Pembangunan</td><td>Mutlak</td></tr>
<tr><td>Ofensif</td><td>Defensif/Bertahan</td><td>Relasional</td></tr>
<tr><td>Makro</td><td>Mikro</td><td>Gradual</td></tr>
<tr><td>Introvert</td><td>Ekstrovert</td><td>Gradual</td></tr>
<tr><td>Volunter</td><td>Terpaksa/Diwajibkan</td><td>Mutlak</td></tr>
</tbody></table>

<h3>5. Strategi Mengerjakan Soal Sinonim/Antonim</h3>
<ul>
<li>Pecah kata asing: awalan/sufiks membantu (de- = mengurangi; pro- = mendukung; re- = kembali)</li>
<li>Gunakan konteks kalimat jika tersedia</li>
<li>Eliminasi opsi yang jelas salah, lalu pilih yang paling tepat</li>
<li>Hati-hati dengan jebakan sinonim parsial (mirip tapi beda nuansa)</li>
</ul>`,
  quiz:[
    {q:'Sinonim kata "ABSOLUT" yang paling tepat adalah ...',opts:['Relatif','Mutlak','Parsial','Kondisional','Sementara'],ans:1,discuss:'Absolut berarti tidak terbatas, tidak terikat syarat. Sinonimnya: mutlak, sempurna, penuh, total, tanpa pengecualian.'},
    {q:'Antonim kata "EKSPLISIT" adalah ...',opts:['Jelas','Tegas','Implisit','Tersurat','Terbuka'],ans:2,discuss:'Eksplisit = dinyatakan secara tegas dan jelas. Antonim: implisit = tersirat, tidak dinyatakan langsung, tersembunyi.'},
    {q:'Sinonim kata "REKONSILIASI" adalah ...',opts:['Permusuhan','Perdamaian/pemulihan hubungan','Pemisahan','Konfrontasi','Perpecahan'],ans:1,discuss:'Rekonsiliasi = proses pemulihan hubungan yang sebelumnya rusak. Sinonim: perdamaian, pemulihan hubungan, permaafan.'},
    {q:'Antonim kata "STAGNAN" adalah ...',opts:['Diam','Beku','Berkembang/Dinamis','Tetap','Stagnan'],ans:2,discuss:'Stagnan = tidak bergerak, tidak berkembang, mandek. Antonim: berkembang, dinamis, progresif, bergerak maju.'},
    {q:'Sinonim kata "ANOMALI" adalah ...',opts:['Keteraturan','Penyimpangan/Keanehan','Normalitas','Konsistensi','Keseimbangan'],ans:1,discuss:'Anomali = sesuatu yang menyimpang dari aturan/pola yang diharapkan. Sinonim: penyimpangan, keanehan, ketidaknormalan, irregularitas.'},
    {q:'Antonim kata "REPRESIF" adalah ...',opts:['Keras','Tegas','Preventif','Kejam','Brutal'],ans:2,discuss:'Represif = menekan, menghukum setelah kejadian. Antonim: preventif = mencegah sebelum kejadian terjadi.'},
    {q:'Sinonim kata "MORATORIUM" adalah ...',opts:['Percepatan','Penghentian sementara/Penangguhan','Pembatalan permanen','Hukuman','Penalti'],ans:1,discuss:'Moratorium = penangguhan sementara suatu kegiatan. Sinonim: penghentian sementara, penangguhan, jeda kebijakan.'},
    {q:'Antonim kata "HOMOGEN" adalah ...',opts:['Seragam','Sejenis','Heterogen/Beragam','Satu','Tunggal'],ans:2,discuss:'Homogen = seragam, sejenis. Antonim: heterogen = beragam, berbeda-beda jenisnya.'},
    {q:'Sinonim kata "PERSEVERANSI" adalah ...',opts:['Kemalasan','Ketekunan/Ketabahan','Kebingungan','Kepanikan','Keengganan'],ans:1,discuss:'Perseveransi = ketekunan, ketabahan dalam menghadapi kesulitan. Sinonim: ketekunan, ketabahan, kegigihan, persistensi.'},
    {q:'Antonim kata "DEDUKTIF" adalah ...',opts:['Umum ke khusus','Formal','Induktif/Khusus ke umum','Silogisme','Sistematis'],ans:2,discuss:'Deduktif = penalaran dari umum ke khusus. Antonim: induktif = penalaran dari khusus (fakta spesifik) ke umum.'}
  ]
});

MATERI_DATA.tiu.push({
  id:'tiu-analogi', icon:'🔗', label:'Analogi Kata',
  content:`
<h2>🔗 Analogi Kata</h2>
<p class="mc-sub">Menemukan hubungan logis antar pasangan kata</p>

<h3>1. Pengertian Analogi</h3>
<p>Analogi kata menguji kemampuan menemukan <strong>hubungan logis</strong> yang sama antara dua pasangan kata. Format: <strong>A : B = C : ?</strong> — temukan D yang memiliki hubungan dengan C sama seperti hubungan A dengan B.</p>

<h3>2. Jenis-Jenis Hubungan Analogi</h3>
<table class="tbl"><thead><tr><th>Jenis Hubungan</th><th>Contoh</th><th>Pola</th></tr></thead><tbody>
<tr><td><strong>Alat & Fungsi</strong></td><td>DOKTER : STETOSKOP</td><td>Profesi → alat khasnya</td></tr>
<tr><td><strong>Bagian & Keseluruhan</strong></td><td>TULANG : RANGKA</td><td>Komponen → struktur yang dibentuk</td></tr>
<tr><td><strong>Sebab & Akibat</strong></td><td>GRAVITASI : JATUH</td><td>Penyebab → efek yang ditimbulkan</td></tr>
<tr><td><strong>Ilmu & Obyek Studi</strong></td><td>GEMPA : SEISMOLOGI</td><td>Fenomena → ilmu yang mempelajari</td></tr>
<tr><td><strong>Media & Karya</strong></td><td>PELUKIS : KANVAS</td><td>Seniman → media berkarya</td></tr>
<tr><td><strong>Unit & Karya Sastra</strong></td><td>PUISI : BAIT</td><td>Jenis karya → unit pembentuknya</td></tr>
<tr><td><strong>Stadium Perkembangan</strong></td><td>KUPU-KUPU : KEPOMPONG</td><td>Hewan dewasa → stadium sebelumnya</td></tr>
<tr><td><strong>Lembaga & Fungsi</strong></td><td>PARLEMEN : LEGISLASI</td><td>Institusi → fungsi utamanya</td></tr>
<tr><td><strong>Instrumen & Besaran</strong></td><td>KOMPAS : ARAH</td><td>Alat ukur → yang diukur</td></tr>
<tr><td><strong>Suhu & Efek Termal</strong></td><td>PANAS : EKSPANSI</td><td>Kondisi → perubahan fisik yang terjadi</td></tr>
<tr><td><strong>Sumber & Manfaat</strong></td><td>BUKU : PENGETAHUAN</td><td>Sumber → nilai/manfaat diperoleh</td></tr>
<tr><td><strong>Spesialis & Proses</strong></td><td>BIDAN : PERSALINAN</td><td>Profesi spesialis → proses yang ditangani</td></tr>
</tbody></table>

<h3>3. Strategi Mengerjakan Analogi</h3>
<div class="info">
<strong>Langkah:</strong><br>
① Tentukan hubungan A ke B dengan kalimat yang spesifik<br>
② Jangan hanya "hubungan umum" — cari hubungan yang paling tepat dan spesifik<br>
③ Terapkan hubungan yang sama dari C ke D<br>
④ Jika ada lebih dari satu opsi yang terlihat benar, kembali ke hubungan yang paling spesifik<br><br>
<strong>Perangkap:</strong><br>
• Jebakan tema/topik yang sama tapi hubungan berbeda<br>
• Urutan dibalik (A:B ≠ B:A dalam banyak kasus)<br>
• Hubungan yang terlalu umum menghasilkan banyak opsi yang terlihat benar
</div>

<h3>4. Contoh Soal Analogi Sulit</h3>
<table class="tbl"><thead><tr><th>Analogi</th><th>Hubungan</th><th>Jawaban</th></tr></thead><tbody>
<tr><td>TERMOSTAT : SUHU = TIMBANGAN : ?</td><td>Alat → besaran yang diatur/diukur</td><td>BERAT</td></tr>
<tr><td>SUMSUM : TULANG = INTI : ?</td><td>Bagian terdalam → struktur yang memuatnya</td><td>SEL</td></tr>
<tr><td>HIPOTESIS : PENELITIAN = BLUEPRINT : ?</td><td>Rancangan awal → proses yang direncanakan</td><td>KONSTRUKSI</td></tr>
<tr><td>TERAPI : PENYEMBUHAN = PENDIDIKAN : ?</td><td>Proses → tujuan akhirnya</td><td>PENGEMBANGAN KOMPETENSI</td></tr>
<tr><td>VAKSIN : PENYAKIT = PENDIDIKAN : ?</td><td>Instrumen → kondisi negatif yang dicegah</td><td>KEBODOHAN</td></tr>
<tr><td>PARLEMEN : LEGISLASI = EKSEKUTIF : ?</td><td>Lembaga → fungsi khas konstitusionalnya</td><td>MELAKSANAKAN KEBIJAKAN</td></tr>
</tbody></table>`,
  quiz:[
    {q:'DOKTER : STETOSKOP = HAKIM : ...',opts:['Jaksa','Palu/Gavel','Hukum','Sidang','Vonis'],ans:1,discuss:'Dokter menggunakan stetoskop sebagai alat khas profesinya. Hakim menggunakan palu (gavel) sebagai alat khas profesinya di persidangan.'},
    {q:'PUISI : BAIT = PROSA : ...',opts:['Rima','Sajak','Paragraf','Kata','Kalimat'],ans:2,discuss:'Puisi tersusun dari bait-bait. Prosa tersusun dari paragraf-paragraf. Analogi: unit pembentuk jenis karya sastra masing-masing.'},
    {q:'GRAVITASI : JATUH = MAGNET : ...',opts:['Besi','Kutub','Tarikan/Gaya tarik','Utara','Selatan'],ans:2,discuss:'Gravitasi menyebabkan benda jatuh (efek gaya). Magnet menyebabkan tarikan pada benda magnetik. Analogi: gaya fisika dan efek yang ditimbulkannya.'},
    {q:'CUACA : METEOROLOGI = GEMPA BUMI : ...',opts:['Geologi','Seismologi','Vulkanologi','Hidrologi','Geografi'],ans:1,discuss:'Cuaca dipelajari dalam meteorologi. Gempa bumi dipelajari dalam seismologi. Analogi: fenomena alam dan cabang ilmu yang mempelajarinya.'},
    {q:'PELUKIS : KANVAS = PENULIS : ...',opts:['Pena','Kata','Kertas','Buku','Tinta'],ans:2,discuss:'Pelukis bekerja di atas kanvas (media/tempat berkarya). Penulis bekerja di atas kertas (media/tempat berkarya). Analogi: seniman dan media tempat berkarya.'},
    {q:'KUPU-KUPU : KEPOMPONG = KATAK : ...',opts:['Kolam','Berudu/Kecebong','Telur','Sawah','Lumpur'],ans:1,discuss:'Kupu-kupu berasal dari kepompong (stadium sebelum dewasa). Katak berasal dari berudu/kecebong. Analogi: hewan dewasa dan stadium juvenil sebelumnya.'},
    {q:'KOMPAS : ARAH = BAROMETER : ...',opts:['Jarak','Tekanan udara','Suhu','Ketinggian','Kecepatan angin'],ans:1,discuss:'Kompas mengukur/menunjukkan arah. Barometer mengukur tekanan udara. Analogi: instrumen pengukur dan besaran yang diukur.'},
    {q:'BUKU : PENGETAHUAN = MAKANAN : ...',opts:['Rasa','Lapar','Energi/Nutrisi','Tumbuhan','Dapur'],ans:2,discuss:'Buku memberikan pengetahuan (manfaat non-fisik). Makanan memberikan energi/nutrisi (manfaat fisik). Analogi: sumber dan manfaat yang diperoleh.'},
    {q:'PARLEMEN : LEGISLASI = PENGADILAN : ...',opts:['Polisi','Eksekusi hukum','Adjudikasi/Peradilan','Administrasi','Pidana'],ans:2,discuss:'Parlemen bertugas membuat legislasi. Pengadilan bertugas melakukan adjudikasi/peradilan. Analogi: lembaga dan fungsi utamanya dalam sistem hukum.'},
    {q:'HIPOTESIS : PENELITIAN = BLUEPRINT : ...',opts:['Arsitek','Konstruksi/Pembangunan','Desain','Gambar','Material'],ans:1,discuss:'Hipotesis adalah rancangan awal sebelum penelitian. Blueprint adalah rancangan awal sebelum konstruksi/pembangunan. Analogi: dokumen rancangan awal dan proses yang direncanakan.'}
  ]
});

MATERI_DATA.tiu.push({
  id:'tiu-bacaan', icon:'📄', label:'Pemahaman Bacaan',
  content:`
<h2>📄 Pemahaman Bacaan</h2>
<p class="mc-sub">Strategi membaca efektif, identifikasi gagasan utama, dan inferensi dari teks</p>

<h3>1. Jenis Pertanyaan Pemahaman Bacaan</h3>
<table class="tbl"><thead><tr><th>Jenis Soal</th><th>Yang Dicari</th><th>Strategi</th></tr></thead><tbody>
<tr><td><strong>Gagasan Utama</strong></td><td>Inti paragraf/bacaan</td><td>Cari kalimat yang mencakup semua isi, biasanya awal/akhir paragraf</td></tr>
<tr><td><strong>Detail/Fakta</strong></td><td>Informasi spesifik dari teks</td><td>Scan teks, cari kata kunci soal</td></tr>
<tr><td><strong>Inferensi</strong></td><td>Kesimpulan yang tersirat</td><td>Hubungkan fakta-fakta yang ada; jangan keluar dari teks</td></tr>
<tr><td><strong>Makna Kata</strong></td><td>Arti dalam konteks</td><td>Gunakan konteks sekitar kata, bukan makna di luar teks</td></tr>
<tr><td><strong>Tujuan Penulis</strong></td><td>Mengapa teks ditulis</td><td>Perhatikan nada dan struktur argumen</td></tr>
<tr><td><strong>Yang Tidak Disebutkan</strong></td><td>Informasi yang absen</td><td>Verifikasi semua opsi terhadap teks secara eksplisit</td></tr>
</tbody></table>

<h3>2. Teknik Membaca Cepat</h3>
<div class="info">
<strong>Skimming:</strong> membaca sekilas untuk mendapat gambaran umum — fokus pada judul, subjudul, kalimat pertama/terakhir setiap paragraf.<br><br>
<strong>Scanning:</strong> mencari informasi spesifik — gerakkan mata ke bawah cepat, cari kata kunci soal.<br><br>
<strong>Close Reading:</strong> membaca detail untuk inferensi dan analisis makna mendalam.
</div>

<h3>3. Struktur Teks Ilmiah/Informatif</h3>
<ul>
<li><strong>Kalimat topik</strong>: gagasan utama paragraf — biasanya kalimat pertama</li>
<li><strong>Kalimat pendukung</strong>: bukti, contoh, detail yang mendukung gagasan utama</li>
<li><strong>Kalimat penutup</strong>: simpulan atau transisi ke paragraf berikutnya</li>
</ul>

<h3>4. Kesalahan Umum dalam Pemahaman Bacaan</h3>
<ul>
<li>Memilih jawaban berdasarkan pengetahuan luar — harus berdasarkan teks</li>
<li>Memilih jawaban yang "terdengar benar" tapi tidak ada dalam teks</li>
<li>Overgeneralisasi: menyimpulkan lebih dari yang diizinkan teks</li>
<li>Mengabaikan kata pembatas: "hanya", "selalu", "tidak pernah", "beberapa"</li>
</ul>

<h3>5. Kata-Kata Pembatas Penting</h3>
<table class="tbl"><thead><tr><th>Kata Pembatas</th><th>Makna</th><th>Implikasi</th></tr></thead><tbody>
<tr><td>Hanya / Saja</td><td>Eksklusif, tidak ada yang lain</td><td>Pernyataan sempit — mudah disalahkan</td></tr>
<tr><td>Selalu / Senantiasa</td><td>Tanpa pengecualian, 100%</td><td>Pernyataan absolut — perlu bukti kuat</td></tr>
<tr><td>Kadang-kadang / Biasanya</td><td>Tidak universal, ada pengecualian</td><td>Lebih mudah benar, lebih aman</td></tr>
<tr><td>Tidak / Bukan</td><td>Negasi</td><td>Jangan abaikan — sangat mengubah makna</td></tr>
<tr><td>Terutama / Khususnya</td><td>Prioritas, bukan eksklusif</td><td>Ada hal lain yang juga ada</td></tr>
</tbody></table>

<h3>6. Contoh Analisis Teks</h3>
<div class="hl">
<em>"Smart city bukan hanya tentang teknologi canggih, tetapi tentang penggunaan data dan teknologi untuk meningkatkan kualitas hidup warga, efisiensi layanan, dan keberlanjutan kota."</em><br><br>
<strong>Gagasan utama:</strong> Smart city = tujuannya (kualitas hidup, efisiensi, keberlanjutan), bukan teknologinya.<br>
<strong>Kata kunci:</strong> "bukan hanya... tetapi" = penegasan bahwa teknologi adalah alat, bukan tujuan.<br>
<strong>Inferensi valid:</strong> Kota dengan teknologi bagus tapi tidak meningkatkan kesejahteraan belum bisa disebut smart city.
</div>`,
  quiz:[
    {q:'Strategi membaca "skimming" digunakan untuk ...',opts:['Mencari informasi spesifik dalam teks','Mendapatkan gambaran umum isi teks dengan cepat','Membaca detail untuk analisis mendalam','Menghafal seluruh isi bacaan','Mencatat semua fakta dalam teks'],ans:1,discuss:'Skimming = membaca sekilas untuk gambaran umum — fokus pada judul, subjudul, kalimat pertama/terakhir setiap paragraf. Berbeda dari scanning (cari informasi spesifik) dan close reading (analisis mendalam).'},
    {q:'Bacaan: "Deforestasi hutan tropis tidak hanya mengancam keanekaragaman hayati, tetapi juga mempercepat perubahan iklim karena hutan menyimpan karbon dalam jumlah besar." Gagasan utama bacaan adalah ...',opts:['Hutan tropis memiliki banyak jenis flora','Deforestasi mengurangi hujan','Deforestasi berdampak ganda: mengancam biodiversitas dan mempercepat perubahan iklim','Karbon tersimpan di hutan','Perubahan iklim disebabkan oleh manusia'],ans:2,discuss:'Bacaan menyatakan dua dampak deforestasi: mengancam biodiversitas DAN mempercepat perubahan iklim. Ini adalah gagasan utama yang mencakup seluruh isi.'},
    {q:'Ketika soal pemahaman bacaan menanyakan hal yang "TIDAK disebutkan" dalam teks, strategi terbaik adalah ...',opts:['Memilih yang paling asing terdengar','Memilih berdasarkan pengetahuan umum','Verifikasi semua opsi terhadap teks — yang tidak ada di teks adalah jawaban','Memilih opsi terakhir','Memilih yang paling panjang'],ans:2,discuss:'Soal "tidak disebutkan" harus diverifikasi semua opsi langsung ke teks. Jawaban adalah pernyataan yang tidak muncul secara eksplisit maupun implisit dalam bacaan.'},
    {q:'Bacaan: "Ketahanan pangan tidak hanya tentang ketersediaan beras, tetapi mencakup diversifikasi pangan, distribusi merata, dan daya beli masyarakat." Makna "diversifikasi pangan" adalah ...',opts:['Meningkatkan produksi beras','Mengimpor pangan','Mengembangkan dan memanfaatkan beragam jenis bahan pangan selain beras','Mendistribusikan pangan ke seluruh daerah','Meningkatkan daya beli'],ans:2,discuss:'Diversifikasi pangan = mengembangkan dan mengonsumsi beragam jenis pangan, tidak bergantung pada satu komoditas (beras). Konteks bacaan memperjelas ini sebagai strategi mengurangi ketergantungan.'},
    {q:'Bacaan: "Reformasi birokrasi bertujuan menciptakan pemerintahan yang bersih, efektif, dan efisien. Namun resistensi dari dalam birokrasi sendiri sering menjadi hambatan terbesar." Hambatan utama reformasi birokrasi menurut bacaan adalah ...',opts:['Kurangnya anggaran','Resistensi dari birokrat itu sendiri','Kritik dari masyarakat','Kurangnya teknologi','Kebijakan yang tidak tepat'],ans:1,discuss:'Bacaan secara eksplisit menyatakan "resistensi dari dalam birokrasi sendiri sering menjadi hambatan terbesar." Jawaban langsung dari teks.'},
    {q:'Kesalahan paling umum dalam menjawab soal pemahaman bacaan adalah ...',opts:['Membaca terlalu cepat','Memilih jawaban berdasarkan pengetahuan luar yang tidak ada dalam teks','Mencari kata kunci','Membaca seluruh teks','Mencoret opsi yang salah'],ans:1,discuss:'Kesalahan terbesar: memilih berdasarkan pengetahuan luar yang "terdengar benar" padahal tidak ada atau bertentangan dengan teks. Jawaban harus selalu berbasis teks.'},
    {q:'Bacaan: "Manajemen waktu yang efektif bukan tentang mengerjakan lebih banyak hal, melainkan tentang mengerjakan hal-hal yang tepat pada waktu yang tepat." Prinsip utama pernyataan ini adalah ...',opts:['Kerja keras mengalahkan segalanya','Kuantitas lebih penting dari kualitas','Efektivitas bergantung pada prioritas dan ketepatan, bukan sekadar volume','Manajemen waktu berarti selalu sibuk','Waktu luang adalah pemborosan'],ans:2,discuss:'Kata kunci "hal yang tepat pada waktu yang tepat" = prinsip prioritas dan efektivitas, bukan kuantitas atau kesibukan semata.'},
    {q:'Kata pembatas "selalu" dalam sebuah pernyataan menandakan bahwa pernyataan tersebut ...',opts:['Mudah dibuktikan kebenarannya','Pernyataan absolut tanpa pengecualian yang mudah dibantah','Hanya berlaku kadang-kadang','Merupakan opini','Bersifat relatif'],ans:1,discuss:'"Selalu" adalah kata pembatas absolut — berlaku 100% tanpa pengecualian. Pernyataan dengan "selalu" mudah dibantah dengan satu pengecualian saja.'},
    {q:'Bacaan: "Transparansi dalam penggunaan anggaran publik bukan hanya kewajiban hukum, tetapi merupakan fondasi kepercayaan antara pemerintah dan masyarakat." Transparansi anggaran menurut bacaan ini adalah ...',opts:['Hanya masalah teknis akuntansi','Kewajiban yang opsional','Dasar legitimasi dan kepercayaan publik terhadap pemerintahan','Hanya untuk kepentingan audit','Hal yang membebani birokrasi'],ans:2,discuss:'Bacaan menyatakan transparansi bukan hanya kewajiban hukum tetapi "fondasi kepercayaan" — ini menunjukkan dimensi legitimasi dan kepercayaan publik sebagai makna utama.'},
    {q:'Kalimat topik dalam sebuah paragraf biasanya ...',opts:['Selalu ada di kalimat terakhir','Berisi detail dan contoh','Mengandung gagasan utama paragraf, biasanya kalimat pertama','Hanya ada dalam paragraf terakhir teks','Berupa kutipan dari sumber lain'],ans:2,discuss:'Kalimat topik = kalimat yang mengandung gagasan utama paragraf. Dalam teks informatif, biasanya ada di kalimat pertama, namun bisa juga di akhir (paragraf induktif).'}
  ]
});

MATERI_DATA.tiu.push({
  id:'tiu-deret', icon:'🔢', label:'Deret Angka & Pola',
  content:`
<h2>🔢 Deret Angka & Pola</h2>
<p class="mc-sub">Pola aritmetika, geometri, Fibonacci, dan deret khusus</p>

<h3>1. Jenis-Jenis Deret Angka</h3>
<table class="tbl"><thead><tr><th>Jenis</th><th>Pola</th><th>Contoh</th><th>Rumus Umum</th></tr></thead><tbody>
<tr><td><strong>Aritmetika</strong></td><td>Selisih tetap (+/-)</td><td>2, 5, 8, 11, 14</td><td>a_n = a + (n-1)d</td></tr>
<tr><td><strong>Geometri</strong></td><td>Rasio tetap (×/÷)</td><td>3, 6, 12, 24, 48</td><td>a_n = a × r^(n-1)</td></tr>
<tr><td><strong>Kuadrat</strong></td><td>n² atau selisih bertambah</td><td>1, 4, 9, 16, 25</td><td>a_n = n²</td></tr>
<tr><td><strong>Kubik</strong></td><td>n³</td><td>1, 8, 27, 64, 125</td><td>a_n = n³</td></tr>
<tr><td><strong>Fibonacci</strong></td><td>Jumlah dua suku sebelumnya</td><td>1, 1, 2, 3, 5, 8, 13, 21</td><td>F_n = F_(n-1) + F_(n-2)</td></tr>
<tr><td><strong>Prima</strong></td><td>Bilangan prima berurutan</td><td>2, 3, 5, 7, 11, 13, 17, 19</td><td>—</td></tr>
<tr><td><strong>Faktorial</strong></td><td>n!</td><td>1, 2, 6, 24, 120, 720</td><td>a_n = n!</td></tr>
<tr><td><strong>Segitiga</strong></td><td>n(n+1)/2</td><td>0, 1, 3, 6, 10, 15, 21</td><td>T_n = n(n+1)/2</td></tr>
</tbody></table>

<h3>2. Deret Bergantian</h3>
<p>Beberapa deret merupakan <strong>gabungan dua deret</strong> yang bergantian:</p>
<div class="info">
<strong>Contoh:</strong> 13, 11, 14, 10, 15, 9, 16, ?<br>
Deret 1 (posisi ganjil): 13, 14, 15, 16 → +1<br>
Deret 2 (posisi genap): 11, 10, 9 → -1<br>
<strong>Jawaban: 8</strong>
</div>

<h3>3. Deret dengan Selisih Bertambah</h3>
<p>Deret di mana selisih antar sukunya sendiri membentuk pola:</p>
<div class="info">
<strong>Contoh:</strong> 2, 3, 5, 8, 12, 17, 23, ?<br>
Selisih: 1, 2, 3, 4, 5, 6, → selisih berikutnya = 7<br>
<strong>Jawaban: 23 + 7 = 30</strong>
</div>

<h3>4. Deret Kuadrat Prima</h3>
<p>Pola khusus: kuadrat bilangan prima</p>
<div class="info">
4 (2²), 9 (3²), 25 (5²), 49 (7²), 121 (11²), 169 (13²), 289 (17²)
</div>

<h3>5. Deret Faktorial (n!)</h3>
<table class="tbl"><thead><tr><th>n</th><th>n!</th></tr></thead><tbody>
<tr><td>1</td><td>1</td></tr>
<tr><td>2</td><td>2</td></tr>
<tr><td>3</td><td>6</td></tr>
<tr><td>4</td><td>24</td></tr>
<tr><td>5</td><td>120</td></tr>
<tr><td>6</td><td>720</td></tr>
<tr><td>7</td><td>5.040</td></tr>
<tr><td>10</td><td>3.628.800</td></tr>
</tbody></table>

<h3>6. Deret "Harmonis" Spesial</h3>
<div class="info">
<strong>120, 60, 40, 30, 24, 20, ?</strong><br>
Pola: 120/1, 120/2, 120/3, 120/4, 120/5, 120/6 → 120/7 = 17,14... (tidak bulat)<br>
Pola lain: perhatikan 120 = LCM — suku = 120/n.<br>
<strong>Jawaban: 120/7 ≈ atau gunakan LCM yang berbeda.</strong>
</div>

<h3>7. Tips Mengerjakan Deret Angka</h3>
<ul>
<li>Hitung selisih antar suku — apakah konstan? bertambah? bertambah dengan pola?</li>
<li>Hitung rasio (pembagian) — apakah konstan?</li>
<li>Coba identifikasi apakah suku-suku adalah n², n³, n! atau prima</li>
<li>Jika tidak ketemu pola, coba pisahkan suku ganjil dan genap</li>
<li>Verifikasi pola dengan minimal 3 suku berturut-turut sebelum menyimpulkan</li>
</ul>`,
  quiz:[
    {q:'Suku berikutnya dari deret: 2, 6, 18, 54, 162, ... adalah ...',opts:['324','486','500','540','600'],ans:1,discuss:'Pola: deret geometri dengan rasio 3. 2×3=6, 6×3=18, ..., 162×3=486.'},
    {q:'Deret Fibonacci: 1, 1, 2, 3, 5, 8, 13, 21, ... suku berikutnya adalah ...',opts:['30','32','34','35','36'],ans:2,discuss:'Deret Fibonacci: setiap suku = jumlah dua suku sebelumnya. 13+21=34.'},
    {q:'Deret: 3, 7, 15, 31, 63, ... suku berikutnya adalah ...',opts:['121','125','127','130','135'],ans:2,discuss:'Pola: 2^n - 1. 2¹-1=1→2²-1=3→2³-1=7→... lebih tepat: a(n)=2a(n-1)+1. 63×2+1=127.'},
    {q:'Deret: 2, 3, 5, 7, 11, 13, 17, ... suku berikutnya adalah ...',opts:['18','19','20','21','22'],ans:1,discuss:'Deret bilangan prima berurutan: 2, 3, 5, 7, 11, 13, 17, 19, ...'},
    {q:'Deret: 1, 2, 6, 24, 120, ... suku berikutnya adalah ...',opts:['600','720','840','960','1200'],ans:1,discuss:'Pola faktorial: 1=1!, 2=2!, 6=3!, 24=4!, 120=5!, 720=6!.'},
    {q:'Deret: 13, 11, 14, 10, 15, 9, ... dua suku berikutnya adalah ...',opts:['16, 8','16, 10','17, 8','14, 8','16, 9'],ans:0,discuss:'Dua deret bergantian: ganjil (13,14,15,16,...) +1, genap (11,10,9,8,...) -1. Jawaban: 16, 8.'},
    {q:'Deret: 0, 1, 3, 6, 10, 15, 21, ... suku berikutnya adalah ...',opts:['26','27','28','29','30'],ans:2,discuss:'Bilangan segitiga = n(n+1)/2. Selisih: 1,2,3,4,5,6,7 → 21+7=28.'},
    {q:'Deret: 4, 9, 25, 49, 121, 169, ... suku berikutnya adalah ...',opts:['225','256','289','324','361'],ans:2,discuss:'Kuadrat bilangan prima: 2²=4, 3²=9, 5²=25, 7²=49, 11²=121, 13²=169, 17²=289.'},
    {q:'Deret: 2, 4, 12, 48, 240, ... suku berikutnya adalah ...',opts:['960','1200','1440','1680','1920'],ans:2,discuss:'Pola: dikalikan 2, 3, 4, 5, 6, ... → 2×2=4, 4×3=12, 12×4=48, 48×5=240, 240×6=1440.'},
    {q:'Deret: 120, 60, 40, 30, 24, ... suku berikutnya adalah ...',opts:['18','20','21','22','25'],ans:1,discuss:'Pola: 120=120/1, 60=120/2, 40=120/3, 30=120/4, 24=120/5, 20=120/6.'}
  ]
});

MATERI_DATA.tiu.push({
  id:'tiu-aritmetika', icon:'➗', label:'Aritmetika & Aljabar',
  content:`
<h2>➗ Aritmetika & Aljabar</h2>
<p class="mc-sub">Operasi bilangan, persamaan, pertidaksamaan, dan aplikasi soal cerita</p>

<h3>1. Topik-Topik Aritmetika SKD</h3>
<table class="tbl"><thead><tr><th>Topik</th><th>Rumus/Prinsip</th><th>Contoh Soal</th></tr></thead><tbody>
<tr><td>Diskon Bertingkat</td><td>Diskon 2 kali: sisa = (1-d1)(1-d2) × harga</td><td>Diskon 10% lalu 20%: sisa = 0,9 × 0,8 = 72%</td></tr>
<tr><td>Bunga Majemuk</td><td>M×(1+r)^n</td><td>Rp500.000 bunga 10% per 2 th = 500.000×1,21</td></tr>
<tr><td>Perbandingan Bertingkat</td><td>Samakan nilai tengah</td><td>a:b=3:4, b:c=2:5 → a:b:c=6:8:20=3:4:10</td></tr>
<tr><td>Pekerjaan Bersama</td><td>Laju bersama = 1/A + 1/B</td><td>A 6 jam, B 4 jam → bersama = 5/12 → 12/5 jam</td></tr>
<tr><td>Kecepatan-Jarak-Waktu</td><td>v = s/t</td><td>240 km dalam 4 jam = 60 km/jam</td></tr>
<tr><td>Pipa Isi & Kuras</td><td>Laju bersih = laju isi - laju kuras</td><td>Isi 1/3, kuras 1/6 → bersih 1/6 → 6 jam</td></tr>
<tr><td>Campuran</td><td>Total zat / total campuran</td><td>Campuran konsentrasi berbeda</td></tr>
<tr><td>Logaritma</td><td>log(ab)=log a+log b, log(a^n)=n log a</td><td>log 12 = log 4 + log 3 = 2 log 2 + log 3</td></tr>
</tbody></table>

<h3>2. Deret Aritmetika & Geometri</h3>
<div class="info">
<strong>Deret Aritmetika:</strong><br>
Suku ke-n: a_n = a + (n-1)d<br>
Jumlah n suku: S_n = n/2 × (2a + (n-1)d) = n/2 × (a_1 + a_n)<br><br>
<strong>Deret Geometri:</strong><br>
Suku ke-n: a_n = a × r^(n-1)<br>
Jumlah n suku: S_n = a(r^n - 1)/(r - 1) [r≠1]
</div>

<h3>3. Persentase dan Aplikasinya</h3>
<table class="tbl"><thead><tr><th>Situasi</th><th>Rumus</th></tr></thead><tbody>
<tr><td>Harga sebelum naik x%</td><td>Harga sebelum = Harga sesudah / (1 + x/100)</td></tr>
<tr><td>Harga setelah diskon x%</td><td>Harga baru = Harga asli × (1 - x/100)</td></tr>
<tr><td>Persentase kenaikan</td><td>% = (Baru - Lama) / Lama × 100%</td></tr>
<tr><td>Bunga tunggal per tahun</td><td>Bunga = Pokok × r × t</td></tr>
<tr><td>Bunga majemuk</td><td>Nilai akhir = Pokok × (1 + r)^t</td></tr>
</tbody></table>

<h3>4. Aljabar Dasar</h3>
<div class="info">
<strong>Identitas berguna:</strong><br>
(a+b)² = a² + 2ab + b²<br>
(a-b)² = a² - 2ab + b²<br>
(a+b)(a-b) = a² - b²<br>
(x+y)² = x² + 2xy + y² → (x+y)² = x²+y²+2xy<br><br>
<strong>Contoh:</strong> x²+y²=25, xy=12 → (x+y)² = 25+24 = 49 → x+y = 7
</div>

<h3>5. Soal Pembagian / Rasio</h3>
<div class="hl">
<strong>Tips perbandingan bertingkat:</strong><br>
a:b = 3:4 dan b:c = 2:5<br>
Samakan b: b = 4 dan b = 2 → KPK = 4<br>
Kalikan: a:b = 6:8 dan b:c = 8:20<br>
Jadi a:b:c = 6:8:20 = 3:4:10<br>
Maka a:c = 3:10
</div>`,
  quiz:[
    {q:'Harga sebuah barang dinaikkan 20% menjadi Rp 72.000. Harga asal barang tersebut adalah ...',opts:['Rp 56.000','Rp 57.600','Rp 60.000','Rp 62.000','Rp 64.000'],ans:2,discuss:'Jika harga asal = x, maka x × 1,2 = 72.000 → x = 60.000.'},
    {q:'Modal Rp 500.000 dengan bunga majemuk 10% per tahun selama 2 tahun. Nilai akhirnya adalah ...',opts:['Rp 600.000','Rp 605.000','Rp 610.000','Rp 615.000','Rp 620.000'],ans:1,discuss:'Bunga majemuk: 500.000 × (1,1)² = 500.000 × 1,21 = 605.000.'},
    {q:'Pipa A mengisi kolam dalam 6 jam, pipa B dalam 4 jam. Jika keduanya dibuka bersamaan, kolam penuh dalam ...',opts:['2 jam','2 jam 24 menit','2 jam 30 menit','3 jam','3 jam 20 menit'],ans:1,discuss:'Laju bersama = 1/6 + 1/4 = 5/12. Waktu = 12/5 = 2,4 jam = 2 jam 24 menit.'},
    {q:'Jika a:b = 3:4 dan b:c = 2:5, maka a:c = ...',opts:['3:5','3:10','5:10','6:20','3:20'],ans:1,discuss:'Samakan b: a:b=6:8, b:c=8:20 → a:c = 6:20 = 3:10.'},
    {q:'Rata-rata nilai 8 siswa adalah 75. Jika seorang siswa baru bergabung dengan nilai 90, rata-rata baru adalah ...',opts:['76,5','76,67','77,67','78','78,5'],ans:2,discuss:'Total 8 siswa = 600. Tambah 90 → 690. Rata-rata = 690/9 ≈ 76,67. Opsi terdekat: 77,67 (atau 76,67 jika tersedia).'},
    {q:'Jika 2^(x+1) = 32, maka x = ...',opts:['3','4','5','6','7'],ans:1,discuss:'2^(x+1) = 32 = 2^5 → x+1 = 5 → x = 4.'},
    {q:'Suatu pekerjaan diselesaikan oleh 8 orang dalam 15 hari. Jika pekerjaan yang sama dikerjakan 12 orang, akan selesai dalam ...',opts:['8 hari','10 hari','12 hari','15 hari','20 hari'],ans:1,discuss:'Berbanding terbalik: 8 × 15 = 12 × x → x = 120/12 = 10 hari.'},
    {q:'Jika log 2 = 0,301 dan log 3 = 0,477, maka log 12 = ...',opts:['0,778','0,903','1,079','1,146','1,322'],ans:2,discuss:'log 12 = log(4×3) = log 4 + log 3 = 2 log 2 + log 3 = 0,602 + 0,477 = 1,079.'},
    {q:'Jika x² + y² = 25 dan xy = 12, maka (x+y)² = ...',opts:['37','49','60','61','74'],ans:1,discuss:'(x+y)² = x² + 2xy + y² = 25 + 2×12 = 25 + 24 = 49.'},
    {q:'Jumlah deret aritmetika 1+2+3+...+100 adalah ...',opts:['4950','5000','5050','5100','5150'],ans:2,discuss:'Jumlah deret 1 sampai n = n(n+1)/2 = 100×101/2 = 5050.'}
  ]
});

MATERI_DATA.tiu.push({
  id:'tiu-geometri', icon:'📐', label:'Geometri & Pengukuran',
  content:`
<h2>📐 Geometri & Pengukuran</h2>
<p class="mc-sub">Luas, keliling, volume, dan sifat-sifat bangun geometri</p>

<h3>1. Rumus Bangun Datar</h3>
<table class="tbl"><thead><tr><th>Bangun</th><th>Luas</th><th>Keliling</th><th>Catatan</th></tr></thead><tbody>
<tr><td><strong>Persegi</strong></td><td>s²</td><td>4s</td><td>Diagonal = s√2</td></tr>
<tr><td><strong>Persegi Panjang</strong></td><td>p × l</td><td>2(p+l)</td><td>Diagonal = √(p²+l²)</td></tr>
<tr><td><strong>Segitiga</strong></td><td>½ × a × t</td><td>a+b+c</td><td>Rumus Heron: √s(s-a)(s-b)(s-c)</td></tr>
<tr><td><strong>Trapesium</strong></td><td>½(a+b)×t</td><td>Jumlah sisi</td><td>a, b = alas sejajar; t = tinggi</td></tr>
<tr><td><strong>Jajar Genjang</strong></td><td>a × t</td><td>2(a+b)</td><td>Diagonal berbeda panjang</td></tr>
<tr><td><strong>Belah Ketupat</strong></td><td>½ × d1 × d2</td><td>4s</td><td>d1,d2 = diagonal; semua sisi sama</td></tr>
<tr><td><strong>Layang-Layang</strong></td><td>½ × d1 × d2</td><td>2(a+b)</td><td>a,b = pasangan sisi; diagonal ⊥</td></tr>
<tr><td><strong>Lingkaran</strong></td><td>πr²</td><td>2πr (= πd)</td><td>π ≈ 22/7 atau 3,14</td></tr>
</tbody></table>

<h3>2. Rumus Bangun Ruang</h3>
<table class="tbl"><thead><tr><th>Bangun</th><th>Volume</th><th>Luas Permukaan</th></tr></thead><tbody>
<tr><td><strong>Kubus</strong></td><td>s³</td><td>6s² | Diagonal ruang = s√3</td></tr>
<tr><td><strong>Balok</strong></td><td>p×l×t</td><td>2(pl+pt+lt)</td></tr>
<tr><td><strong>Tabung/Silinder</strong></td><td>πr²t</td><td>2πr(r+t)</td></tr>
<tr><td><strong>Kerucut</strong></td><td>⅓πr²t</td><td>πr(r+s), s=garis pelukis=√(r²+t²)</td></tr>
<tr><td><strong>Bola</strong></td><td>⁴⁄₃πr³</td><td>4πr²</td></tr>
<tr><td><strong>Prisma Segitiga</strong></td><td>Luas alas × tinggi</td><td>2×Luas alas + 3×Luas sisi tegak</td></tr>
<tr><td><strong>Limas Segiempat</strong></td><td>⅓ × alas² × tinggi</td><td>Alas + 4×segitiga sisi</td></tr>
</tbody></table>

<h3>3. Segitiga — Sifat-Sifat Khusus</h3>
<div class="info">
<strong>Tripel Pythagoras:</strong><br>
(3,4,5) → 9+16=25 ✓<br>
(5,12,13) → 25+144=169 ✓<br>
(8,15,17) → 64+225=289 ✓<br>
(7,24,25) → 49+576=625 ✓<br><br>
<strong>Segitiga sama sisi (sisi a):</strong><br>
Tinggi = ½a√3 | Luas = ¼a²√3<br>
Jari-jari lingkaran luar (R) = a/√3 = a√3/3<br>
Jari-jari lingkaran dalam (r) = ½×(a/√3) = a√3/6
</div>

<h3>4. Koordinat dan Jarak</h3>
<div class="info">
Jarak antara A(x₁,y₁) dan B(x₂,y₂):<br>
d = √[(x₂-x₁)² + (y₂-y₁)²]<br><br>
Titik tengah M = ((x₁+x₂)/2, (y₁+y₂)/2)<br><br>
<strong>Contoh:</strong> Jarak (3,4) ke (0,0) = √(9+16) = √25 = 5
</div>

<h3>5. Skala Peta</h3>
<div class="hl">
Skala = Jarak peta : Jarak sebenarnya<br>
Jarak sebenarnya = Jarak peta / Skala<br><br>
<strong>Contoh:</strong> Skala 1:500.000, jarak peta 4 cm<br>
Jarak sebenarnya = 4 × 500.000 = 2.000.000 cm = 20 km
</div>`,
  quiz:[
    {q:'Luas trapesium dengan alas sejajar 8 cm dan 12 cm serta tinggi 5 cm adalah ...',opts:['40 cm²','45 cm²','50 cm²','55 cm²','60 cm²'],ans:2,discuss:'Luas trapesium = ½ × (a+b) × t = ½ × (8+12) × 5 = ½ × 20 × 5 = 50 cm².'},
    {q:'Luas permukaan kubus dengan rusuk 5 cm adalah ...',opts:['100 cm²','125 cm²','150 cm²','175 cm²','200 cm²'],ans:2,discuss:'Luas permukaan kubus = 6s² = 6×25 = 150 cm².'},
    {q:'Keliling lingkaran dengan diameter 14 cm adalah ... (π = 22/7)',opts:['40 cm','42 cm','44 cm','46 cm','48 cm'],ans:2,discuss:'Keliling = π×d = (22/7)×14 = 22×2 = 44 cm.'},
    {q:'Jarak dari titik (3, 4) ke titik asal (0, 0) adalah ...',opts:['3','4','5','7','12'],ans:2,discuss:'Jarak = √(3²+4²) = √(9+16) = √25 = 5.'},
    {q:'Volume kerucut dengan jari-jari 6 cm dan tinggi 14 cm adalah ... (π=22/7)',opts:['528 cm³','550 cm³','552 cm³','600 cm³','660 cm³'],ans:0,discuss:'V = (1/3)πr²t = (1/3)×(22/7)×36×14 = (22×36×14)/(3×7) = 11088/21 = 528 cm³.'},
    {q:'Luas segitiga dengan sisi-sisi 5 cm, 12 cm, 13 cm adalah ...',opts:['25 cm²','30 cm²','36 cm²','60 cm²','65 cm²'],ans:1,discuss:'5-12-13 adalah tripel Pythagoras (siku-siku). Luas = ½ × 5 × 12 = 30 cm².'},
    {q:'Suatu persegi panjang memiliki panjang tiga kali lebarnya. Jika keliling 64 cm, luasnya adalah ...',opts:['180 cm²','192 cm²','196 cm²','200 cm²','210 cm²'],ans:1,discuss:'p=3l. Keliling=2(3l+l)=8l=64 → l=8, p=24. Luas=24×8=192 cm².'},
    {q:'Jarak dua kota pada peta berskala 1:500.000 adalah 4 cm. Jarak sebenarnya adalah ...',opts:['2 km','10 km','20 km','25 km','50 km'],ans:2,discuss:'Jarak sebenarnya = 4 × 500.000 = 2.000.000 cm = 20.000 m = 20 km.'},
    {q:'Suatu ruang berbentuk kubus memiliki diagonal ruang 6√3 cm. Luas seluruh permukaannya adalah ...',opts:['200 cm²','210 cm²','216 cm²','220 cm²','225 cm²'],ans:2,discuss:'Diagonal ruang = s√3 = 6√3 → s=6. Luas = 6s² = 6×36 = 216 cm².'},
    {q:'Luas belah ketupat dengan diagonal 10 cm dan 8 cm adalah ...',opts:['30 cm²','36 cm²','40 cm²','45 cm²','50 cm²'],ans:2,discuss:'Luas belah ketupat = ½ × d1 × d2 = ½ × 10 × 8 = 40 cm².'}
  ]
});

MATERI_DATA.tiu.push({
  id:'tiu-logika', icon:'🧠', label:'Penalaran Logis',
  content:`
<h2>🧠 Penalaran Logis</h2>
<p class="mc-sub">Silogisme, modus ponens, modus tollens, dan penalaran deduktif-induktif</p>

<h3>1. Silogisme Kategorik</h3>
<p>Silogisme adalah argumen yang terdiri dari dua premis dan satu kesimpulan:</p>
<div class="info">
<strong>Silogisme Dasar:</strong><br>
P1: Semua A adalah B (Premis Mayor)<br>
P2: Semua B adalah C (Premis Minor)<br>
K: Semua A adalah C (Kesimpulan)<br><br>
<strong>Contoh:</strong><br>
P1: Semua kucing adalah mamalia<br>
P2: Semua mamalia bernapas dengan paru-paru<br>
K: Semua kucing bernapas dengan paru-paru ✓
</div>

<h3>2. Modus Ponens dan Modus Tollens</h3>
<table class="tbl"><thead><tr><th>Pola</th><th>Rumus</th><th>Contoh</th></tr></thead><tbody>
<tr><td><strong>Modus Ponens</strong></td><td>Jika P → Q; P benar → Q benar</td><td>Jika hujan (P), jalanan basah (Q). Hujan → jalanan basah ✓</td></tr>
<tr><td><strong>Modus Tollens</strong></td><td>Jika P → Q; ¬Q → ¬P</td><td>Jika hujan → jalanan basah. Jalanan tidak basah → tidak hujan ✓</td></tr>
<tr><td><strong>Silogisme Hipotetis</strong></td><td>P→Q, Q→R → P→R</td><td>Belajar→lulus, lulus→kerja → belajar→kerja ✓</td></tr>
<tr><td><strong>Disjunktif</strong></td><td>P atau Q; ¬P → Q</td><td>Ambil A atau B; tidak A → B ✓</td></tr>
</tbody></table>

<h3>3. Kesalahan Logika Umum</h3>
<div class="info">
<strong>Fallacy yang sering muncul di SKD:</strong><br><br>
① <strong>Penegasan konsekuen (salah!):</strong> Jika P→Q; Q benar → P benar (SALAH)<br>
Contoh: "Jika hujan, lantai basah. Lantai basah → pasti hujan" (Bisa karena sebab lain!)<br><br>
② <strong>Pengingkaran anteseden (salah!):</strong> Jika P→Q; ¬P → ¬Q (SALAH)<br>
Contoh: "Jika hujan, lantai basah. Tidak hujan → lantai tidak basah" (Mungkin masih basah!)<br><br>
③ <strong>Overgeneralisasi:</strong> Sebagian A adalah B → Semua A adalah B (SALAH)
</div>

<h3>4. Kuantor Logika</h3>
<table class="tbl"><thead><tr><th>Pernyataan</th><th>Negasi</th></tr></thead><tbody>
<tr><td>Semua A adalah B</td><td>Sebagian A bukan B (ada A yang bukan B)</td></tr>
<tr><td>Sebagian A adalah B</td><td>Semua A bukan B (tidak ada A yang B)</td></tr>
<tr><td>Tidak ada A yang B</td><td>Sebagian A adalah B</td></tr>
<tr><td>Semua A bukan B</td><td>Ada A yang B (Sebagian A adalah B)</td></tr>
</tbody></table>

<h3>5. Kontraposisi</h3>
<div class="hl">
<strong>Kontraposisi:</strong> Jika P → Q, maka kontraposisinya adalah Jika ¬Q → ¬P<br>
Kontraposisi EKUIVALEN dengan pernyataan asli (sama-sama benar atau sama-sama salah).<br><br>
<strong>Yang TIDAK ekuivalen:</strong><br>
• Invers: Jika ¬P → ¬Q (tidak ekuivalen)<br>
• Konvers: Jika Q → P (tidak ekuivalen)<br><br>
<strong>Contoh:</strong> "Jika hujan → jalanan basah"<br>
Kontraposisi: "Jika jalanan tidak basah → tidak hujan" ✓ (ekuivalen)
</div>

<h3>6. Latihan Mental Cepat</h3>
<ul>
<li>Buat simbol: P, Q, R untuk premis-premis</li>
<li>Gambar diagram Venn untuk silogisme kategorik</li>
<li>Jika ada rantai implikasi, ikuti dari yang diketahui ke kesimpulan</li>
<li>Hati-hati dengan "mungkin" vs "pasti" — kesimpulan harus yang PASTI valid</li>
</ul>`,
  quiz:[
    {q:'Semua kucing adalah mamalia. Semua mamalia bernapas dengan paru-paru. Kesimpulan yang benar adalah ...',opts:['Semua mamalia adalah kucing','Semua kucing bernapas dengan paru-paru','Hanya kucing yang bernapas dengan paru-paru','Sebagian mamalia bukan kucing','Sebagian kucing bukan mamalia'],ans:1,discuss:'Silogisme: Semua K→M, semua M→P → Semua K→P. Semua kucing bernapas dengan paru-paru.'},
    {q:'P: Jika hari hujan, Ani tidak berangkat. Q: Hari ini hujan. Kesimpulan ...',opts:['Ani berangkat','Ani tidak berangkat','Mungkin Ani berangkat','Ani bawa payung','Tidak dapat disimpulkan'],ans:1,discuss:'Modus ponens: Jika hujan (P) → tidak berangkat (Q). Hari hujan (P) → Ani tidak berangkat (Q).'},
    {q:'Jika tidak ada tindakan, maka masalah tetap ada. Masalah tidak ada. Maka ...',opts:['Tidak ada tindakan','Ada tindakan','Masalah baru muncul','Tidak ada perubahan','Tidak dapat disimpulkan'],ans:1,discuss:'Modus tollens: ¬tindakan → masalah ada; masalah tidak ada (¬Q) → ada tindakan (¬¬P = P benar).'},
    {q:'Negasi dari pernyataan "Semua koruptor adalah orang pintar" adalah ...',opts:['Ada koruptor yang bukan orang pintar','Semua orang pintar adalah koruptor','Tidak ada koruptor yang bukan orang pintar','Orang pintar selalu koruptor','Semua koruptor adalah orang bodoh'],ans:0,discuss:'Negasi "Semua A adalah B" = "Ada A yang bukan B" (Sebagian A bukan B). Jadi: ada koruptor yang bukan orang pintar.'},
    {q:'Kontraposisi dari "Jika hujan maka jalanan basah" adalah ...',opts:['Jika jalanan basah maka hujan','Jika tidak hujan maka jalanan tidak basah','Jika jalanan tidak basah maka tidak hujan','Jika hujan maka jalanan tidak basah','Jika tidak hujan maka jalanan basah'],ans:2,discuss:'Kontraposisi "Jika P → Q" = "Jika ¬Q → ¬P". Jadi: Jika jalanan tidak basah → tidak hujan.'},
    {q:'Semua A adalah B. Semua B adalah C. Sebagian C adalah D. Maka yang PASTI benar adalah ...',opts:['Semua A adalah D','Sebagian A adalah D','Semua A adalah C','Semua D adalah A','Sebagian D adalah A'],ans:2,discuss:'Semua A→B, Semua B→C → Semua A adalah C. Hubungan A dengan D tidak bisa dipastikan dari "sebagian C adalah D".'},
    {q:'Pernyataan "Jika berhasil maka bekerja keras" diketahui benar. Dila berhasil. Yang dapat disimpulkan ...',opts:['Dila tidak bekerja keras','Dila bekerja keras','Semua pekerja keras berhasil','Dila beruntung','Tidak ada kesimpulan'],ans:1,discuss:'Modus ponens: berhasil (P) → bekerja keras (Q). Dila berhasil (P) → Dila bekerja keras (Q).'},
    {q:'Semua pelari cepat adalah atlet. Doni bukan atlet. Maka ...',opts:['Doni adalah pelari cepat','Doni bukan pelari cepat','Doni mungkin pelari cepat','Doni atlet tapi bukan pelari','Tidak ada kesimpulan'],ans:1,discuss:'Modus tollens: Semua pelari cepat (P) adalah atlet (Q). Doni bukan atlet (¬Q) → Doni bukan pelari cepat (¬P).'},
    {q:'P: Semua A adalah B. Q: Sebagian R adalah Q. Hubungan A dan R yang dapat disimpulkan ...',opts:['Semua A adalah R','Sebagian A adalah R','Sebagian R adalah A','Tidak dapat disimpulkan hubungan langsung antara A dan R','Semua R adalah A'],ans:3,discuss:'Dari P dan Q: "Sebagian R adalah Q" — Q di sini adalah variabel berbeda, tidak bisa diasumsikan sama dengan B. Tidak ada hubungan langsung yang dapat disimpulkan antara A dan R.'},
    {q:'Jika tidak belajar → tidak lulus. Jika tidak lulus → tidak mendapat pekerjaan. Budi tidak mendapat pekerjaan. Maka ...',opts:['Budi belajar','Budi tidak belajar','Budi lulus','Budi malas saja','Budi beruntung'],ans:1,discuss:'Rantai: ¬belajar → ¬lulus → ¬pekerjaan. Modus tollens: ¬pekerjaan → ¬lulus → ¬belajar. Budi tidak belajar.'}
  ]
});

MATERI_DATA.tiu.push({
  id:'tiu-statistika', icon:'📊', label:'Statistika & Probabilitas',
  content:`
<h2>📊 Statistika & Probabilitas</h2>
<p class="mc-sub">Ukuran pemusatan, penyebaran, dan peluang kejadian</p>

<h3>1. Ukuran Pemusatan Data</h3>
<table class="tbl"><thead><tr><th>Ukuran</th><th>Definisi</th><th>Rumus</th><th>Kapan Digunakan</th></tr></thead><tbody>
<tr><td><strong>Mean (Rata-rata)</strong></td><td>Jumlah semua nilai dibagi banyak data</td><td>x̄ = Σx/n</td><td>Data tanpa outlier ekstrem</td></tr>
<tr><td><strong>Median</strong></td><td>Nilai tengah data terurut</td><td>Data ke-(n+1)/2 jika n ganjil</td><td>Ada outlier, data condong</td></tr>
<tr><td><strong>Modus</strong></td><td>Nilai yang paling sering muncul</td><td>Nilai frekuensi tertinggi</td><td>Data kategori, distribusi bimodal</td></tr>
</tbody></table>
<div class="hl"><strong>Distribusi Normal:</strong> Mean = Median = Modus → distribusi simetris (skewness = 0)</div>

<h3>2. Ukuran Penyebaran Data</h3>
<table class="tbl"><thead><tr><th>Ukuran</th><th>Rumus</th><th>Interpretasi</th></tr></thead><tbody>
<tr><td><strong>Range</strong></td><td>Nilai max - nilai min</td><td>Rentang total data</td></tr>
<tr><td><strong>Simpangan Rata-Rata</strong></td><td>Σ|xi - x̄| / n</td><td>Rata-rata jarak dari mean</td></tr>
<tr><td><strong>Variansi (σ²)</strong></td><td>Σ(xi - x̄)² / n</td><td>Rata-rata kuadrat simpangan</td></tr>
<tr><td><strong>Simpangan Baku (σ)</strong></td><td>√Variansi</td><td>Simpangan standar dari mean</td></tr>
<tr><td><strong>Z-score</strong></td><td>(x - μ) / σ</td><td>Berapa SD di atas/bawah mean</td></tr>
</tbody></table>

<h3>3. Kuartil dan Persentil</h3>
<div class="info">
<strong>Kuartil:</strong> membagi data menjadi 4 bagian<br>
Q1 = Data ke-n/4 (25% data berada di bawah Q1)<br>
Q2 = Median (50% data berada di bawah Q2)<br>
Q3 = Data ke-3n/4 (75% data berada di bawah Q3)<br><br>
<strong>IQR (Interquartile Range)</strong> = Q3 - Q1 (ukuran penyebaran yang robust terhadap outlier)
</div>

<h3>4. Aturan Distribusi Normal (68-95-99,7)</h3>
<div class="hl">
Dalam distribusi normal:<br>
• μ ± 1σ → 68% data<br>
• μ ± 2σ → 95% data<br>
• μ ± 3σ → 99,7% data<br><br>
<strong>Z-score = +2 berarti:</strong> data berada 2 standar deviasi DI ATAS rata-rata
</div>

<h3>5. Probabilitas</h3>
<div class="info">
<strong>Rumus dasar:</strong> P(A) = n(A) / n(S), di mana n(S) = ruang sampel<br><br>
<strong>Aturan penjumlahan:</strong> P(A ∪ B) = P(A) + P(B) - P(A ∩ B)<br>
<strong>Komplemen:</strong> P(A') = 1 - P(A)<br>
<strong>Independen:</strong> P(A ∩ B) = P(A) × P(B)
</div>

<h3>6. Kombinasi dan Permutasi</h3>
<table class="tbl"><thead><tr><th>Jenis</th><th>Rumus</th><th>Kapan?</th></tr></thead><tbody>
<tr><td><strong>Permutasi P(n,r)</strong></td><td>n! / (n-r)!</td><td>Urutan PENTING</td></tr>
<tr><td><strong>Kombinasi C(n,r)</strong></td><td>n! / [r!(n-r)!]</td><td>Urutan TIDAK penting</td></tr>
</tbody></table>
<div class="info">
<strong>Contoh Permutasi:</strong> P(6,2) = 6×5 = 30 (berapa cara memilih 2 dari 6 dengan urutan)<br>
<strong>Contoh Kombinasi:</strong> C(8,3) = (8×7×6)/(3×2×1) = 56 (berapa cara memilih 3 dari 8 tanpa urutan)
</div>`,
  quiz:[
    {q:'Nilai rata-rata kelompok A (n=20, rata-rata=70) dan kelompok B (n=30, rata-rata=80) digabungkan adalah ...',opts:['74','75','76','77','78'],ans:2,discuss:'Rata-rata gabungan = (20×70 + 30×80)/(20+30) = (1400+2400)/50 = 3800/50 = 76.'},
    {q:'Modus dari data 5, 7, 7, 8, 9, 9, 9, 10 adalah ...',opts:['7','8','9','10','5'],ans:2,discuss:'Modus = nilai yang paling sering muncul. Angka 9 muncul 3 kali — paling sering. Modus = 9.'},
    {q:'Median dari data terurut 3, 5, 7, 9, 11, 13, 15 adalah ...',opts:['7','8','9','10','11'],ans:2,discuss:'n=7 (ganjil). Median = suku ke-(7+1)/2 = suku ke-4 = 9.'},
    {q:'Dari 20 siswa, 12 menyukai matematika, 10 menyukai IPA, dan 5 menyukai keduanya. Berapa siswa yang tidak menyukai keduanya?',opts:['1','2','3','4','5'],ans:2,discuss:'|M ∪ IPA| = 12 + 10 - 5 = 17. Tidak menyukai keduanya = 20 - 17 = 3.'},
    {q:'Dari data 2, 4, 4, 4, 5, 5, 7, 9: simpangan baku adalah ...',opts:['1','2','3','4','5'],ans:1,discuss:'Rata-rata=5. Variansi=[(9+1+1+1+0+0+4+16)/8]=32/8=4. SD=√4=2.'},
    {q:'Dua dadu dilempar. Probabilitas mendapat dua angka yang sama adalah ...',opts:['1/6','2/6','3/6','4/6','5/6'],ans:0,discuss:'Kombinasi sama: (1,1)(2,2)(3,3)(4,4)(5,5)(6,6)=6 dari 36 total. P=6/36=1/6.'},
    {q:'Dua dadu dilempar. Probabilitas jumlahnya 7 adalah ...',opts:['1/6','5/36','6/36','7/36','8/36'],ans:0,discuss:'Kombinasi jumlah 7: (1,6)(2,5)(3,4)(4,3)(5,2)(6,1)=6 dari 36. P=6/36=1/6.'},
    {q:'Kombinasi C(8,3) = ...',opts:['56','48','24','336','512'],ans:0,discuss:'C(8,3) = 8!/(3!×5!) = (8×7×6)/(3×2×1) = 336/6 = 56.'},
    {q:'Z-score suatu data adalah +2. Ini berarti data tersebut berada ...',opts:['2 unit di bawah rata-rata','2 unit di atas rata-rata','2 standar deviasi di bawah rata-rata','2 standar deviasi di atas rata-rata','Sama dengan rata-rata'],ans:3,discuss:'Z-score = (x-μ)/σ. Z=+2 berarti data berada 2 standar deviasi di ATAS rata-rata populasi.'},
    {q:'Dari 100 data dengan rata-rata 50 dan standar deviasi 10. Berapa persen data berada antara 40-60 (distribusi normal)?',opts:['50%','60%','68%','75%','95%'],ans:2,discuss:'Aturan 68-95-99,7: μ±1σ = 50±10 = [40,60] → 68% data berada dalam rentang ini.'}
  ]
});

MATERI_DATA.tiu.push({
  id:'tiu-verbal', icon:'💬', label:'Kelengkapan Kalimat',
  content:`
<h2>💬 Kelengkapan Kalimat & Kesimpulan Paragraf</h2>
<p class="mc-sub">Melengkapi kalimat rumpang dan menyimpulkan bacaan</p>

<h3>1. Jenis Soal Kelengkapan Kalimat</h3>
<table class="tbl"><thead><tr><th>Jenis</th><th>Yang Diuji</th><th>Strategi</th></tr></thead><tbody>
<tr><td>Kata penghubung (konjungsi)</td><td>Pemahaman hubungan logis antar klausa</td><td>Identifikasi hubungan: sebab-akibat, pertentangan, penambahan, dll.</td></tr>
<tr><td>Kata keterangan</td><td>Pemahaman konteks waktu, tempat, cara</td><td>Cari clue konteks di kalimat sekitar</td></tr>
<tr><td>Kata benda/kerja/sifat</td><td>Kosakata dan kohesi teks</td><td>Gunakan kata dari bidang yang sama dengan konteks</td></tr>
<tr><td>Kalimat penutup/pembuka</td><td>Kohesi dan koherensi teks</td><td>Kalimat harus selaras dengan tema dan alur teks</td></tr>
</tbody></table>

<h3>2. Kata Penghubung Penting</h3>
<table class="tbl"><thead><tr><th>Hubungan</th><th>Konjungsi</th><th>Contoh</th></tr></thead><tbody>
<tr><td><strong>Sebab-Akibat</strong></td><td>karena, sebab, sehingga, akibatnya, oleh karena itu</td><td>"Hujan lebat, sehingga jalan banjir"</td></tr>
<tr><td><strong>Pertentangan</strong></td><td>tetapi, namun, akan tetapi, meskipun, walaupun</td><td>"Ia rajin, tetapi tidak lulus"</td></tr>
<tr><td><strong>Penambahan</strong></td><td>dan, serta, selain itu, bahkan, juga, pun</td><td>"Ia pintar dan rajin"</td></tr>
<tr><td><strong>Tujuan</strong></td><td>agar, supaya, demi, untuk</td><td>"Belajar keras agar lulus"</td></tr>
<tr><td><strong>Syarat</strong></td><td>jika, apabila, asalkan, bila</td><td>"Jika rajin, akan berhasil"</td></tr>
<tr><td><strong>Urutan</strong></td><td>pertama, kemudian, lalu, akhirnya, selanjutnya</td><td>"Pertama baca, kemudian pahami"</td></tr>
<tr><td><strong>Penegasan</strong></td><td>bahkan, justru, malah, apalagi</td><td>"Bukan hanya A, bahkan B"</td></tr>
</tbody></table>

<h3>3. Menyimpulkan Paragraf</h3>
<p>Kesimpulan yang valid harus:</p>
<ul>
<li>Didukung oleh semua atau sebagian besar pernyataan dalam teks</li>
<li>Tidak melebihi atau mengecilkan cakupan teks</li>
<li>Tidak mengambil informasi dari luar teks</li>
<li>Merangkum isi utama, bukan detail spesifik</li>
</ul>

<h3>4. Kohesi dan Koherensi Teks</h3>
<div class="info">
<strong>Kohesi (Keterikatan Formal):</strong> hubungan gramatikal antar kalimat/paragraf melalui kata penghubung, pengulangan, substitusi, dan elipsis.<br><br>
<strong>Koherensi (Keterikatan Makna):</strong> alur makna yang logis dan konsisten — setiap kalimat menyumbang pada gagasan utama.
</div>

<h3>5. Jenis Kata Berdasarkan Fungsi</h3>
<table class="tbl"><thead><tr><th>Jenis</th><th>Contoh</th><th>Fungsi</th></tr></thead><tbody>
<tr><td><strong>Kata Benda (Nomina)</strong></td><td>buku, negara, kebijakan</td><td>Subjek atau objek kalimat</td></tr>
<tr><td><strong>Kata Kerja (Verba)</strong></td><td>melaksanakan, mengembangkan</td><td>Predikat kalimat</td></tr>
<tr><td><strong>Kata Sifat (Adjektiva)</strong></td><td>efektif, komprehensif, transparan</td><td>Menerangkan nomina</td></tr>
<tr><td><strong>Kata Keterangan (Adverbia)</strong></td><td>sangat, selalu, secara konsisten</td><td>Menerangkan verba/adjektiva</td></tr>
<tr><td><strong>Kata Depan (Preposisi)</strong></td><td>di, ke, dari, untuk, dengan</td><td>Menunjukkan hubungan lokasi/cara/tujuan</td></tr>
</tbody></table>`,
  quiz:[
    {q:'Kata penghubung yang tepat untuk menyatakan PERTENTANGAN adalah ...',opts:['karena','sehingga','dan','namun/tetapi','agar'],ans:3,discuss:'"Namun" dan "tetapi" adalah kata penghubung pertentangan — menghubungkan dua klausa yang berlawanan. "Karena/sehingga" = sebab-akibat, "dan" = penambahan, "agar" = tujuan.'},
    {q:'Kalimat rumpang: "Ia bekerja keras ... tidak mendapatkan hasil yang diharapkan." Kata yang tepat untuk melengkapi adalah ...',opts:['sehingga','karena','dan','namun/tetapi','agar'],ans:3,discuss:'"Namun/tetapi" = pertentangan. Bekerja keras (positif) ↔ tidak mendapatkan hasil (negatif) = pertentangan.'},
    {q:'Gagasan utama sebuah paragraf biasanya disebut ...',opts:['Kalimat penjelas','Kalimat topik','Kalimat penutup','Detail pendukung','Inferensi'],ans:1,discuss:'Kalimat topik (topic sentence) = kalimat yang mengandung gagasan utama suatu paragraf, biasanya di posisi pertama atau terakhir.'},
    {q:'Bacaan: "ASN harus mampu beradaptasi dengan era VUCA dengan terus belajar, berinovasi, dan berkolaborasi." Kompetensi kunci ASN di era VUCA menurut bacaan adalah ...',opts:['Patuh pada aturan saja','Bekerja sendiri tanpa berkolaborasi','Terus belajar, berinovasi, dan berkolaborasi','Menghindari perubahan','Fokus pada rutinitas'],ans:2,discuss:'Bacaan secara eksplisit menyebutkan tiga kompetensi: terus belajar, berinovasi, dan berkolaborasi — sebagai respons terhadap era VUCA.'},
    {q:'Kata "bahkan" dalam kalimat berfungsi untuk ...',opts:['Menyatakan pertentangan','Menyatakan penegasan atau penguatan dari yang sebelumnya','Menyatakan syarat','Menyatakan tujuan','Menyatakan urutan'],ans:1,discuss:'"Bahkan" = penegasan/penguatan — menunjukkan bahwa yang disebutkan lebih ekstrem dari yang sebelumnya. Contoh: "Ia tidak hanya rajin, bahkan ia yang paling rajin di kelas."'},
    {q:'Koherensi teks berarti ...',opts:['Keterikatan formal antar kalimat melalui kata penghubung','Alur makna yang logis dan konsisten dalam seluruh teks','Jumlah paragraf yang tepat','Penggunaan kata baku yang benar','Panjang kalimat yang seimbang'],ans:1,discuss:'Koherensi = keterikatan makna — alur gagasan yang logis dan konsisten. Berbeda dari kohesi yang merupakan keterikatan formal (gramatikal).'},
    {q:'Bacaan: "Minat baca masyarakat Indonesia masih rendah. Data UNESCO (2022) menempatkan Indonesia di peringkat ke-60 dari 61 negara." Implikasi data ini adalah ...',opts:['Indonesia harus beli buku lebih banyak','Pemerintah harus menutup media sosial','Diperlukan program peningkatan literasi yang komprehensif','Guru harus lebih banyak memberi PR','Perpustakaan sudah cukup'],ans:2,discuss:'Data rendahnya literasi mengimplikasikan perlunya program peningkatan literasi yang sistematis dan berkelanjutan.'},
    {q:'Kata "meskipun" dalam kalimat menyatakan hubungan ...',opts:['Sebab-akibat','Penambahan','Konsesi/pertentangan yang menunjukkan kondisi tidak menghalangi','Tujuan','Urutan'],ans:2,discuss:'"Meskipun" = konsesi (concession) — mengakui suatu kondisi namun menyatakan bahwa kondisi itu tidak menghalangi hasil. Contoh: "Meskipun hujan, ia tetap pergi."'},
    {q:'Kalimat kesimpulan yang paling valid dari bacaan haruslah ...',opts:['Berisi pendapat pribadi pembaca','Mencakup informasi yang tidak ada dalam teks','Didukung oleh pernyataan dalam teks dan tidak melebihi cakupannya','Selalu merupakan kalimat terakhir teks','Lebih panjang dari kalimat lainnya'],ans:2,discuss:'Kesimpulan valid = didukung pernyataan dalam teks, tidak melebihi cakupan teks, tidak mengambil informasi dari luar teks.'},
    {q:'Dalam menentukan jawaban soal kelengkapan kalimat rumpang, strategi yang paling tepat adalah ...',opts:['Memilih kata paling panjang','Memilih kata paling singkat','Mengabaikan konteks kalimat','Mencari kata yang paling sesuai makna dan konteks keseluruhan kalimat','Selalu memilih kata dari pilihan pertama'],ans:3,discuss:'Kelengkapan kalimat = cari kata yang paling sesuai makna (koherensi) DAN konteks gramatikal/struktural kalimat (kohesi).'}
  ]
});

MATERI_DATA.tiu.push({
  id:'tiu-spasial', icon:'🔷', label:'Kemampuan Spasial & Figural',
  content:`
<h2>🔷 Kemampuan Spasial & Figural</h2>
<p class="mc-sub">Pola gambar, rotasi, transformasi, dan hubungan figur</p>

<h3>1. Jenis Soal Spasial dalam TIU</h3>
<table class="tbl"><thead><tr><th>Jenis Soal</th><th>Yang Diuji</th><th>Strategi</th></tr></thead><tbody>
<tr><td><strong>Deret Gambar</strong></td><td>Pola transformasi dalam urutan gambar</td><td>Identifikasi perubahan: rotasi, penambahan, pengurangan elemen</td></tr>
<tr><td><strong>Analogi Gambar</strong></td><td>Hubungan antar pasangan gambar</td><td>Identifikasi transformasi A→B, terapkan ke C→D</td></tr>
<tr><td><strong>Pola Matriks</strong></td><td>Pola dalam grid 3×3 atau 2×2</td><td>Analisis baris, kolom, dan diagonal</td></tr>
<tr><td><strong>Rotasi & Refleksi</strong></td><td>Bayangan cermin dan rotasi figur</td><td>Bayangan = gambar cermin, rotasi = memutar</td></tr>
</tbody></table>

<h3>2. Transformasi Geometri Dasar</h3>
<div class="info">
<strong>Refleksi (Pencerminan):</strong><br>
Cermin sumbu-y: titik (x,y) → (-x,y)<br>
Cermin sumbu-x: titik (x,y) → (x,-y)<br>
Cermin y=x: titik (x,y) → (y,x)<br><br>
<strong>Rotasi (Perputaran):</strong><br>
90° CCW: (x,y) → (-y,x)<br>
90° CW: (x,y) → (y,-x)<br>
180°: (x,y) → (-x,-y)<br><br>
<strong>Translasi (Pergeseran):</strong><br>
Geser (a,b): titik (x,y) → (x+a, y+b)
</div>

<h3>3. Strategi Soal Pola Gambar</h3>
<ul>
<li>Hitung jumlah elemen dalam tiap gambar — bertambah atau berkurang?</li>
<li>Perhatikan rotasi/sudut — berputar berapa derajat setiap langkah?</li>
<li>Perhatikan ukuran — membesar atau mengecil?</li>
<li>Perhatikan posisi elemen — bergerak mengikuti pola tertentu?</li>
<li>Perhatikan warna/isi — berganti pola atau gradasi?</li>
</ul>

<h3>4. Pola Matriks (Grid)</h3>
<div class="info">
<strong>Teknik analisis pola matriks 3×3:</strong><br>
① Analisis baris: apakah pola berkembang dari kiri ke kanan?<br>
② Analisis kolom: apakah pola berkembang dari atas ke bawah?<br>
③ Analisis diagonal: apakah ada pola diagonal?<br>
④ Pastikan logika konsisten di semua baris/kolom<br><br>
<strong>Pola umum:</strong><br>
• Jumlah elemen meningkat 1 setiap posisi<br>
• Rotasi konsisten (45°, 90°, 180°) per baris/kolom<br>
• Kombinasi/intersection elemen dari baris dan kolom
</div>

<h3>5. Tips Mental untuk Soal Spasial</h3>
<ul>
<li>Gunakan titik referensi (misalnya sudut atau tanda khas) untuk melacak rotasi</li>
<li>Bayangkan melipat kertas untuk refleksi</li>
<li>Cek semua opsi — eliminasi yang jelas salah dulu</li>
<li>Jangan terlalu lama pada satu soal spasial — skip dan kembali jika perlu</li>
</ul>`,
  quiz:[
    {q:'Jika sebuah figur dirotasi 90° berlawanan jarum jam (CCW), titik (3, 2) akan berpindah ke ...',opts:['(-2, 3)',  '(2, -3)', '(-3, -2)', '(3, -2)', '(-3, 2)'],ans:0,discuss:'Rotasi 90° CCW: (x,y) → (-y,x). Jadi (3,2) → (-2,3).'},
    {q:'Bayangan cermin titik (4, -3) terhadap sumbu-x adalah ...',opts:['(-4, 3)',  '(4, 3)', '(-4, -3)', '(3, 4)', '(-3, 4)'],ans:1,discuss:'Refleksi terhadap sumbu-x: (x,y) → (x,-y). Jadi (4,-3) → (4,3).'},
    {q:'Dalam pola deret gambar yang menunjukkan segitiga dengan 1, 2, 3, 4 bintang di dalamnya, gambar ke-6 berisi ...',opts:['5 bintang','6 bintang','7 bintang','8 bintang','9 bintang'],ans:1,discuss:'Pola: bertambah 1 bintang setiap suku. Gambar ke-6 = 6 bintang.'},
    {q:'Sebuah bangun dirotasi 180°. Titik (2, 5) akan berpindah ke ...',opts:['(-5, 2)',  '(-2, 5)', '(2, -5)', '(-2, -5)', '(5, -2)'],ans:3,discuss:'Rotasi 180°: (x,y) → (-x,-y). Jadi (2,5) → (-2,-5).'},
    {q:'Dalam analogi gambar: Jika persegi → lingkaran (berubah bentuk bulat), maka segitiga → ...',opts:['Persegi panjang','Oval/Elips','Belah ketupat','Lingkaran besar','Segi lima'],ans:1,discuss:'Analogi transformasi: bangun bersudut tajam (persegi, segitiga) → versi membulat. Persegi→lingkaran, segitiga→oval/elips (bentuk membulat dari segitiga).'},
    {q:'Bayangan cermin titik (2, 3) terhadap garis y=x adalah ...',opts:['(-2, 3)', '(3, 2)', '(-3, 2)', '(2, -3)', '(-2, -3)'],ans:1,discuss:'Refleksi terhadap y=x: (x,y) → (y,x). Jadi (2,3) → (3,2).'},
    {q:'Dalam pola matriks 3×3, jika baris pertama berisi 1, 2, 3 dan baris kedua berisi 4, 5, 6, maka suku pertama baris ketiga adalah ...',opts:['6','7','8','9','10'],ans:1,discuss:'Pola: angka bertambah 1 dari kiri ke kanan, dan dilanjutkan ke baris berikutnya. Setelah 6 (akhir baris 2), baris 3 mulai dari 7.'},
    {q:'Jika sebuah figur dirotasi 90° searah jarum jam (CW), titik (1, 4) akan berpindah ke ...',opts:['(-4, 1)', '(4, -1)', '(4, 1)', '(-1, 4)', '(-1, -4)'],ans:1,discuss:'Rotasi 90° CW: (x,y) → (y,-x). Jadi (1,4) → (4,-1).'},
    {q:'Dalam deret gambar yang menunjukkan pola rotasi 45° berlawanan jarum jam setiap langkah, jika posisi awal panah mengarah ke kanan (0°), posisi panah pada gambar ke-5 adalah ...',opts:['Kanan (0°)','Kiri (180°)','Atas (90°)','Kanan bawah (-45°)','Kiri atas (135°)'],ans:1,discuss:'Setiap langkah rotasi 45° CCW. Gambar ke-5 = 4×45° = 180° dari posisi awal. Panah awal (kanan/0°) → setelah 180° = kiri.'},
    {q:'Strategi paling efektif untuk soal pola matriks adalah ...',opts:['Hanya analisis baris saja','Hanya analisis kolom saja','Analisis baris, kolom, dan diagonal untuk menemukan pola yang konsisten','Langsung tebak tanpa analisis','Pilih gambar yang terlihat paling mirip'],ans:2,discuss:'Pola matriks paling efektif dianalisis dari tiga arah: baris (kiri-kanan), kolom (atas-bawah), dan diagonal — pastikan pola yang ditemukan konsisten dari semua arah.'}
  ]
});

// ═══════════════════════════════════════════════════════════════════════
// TKP — TES KARAKTERISTIK PRIBADI (11 Sub-Materi)
// ═══════════════════════════════════════════════════════════════════════

MATERI_DATA.tkp.push({
  id:'tkp-pelayanan', icon:'🤝', label:'Pelayanan Publik',
  content:`
<h2>🤝 Pelayanan Publik</h2>
<p class="mc-sub">Prinsip, standar, dan praktik terbaik pelayanan prima kepada masyarakat</p>

<h3>1. Dasar Hukum Pelayanan Publik</h3>
<table class="tbl"><thead><tr><th>Regulasi</th><th>Ketentuan Utama</th></tr></thead><tbody>
<tr><td><strong>UU No. 25 Tahun 2009</strong></td><td>Pelayanan Publik — standar pelayanan, pengaduan, dan ombudsman</td></tr>
<tr><td><strong>PP No. 96 Tahun 2012</strong></td><td>Pelaksanaan UU Pelayanan Publik</td></tr>
<tr><td><strong>Permenpan RB No. 15 Tahun 2014</strong></td><td>Pedoman Standar Pelayanan</td></tr>
<tr><td><strong>Permenpan RB No. 14 Tahun 2017</strong></td><td>Pedoman Survei Kepuasan Masyarakat (SKM)</td></tr>
</tbody></table>

<h3>2. Asas-Asas Pelayanan Publik (UU 25/2009)</h3>
<div class="info">
① <strong>Kepentingan umum</strong> — mendahulukan kesejahteraan umum<br>
② <strong>Kepastian hukum</strong> — jaminan terwujudnya hak dan kewajiban dalam pelayanan<br>
③ <strong>Kesamaan hak</strong> — tidak diskriminatif<br>
④ <strong>Keseimbangan hak dan kewajiban</strong> — antara penyelenggara dan penerima layanan<br>
⑤ <strong>Keprofesionalan</strong> — melaksanakan sesuai kompetensi<br>
⑥ <strong>Partisipatif</strong> — melibatkan masyarakat<br>
⑦ <strong>Persamaan perlakuan/non-diskriminatif</strong><br>
⑧ <strong>Keterbukaan</strong> — transparan<br>
⑨ <strong>Akuntabilitas</strong> — dapat dipertanggungjawabkan<br>
⑩ <strong>Fasilitas dan perlakuan khusus</strong> bagi kelompok rentan<br>
⑪ <strong>Ketepatan waktu</strong><br>
⑫ <strong>Kecepatan, kemudahan, dan keterjangkauan</strong>
</div>

<h3>3. Standar Pelayanan</h3>
<p>Setiap penyelenggara pelayanan publik wajib menetapkan Standar Pelayanan yang sekurang-kurangnya memuat:</p>
<ul>
<li>Jenis layanan, persyaratan, prosedur/alur</li>
<li>Jangka waktu penyelesaian</li>
<li>Biaya/tarif layanan</li>
<li>Produk layanan yang dihasilkan</li>
<li>Penanganan pengaduan, saran, dan masukan</li>
</ul>

<h3>4. SLA (Service Level Agreement)</h3>
<p>SLA adalah komitmen tertulis mengenai tingkat layanan yang akan diberikan — termasuk waktu respons, waktu penyelesaian, dan standar kualitas yang dapat diukur. Pelanggaran SLA harus dikomunikasikan proaktif kepada pengguna layanan.</p>

<h3>5. Pelayanan Inklusif</h3>
<p>Pelayanan yang memastikan <strong>semua orang dapat mengakses layanan</strong> tanpa hambatan, termasuk:</p>
<ul>
<li>Penyandang disabilitas — aksesibilitas fisik dan komunikasi</li>
<li>Lansia — pendampingan dan layanan prioritas</li>
<li>Ibu hamil/menyusui — fasilitas khusus</li>
<li>Warga dengan keterbatasan digital — opsi analog sebagai alternatif</li>
<li>Warga daerah terpencil — layanan bergerak (mobile service)</li>
</ul>

<h3>6. Ombudsman RI</h3>
<p>Lembaga negara independen yang bertugas mengawasi penyelenggaraan pelayanan publik. Menerima dan menindaklanjuti laporan <strong>maladministrasi</strong> dalam pelayanan publik.</p>
<div class="hl"><strong>Maladministrasi:</strong> perilaku penyelenggara yang tidak sesuai norma — termasuk: penundaan berlarut, tidak memberikan pelayanan, penyimpangan prosedur, penyalahgunaan wewenang, dan ketidakpastian.</div>

<h3>7. Customer Focus dalam Pelayanan Publik</h3>
<ul>
<li>Pahami <em>pain points</em> pengguna layanan melalui survei dan pengaduan</li>
<li>Rancang layanan berdasarkan kebutuhan pengguna (user-centered design)</li>
<li>Ukur kepuasan secara berkala (Survei Kepuasan Masyarakat/SKM)</li>
<li>Tingkatkan berdasarkan umpan balik secara berkelanjutan</li>
</ul>`,
  quiz:[
    {q:'UU yang menjadi dasar hukum pelayanan publik di Indonesia adalah ...',opts:['UU No. 32/2004','UU No. 25/2009','UU No. 5/2014','UU No. 23/2014','UU No. 30/2014'],ans:1,discuss:'UU No. 25 Tahun 2009 tentang Pelayanan Publik mengatur standar pelayanan, pengaduan masyarakat, dan pengawasan oleh Ombudsman RI.'},
    {q:'Lembaga independen yang berwenang mengawasi maladministrasi dalam pelayanan publik adalah ...',opts:['KPK','BPK','Ombudsman RI','KASN','BPKP'],ans:2,discuss:'Ombudsman RI adalah lembaga negara independen yang mengawasi penyelenggaraan pelayanan publik dan menindaklanjuti laporan maladministrasi.'},
    {q:'Pelayanan inklusif yang baik untuk warga dengan keterbatasan digital harus ...',opts:['Hanya menyediakan layanan digital','Memaksa warga belajar teknologi dulu','Menyediakan opsi analog sebagai alternatif layanan digital','Menolak melayani yang tidak melek digital','Mengabaikan kebutuhan mereka'],ans:2,discuss:'Pelayanan inklusif: tidak ada yang tertinggal (no one left behind). Layanan digital harus disertai opsi analog sebagai jembatan inklusivitas bagi yang belum melek digital.'},
    {q:'Ketika warga mengadu dengan nada emosional, respons pertama yang paling tepat adalah ...',opts:['Meminta warga kembali jika sudah tenang','Langsung membela instansi','Mendengarkan penuh perhatian, mengakui perasaan warga, dan mencatat pengaduan dengan akurat','Mengabaikan karena nada tidak sopan','Menyalahkan rekan yang bertugas sebelumnya'],ans:2,discuss:'Warga emosional butuh didengar terlebih dahulu. Validasi perasaan, catat faktanya, tunjukkan komitmen tindak lanjut — bukan defensif.'},
    {q:'SLA (Service Level Agreement) dalam pelayanan publik berfungsi sebagai ...',opts:['Kontrak yang hanya mengikat pengguna','Komitmen standar layanan yang terukur dan dapat diminta pertanggungjawaban','Formulir pengaduan masyarakat','Buku panduan internal saja','Laporan kinerja tahunan'],ans:1,discuss:'SLA = komitmen tertulis mengenai tingkat layanan yang akan diberikan — waktu respons, waktu penyelesaian, standar kualitas. Dapat dimintakan pertanggungjawaban jika dilanggar.'},
    {q:'Asas pelayanan publik yang berarti pelayanan tidak boleh membedakan pengguna berdasarkan suku, agama, ras, atau status sosial adalah ...',opts:['Kepastian hukum','Keprofesionalan','Keterbukaan','Non-diskriminatif/Persamaan perlakuan','Ketepatan waktu'],ans:3,discuss:'Asas non-diskriminatif/persamaan perlakuan berarti setiap orang berhak mendapat pelayanan yang sama tanpa membedakan SARA, gender, status sosial, atau latar belakang lainnya.'},
    {q:'Prinsip "no one left behind" dalam transformasi digital pemerintahan berarti ...',opts:['Semua layanan harus digital','Teknologi menggantikan semua proses manual','Semua warga, termasuk yang belum melek digital, harus tetap dapat mengakses layanan','Layanan analog harus dihapus bertahap','Kecepatan lebih penting dari inklusivitas'],ans:2,discuss:'"No one left behind" = tidak ada warga yang tertinggal dalam transformasi digital. Layanan digital harus disertai opsi analog sebagai jembatan bagi yang belum mampu mengakses layanan digital.'},
    {q:'Survei Kepuasan Masyarakat (SKM) dalam pelayanan publik bertujuan untuk ...',opts:['Membuktikan bahwa pelayanan sudah baik','Mengukur tingkat kepuasan pengguna layanan secara berkala sebagai dasar peningkatan','Mendapatkan penghargaan dari pemerintah','Menilai kinerja individu pegawai','Memenuhi kewajiban administrasi saja'],ans:1,discuss:'SKM dilaksanakan untuk mengukur kepuasan pengguna layanan secara berkala. Hasilnya digunakan sebagai dasar peningkatan layanan yang berkelanjutan dan berbasis data.'},
    {q:'Penyelenggara layanan publik yang membuat pengguna menunggu tanpa informasi melebihi SLA tergolong ...',opts:['Pelayanan yang sangat baik','Maladministrasi (penundaan berlarut)','Layanan standar yang wajar','Kesalahan teknis yang bisa dimaklumi','Kebijakan efisiensi yang tepat'],ans:1,discuss:'Penundaan berlarut tanpa alasan yang jelas dan tanpa komunikasi kepada pengguna adalah salah satu bentuk maladministrasi yang dapat dilaporkan ke Ombudsman RI.'},
    {q:'Ketika menemukan formulir layanan yang membingungkan dan sering menyebabkan kesalahan pengisian, inisiatif ASN yang paling tepat adalah ...',opts:['Membiarkan saja karena prosedur resminya sudah ditetapkan','Menyalahkan warga yang tidak cermat','Membuat panduan visual dan mengusulkan penyederhanaan formulir kepada pihak berwenang','Hanya membantu jika diminta','Meminta warga mengambil kursus sebelum datang'],ans:2,discuss:'Pelayanan berorientasi pengguna: identifikasi pain point, sediakan solusi sementara (panduan), dan eskalasi untuk perbaikan sistemik. Jangan menunggu keluhan menumpuk.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-integritas', icon:'🔐', label:'Integritas & Anti Korupsi',
  content:`
<h2>🔐 Integritas & Anti Korupsi</h2>
<p class="mc-sub">Nilai kejujuran, anti-gratifikasi, dan pemberantasan korupsi dalam birokrasi</p>

<h3>1. Pengertian Integritas</h3>
<p>Integritas adalah <strong>konsistensi antara nilai, prinsip, dan tindakan</strong> dalam segala kondisi — baik diawasi maupun tidak. Bukan sekadar kejujuran situasional, melainkan karakter yang tertanam.</p>

<h3>2. Jenis-Jenis Korupsi (KPK)</h3>
<table class="tbl"><thead><tr><th>Jenis</th><th>Contoh</th><th>Ancaman Hukuman</th></tr></thead><tbody>
<tr><td><strong>Kerugian Keuangan Negara</strong></td><td>Korupsi pengadaan, mark-up anggaran</td><td>Min. 4 tahun, maks. seumur hidup</td></tr>
<tr><td><strong>Suap</strong></td><td>Memberi/menerima uang untuk keputusan tertentu</td><td>Min. 1 tahun, maks. 20 tahun</td></tr>
<tr><td><strong>Gratifikasi</strong></td><td>Pemberian hadiah/manfaat yang berkaitan dengan jabatan</td><td>Min. 4 tahun, maks. seumur hidup</td></tr>
<tr><td><strong>Pemerasan</strong></td><td>Memaksa pihak lain untuk memberikan sesuatu</td><td>Min. 4 tahun, maks. 20 tahun</td></tr>
<tr><td><strong>Perbuatan Curang</strong></td><td>Pemalsuan data, manipulasi hasil</td><td>Min. 2 tahun, maks. 7 tahun</td></tr>
<tr><td><strong>Benturan Kepentingan</strong></td><td>Pejabat ikut serta dalam kontrak yang menguntungkan dirinya</td><td>Min. 1 tahun, maks. 5 tahun</td></tr>
<tr><td><strong>Penyalahgunaan Jabatan</strong></td><td>Menggunakan wewenang untuk kepentingan pribadi</td><td>Min. 1 tahun, maks. seumur hidup</td></tr>
</tbody></table>

<h3>3. Gratifikasi — Aturan Pelaporan</h3>
<div class="hl">
<strong>Gratifikasi</strong> = setiap pemberian/penerimaan dalam bentuk apapun kepada pegawai negeri yang berhubungan dengan jabatannya.<br><br>
<strong>Kewajiban:</strong> dilaporkan ke KPK dalam waktu <strong>30 hari kerja</strong> sejak diterima.<br>
<strong>Jika tidak dilaporkan:</strong> dianggap suap — ancaman pidana.<br><br>
<strong>Pemberian yang dikecualikan:</strong> hadiah dalam acara resmi adat, pemberian dari keluarga dalam batas wajar, dll. (diatur dalam Perpres No. 55/2012).
</div>

<h3>4. Delik Korupsi dan Prinsip Hukum</h3>
<div class="info">
<strong>Non-retroaktif (umumnya):</strong> hukum tidak berlaku surut<br>
<strong>Pembuktian terbalik (Pasal 37 UU Tipikor):</strong> terdakwa BOLEH membuktikan harta kekayaannya bukan dari korupsi (pengecualian dari presumption of innocence dalam perkara korupsi)<br>
<strong>Hukuman tambahan:</strong> uang pengganti kerugian negara, pencabutan hak politik
</div>

<h3>5. Whistleblower dan Perlindungan Pelapor</h3>
<p>Pelapor korupsi (whistleblower) mendapat perlindungan berdasarkan <strong>UU No. 13 Tahun 2006</strong> tentang Perlindungan Saksi dan Korban. KPK juga memiliki program perlindungan pelapor.</p>
<ul>
<li>Identitas pelapor dijaga kerahasiaannya</li>
<li>Dilarang mengintimidasi atau melakukan pembalasan terhadap pelapor</li>
<li>Pelapor yang terlibat dapat memperoleh keringanan hukuman (justice collaborator)</li>
</ul>

<h3>6. LHKPN (Laporan Harta Kekayaan Penyelenggara Negara)</h3>
<p>Pejabat negara wajib melaporkan harta kekayaan sebelum, selama, dan setelah menjabat kepada KPK. Transparansi harta kekayaan adalah upaya pencegahan korupsi.</p>

<h3>7. Budaya Anti-Korupsi</h3>
<p>9 nilai anti-korupsi yang dikembangkan KPK:</p>
<div class="info">
Jujur | Peduli | Mandiri | Disiplin | Tanggung Jawab | Kerja Keras | Sederhana | Berani | Adil
</div>`,
  quiz:[
    {q:'Waktu pelaporan gratifikasi kepada KPK berdasarkan UU Tipikor adalah ...',opts:['7 hari kerja','14 hari kerja','30 hari kerja','60 hari kerja','90 hari kerja'],ans:2,discuss:'Gratifikasi wajib dilaporkan ke KPK dalam 30 hari kerja sejak diterima. Jika tidak dilaporkan, dianggap suap dan dapat dipidana.'},
    {q:'Integritas yang sejati (bukan integritas situasional) berarti ...',opts:['Jujur hanya saat diawasi atasan','Jujur hanya dalam laporan keuangan','Konsistensi antara nilai, prinsip, dan tindakan dalam segala kondisi baik diawasi maupun tidak','Hindari korupsi saat ada pemeriksaan','Ikuti aturan saat ada sanksi'],ans:2,discuss:'Integritas sejati = konsistensi nilai-tindakan dalam SEMUA kondisi, termasuk saat tidak ada yang mengawasi. Ini karakter yang tertanam, bukan kepatuhan situasional.'},
    {q:'Ketika atasan meminta Anda memalsukan data laporan kinerja, langkah yang tepat adalah ...',opts:['Memenuhi permintaan karena atasan punya otoritas','Memenuhi tapi mencatat keberatan secara internal','Menolak dengan tegas, menjelaskan risiko hukum dan etikanya, dan mendokumentasikan permintaan tersebut','Bertanya kepada rekan apakah sebaiknya dipenuhi','Melapor langsung ke media'],ans:2,discuss:'Pemalsuan data adalah perbuatan curang (korupsi). Menolak tegas dengan argumentasi hukum/etika dan mendokumentasikan permintaan adalah langkah yang benar — termasuk sebagai proteksi diri jika diinvestigasi.'},
    {q:'Lembaga yang berwenang menerima laporan gratifikasi dari penyelenggara negara adalah ...',opts:['Kejaksaan Agung','BPK','Ombudsman','KPK (Komisi Pemberantasan Korupsi)','BPKP'],ans:3,discuss:'KPK memiliki Unit Pengendalian Gratifikasi yang menerima dan memproses pelaporan gratifikasi dari penyelenggara negara. Pelaporan ke KPK melindungi penerima dari ancaman pidana.'},
    {q:'LHKPN (Laporan Harta Kekayaan Penyelenggara Negara) bertujuan untuk ...',opts:['Menagih pajak dari pejabat','Memperkaya database pemerintah','Transparansi harta kekayaan sebagai upaya pencegahan korupsi','Menentukan gaji pejabat','Keperluan asuransi pejabat'],ans:2,discuss:'LHKPN adalah instrumen pencegahan korupsi — pejabat wajib melaporkan harta sebelum, selama, dan setelah menjabat kepada KPK untuk memantau kewajaran kekayaan.'},
    {q:'Gratifikasi dalam bentuk perjalanan wisata "studi banding" yang ditawarkan kontraktor kepada pejabat pengadaan harus ...',opts:['Diterima karena berupa layanan bukan uang tunai','Diterima namun dilaporkan setelah kembali','Ditolak dan dilaporkan kepada atasan dan/atau unit anti-gratifikasi','Dipertimbangkan berdasarkan nilai perjalanannya','Diterima asal tidak mempengaruhi keputusan'],ans:2,discuss:'Gratifikasi apapun bentuknya (uang, barang, perjalanan) yang berhubungan dengan jabatan harus ditolak tegas dan dilaporkan. Menerima = suap, meski bukan uang tunai.'},
    {q:'Prinsip "pembuktian terbalik" dalam hukum korupsi Indonesia berarti ...',opts:['Jaksa tidak perlu membuktikan apapun','Terdakwa DAPAT membuktikan harta kekayaannya bukan dari korupsi','Hukuman diputuskan sebelum pengadilan','Semua terdakwa korupsi langsung dinyatakan bersalah','Hakim memutus tanpa mendengar terdakwa'],ans:1,discuss:'Pasal 37 UU Tipikor: terdakwa korupsi BOLEH/diperkenankan membuktikan bahwa hartanya bukan hasil korupsi — ini kekhususan hukum pidana korupsi yang berbeda dari perkara pidana biasa.'},
    {q:'Perlindungan bagi pelapor korupsi (whistleblower) di Indonesia diatur dalam ...',opts:['UU No. 5/2014','UU No. 20/2001','UU No. 13/2006 tentang Perlindungan Saksi dan Korban','UU No. 30/2002','UU No. 25/2009'],ans:2,discuss:'UU No. 13 Tahun 2006 tentang Perlindungan Saksi dan Korban memberikan perlindungan hukum bagi whistleblower termasuk kerahasiaan identitas dan larangan pembalasan.'},
    {q:'Ketika menemukan rekan satu unit melakukan penggelapan kecil yang mungkin tidak disadarinya, langkah pertama yang tepat adalah ...',opts:['Diam karena "kecil" jumlahnya','Ikut mengambil manfaat serupa','Berbicara secara privat kepada rekan tersebut, menjelaskan bahwa tindakannya bermasalah, dan mendorongnya untuk menghentikan dan memperbaiki','Langsung melaporkan ke inspektorat tanpa dialog','Membicarakan kepada semua rekan kantor'],ans:2,discuss:'Menemukan masalah integritas rekan: langkah pertama adalah dialog privat yang konstruktif. Berikan kesempatan perbaikan terlebih dahulu sebelum eskalasi ke saluran resmi.'},
    {q:'9 nilai anti-korupsi yang dikembangkan KPK termasuk semua di bawah ini, KECUALI ...',opts:['Jujur dan Peduli','Mandiri dan Disiplin','Tanggung Jawab dan Kerja Keras','Sederhana dan Berani','Kaya dan Ambisius'],ans:4,discuss:'9 nilai anti-korupsi KPK: Jujur, Peduli, Mandiri, Disiplin, Tanggung Jawab, Kerja Keras, Sederhana, Berani, Adil. "Kaya dan Ambisius" bukan termasuk nilai-nilai tersebut.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-profesional', icon:'💼', label:'Profesionalisme & BerAKHLAK',
  content:`
<h2>💼 Profesionalisme & BerAKHLAK</h2>
<p class="mc-sub">Etos kerja, standar profesional, dan nilai-nilai dasar ASN</p>

<h3>1. BerAKHLAK — Nilai Dasar ASN</h3>
<table class="tbl"><thead><tr><th>Nilai</th><th>Perilaku Utama</th><th>Contoh Konkret</th></tr></thead><tbody>
<tr><td><strong>Berorientasi Pelayanan</strong></td><td>Memahami dan memenuhi kebutuhan masyarakat</td><td>Menyederhanakan prosedur yang membingungkan warga</td></tr>
<tr><td><strong>Akuntabel</strong></td><td>Bertanggung jawab penuh atas kepercayaan yang diberikan</td><td>Melaporkan kondisi anggaran secara jujur meski tidak tercapai</td></tr>
<tr><td><strong>Kompeten</strong></td><td>Terus belajar dan memberikan kualitas terbaik</td><td>Aktif mengikuti pelatihan meski merasa sudah cukup kompeten</td></tr>
<tr><td><strong>Harmonis</strong></td><td>Menghargai setiap orang, membangun lingkungan kondusif</td><td>Menjadi penengah netral saat rekan berselisih</td></tr>
<tr><td><strong>Loyal</strong></td><td>Berdedikasi pada bangsa, negara, dan instansi</td><td>Menolak membocorkan data rahasia meski diminta mantan atasan</td></tr>
<tr><td><strong>Adaptif</strong></td><td>Terus berinovasi dan antusias menghadapi perubahan</td><td>Aktif mempelajari sistem e-government baru dan membantu rekan</td></tr>
<tr><td><strong>Kolaboratif</strong></td><td>Membangun kerjasama yang sinergis</td><td>Mendatangi langsung unit lain yang lambat merespons permintaan data</td></tr>
</tbody></table>

<h3>2. Standar Profesionalisme ASN</h3>
<ul>
<li><strong>Kompetensi teknis</strong>: kemampuan melaksanakan tugas sesuai bidang</li>
<li><strong>Kompetensi manajerial</strong>: kemampuan merencanakan, mengelola, dan mengembangkan</li>
<li><strong>Kompetensi sosio-kultural</strong>: kemampuan bekerja dalam keberagaman</li>
<li><strong>Perilaku kerja</strong>: integritas, komitmen, kerjasama, orientasi pada hasil</li>
</ul>

<h3>3. Etika Kerja ASN</h3>
<div class="info">
<strong>Prinsip etika kerja profesional:</strong><br>
① Memberikan yang terbaik terlepas dari skala tugasnya<br>
② Komunikasi asertif: menyampaikan pendapat/batasan dengan tegas namun sopan<br>
③ Menjaga kerahasiaan informasi yang diamanahkan<br>
④ Menghindari konflik kepentingan<br>
⑤ Menjaga citra instansi dalam perilaku sehari-hari
</div>

<h3>4. Kode Etik dan Kode Perilaku ASN</h3>
<p>Berdasarkan PP No. 42 Tahun 2004 dan UU No. 5 Tahun 2014, ASN wajib:</p>
<ul>
<li>Setia dan taat kepada Pancasila, UUD 1945, NKRI, dan pemerintah yang sah</li>
<li>Menjaga persatuan dan kesatuan bangsa</li>
<li>Bekerja dengan jujur, tertib, cermat, dan bersemangat untuk kepentingan negara</li>
<li>Melaporkan dengan segera kepada atasannya apabila mengetahui terdapat kemungkinan terjadi pelanggaran hukum</li>
<li>Tidak menyalahgunakan wewenang</li>
<li>Menjaga kerahasiaan yang menurut sifatnya atau perintah harus dirahasiakan</li>
</ul>

<h3>5. Growth Mindset vs Fixed Mindset</h3>
<table class="tbl"><thead><tr><th>Aspek</th><th>Fixed Mindset</th><th>Growth Mindset</th></tr></thead><tbody>
<tr><td>Tantangan</td><td>Dihindari</td><td>Diterima sebagai peluang belajar</td></tr>
<tr><td>Kegagalan</td><td>Menyerah</td><td>Belajar dan bangkit</td></tr>
<tr><td>Kritik</td><td>Diabaikan/defensif</td><td>Diterima sebagai umpan balik berharga</td></tr>
<tr><td>Kemampuan</td><td>Dianggap tetap</td><td>Dianggap dapat dikembangkan</td></tr>
<tr><td>Sukses orang lain</td><td>Ancaman</td><td>Inspirasi dan pembelajaran</td></tr>
</tbody></table>`,
  quiz:[
    {q:'Nilai BerAKHLAK "Akuntabel" berarti ASN harus ...',opts:['Hanya melapor jika diminta','Melaksanakan tugas dengan jujur, cermat, disiplin, dan bertanggung jawab penuh atas kepercayaan yang diberikan','Menghindari tugas yang sulit','Selalu menyetujui keputusan atasan','Bekerja keras hanya jika ada bonus'],ans:1,discuss:'Akuntabel = bertanggung jawab atas kepercayaan yang diberikan — melaksanakan dengan jujur, cermat, disiplin, berintegritas tinggi.'},
    {q:'Nilai BerAKHLAK "Adaptif" bagi ASN berarti ...',opts:['Hanya mengikuti perintah atasan','Menolak perubahan karena berisiko','Terus berinovasi dan antusias dalam menggerakkan dan menghadapi perubahan','Beradaptasi hanya jika ada instruksi tertulis','Menghindari tugas baru'],ans:2,discuss:'Adaptif = ASN terus berinovasi, aktif mengembangkan kreativitas, dan antusias menghadapi serta mendorong perubahan yang positif.'},
    {q:'Ketika menghadapi tugas yang jauh di bawah kapasitas dan tidak menantang, sikap profesional terbaik adalah ...',opts:['Menolak tugas karena tidak sesuai kapasitas','Mengerjakan dengan sembarangan','Mengerjakan dengan standar terbaik tetap, sambil proaktif mencari peluang kontribusi tambahan dan diskusi pengembangan karir','Mengeluh kepada rekan terus-menerus','Meminta mutasi segera'],ans:2,discuss:'Profesionalisme = memberikan yang terbaik terlepas dari skala tugasnya. Sambil itu, komunikasi proaktif dengan atasan tentang pengembangan adalah langkah tepat.'},
    {q:'Growth mindset berbeda dari fixed mindset terutama dalam cara memandang ...',opts:['Jumlah gaji','Senioritas dalam jabatan','Kegagalan dan tantangan sebagai peluang belajar dan berkembang','Ketepatan jam kerja','Jenis pekerjaan yang dilakukan'],ans:2,discuss:'Growth mindset: kegagalan = pembelajaran, tantangan = peluang tumbuh, kemampuan = dapat dikembangkan. Fixed mindset sebaliknya.'},
    {q:'Ketika diminta mempresentasikan hasil riset kepada pimpinan senior yang tidak berlatar belakang teknis, persiapan yang tepat adalah ...',opts:['Menyajikan seperti presentasi teknis biasa','Menyederhanakan berlebihan sampai substansi hilang','Menyesuaikan bahasa, menggunakan visualisasi intuitif, dan menyoroti implikasi kebijakan yang relevan','Meminta rekan yang lebih pandai presentasi','Mengirim laporan tertulis saja'],ans:2,discuss:'Komunikasi yang efektif disesuaikan dengan audiensnya. Pimpinan senior butuh implikasi kebijakan, bukan detail metodologis.'},
    {q:'Nilai BerAKHLAK "Harmonis" menekankan pentingnya ...',opts:['Menyamakan semua pendapat','Menghindari konflik dengan cara apapun','Menghargai setiap orang dan membangun lingkungan kerja yang kondusif','Setuju dengan semua kebijakan','Tidak pernah berselisih dengan rekan'],ans:2,discuss:'Harmonis = menghargai setiap orang apapun latar belakangnya, suka menolong, dan aktif membangun lingkungan kerja yang kondusif dan saling mendukung.'},
    {q:'Kode etik ASN mengharuskan pelaporan kepada atasan jika ...',opts:['Rekan tidak masuk tanpa keterangan','Mengetahui adanya kemungkinan pelanggaran hukum di instansi','Atasan tidak disukai','Rekan mendapat promosi','Pekerjaan tidak sesuai deskripsi jabatan'],ans:1,discuss:'PP No. 42/2004: ASN wajib melaporkan segera kepada atasan apabila mengetahui terdapat kemungkinan terjadi pelanggaran hukum, disiplin, atau masalah integritas.'},
    {q:'Ketika inovasi yang diterapkan ternyata tidak berhasil, respons profesional adalah ...',opts:['Menyembunyikan kegagalan','Menyalahkan kondisi eksternal','Menganalisis penyebab kegagalan secara objektif, mengidentifikasi pembelajaran, dan iterasi solusi yang lebih baik','Meninggalkan inovasi dan kembali ke cara lama','Menyalahkan rekan yang ikut terlibat'],ans:2,discuss:'Organisasi inovatif menggunakan "fail fast, learn fast": kegagalan adalah sumber pembelajaran berharga untuk iterasi yang lebih baik.'},
    {q:'Nilai BerAKHLAK "Kolaboratif" bagi ASN berarti ...',opts:['Bekerja sendiri demi efisiensi','Hanya berkolaborasi dalam tim yang sama','Membangun kerjasama yang sinergis lintas unit dan pemangku kepentingan','Menunggu unit lain berinisiatif duluan','Kolaborasi hanya jika ada instruksi atasan'],ans:2,discuss:'Kolaboratif = membangun kerja sama yang sinergis, termasuk proaktif membangun kolaborasi lintas unit, lintas instansi, dan dengan pemangku kepentingan eksternal.'},
    {q:'Prinsip "kompetensi sosio-kultural" ASN berarti ...',opts:['Hanya bekerja dengan rekan satu daerah','Kemampuan mengoperasikan media sosial','Kemampuan bekerja efektif dalam lingkungan yang beragam suku, agama, dan budaya','Kemampuan berbahasa asing','Kemampuan networking dengan pejabat tinggi'],ans:2,discuss:'Kompetensi sosio-kultural = kemampuan memahami dan bekerja dengan efektif dalam konteks keberagaman budaya, agama, suku, dan latar belakang sosial yang berbeda-beda.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-jejaring', icon:'🌐', label:'Jejaring & Kolaborasi',
  content:`
<h2>🌐 Jejaring & Kolaborasi</h2>
<p class="mc-sub">Membangun kerja sama, sinergi lintas unit, dan pengelolaan hubungan profesional</p>

<h3>1. Pentingnya Kolaborasi dalam Pemerintahan</h3>
<p>Tantangan pemerintahan modern bersifat kompleks dan lintas sektoral — tidak bisa diselesaikan oleh satu unit atau lembaga. Kolaborasi adalah keniscayaan, bukan pilihan.</p>
<div class="info">
<strong>Manfaat Kolaborasi Efektif:</strong><br>
• Pemecahan masalah yang lebih komprehensif (perspektif beragam)<br>
• Efisiensi sumber daya (menghindari duplikasi)<br>
• Inovasi yang lebih tinggi (pertemuan berbagai keahlian)<br>
• Implementasi yang lebih kuat (dukungan lebih luas)<br>
• Pembelajaran organisasi yang berkelanjutan
</div>

<h3>2. Jenis-Jenis Kolaborasi Pemerintahan</h3>
<table class="tbl"><thead><tr><th>Jenis</th><th>Contoh</th></tr></thead><tbody>
<tr><td><strong>Kolaborasi Intra-unit</strong></td><td>Kerja sama antar pegawai satu divisi</td></tr>
<tr><td><strong>Kolaborasi Lintas Unit</strong></td><td>Koordinasi antar bidang/bagian dalam satu instansi</td></tr>
<tr><td><strong>Kolaborasi Lintas Instansi</strong></td><td>Koordinasi antar kementerian/lembaga (K/L)</td></tr>
<tr><td><strong>Kolaborasi Pusat-Daerah</strong></td><td>Pemerintah pusat dan daerah dalam implementasi kebijakan</td></tr>
<tr><td><strong>Kolaborasi Publik-Swasta (PPP)</strong></td><td>Kemitraan pemerintah dengan sektor bisnis</td></tr>
<tr><td><strong>Kolaborasi Multi-Pemangku</strong></td><td>Pemerintah, LSM, akademisi, media, masyarakat</td></tr>
</tbody></table>

<h3>3. Hambatan Kolaborasi</h3>
<ul>
<li><strong>Ego sektoral</strong>: setiap unit merasa urusan hanya miliknya (silo mentality)</li>
<li><strong>Perebutan kredit</strong>: tidak mau berbagi pengakuan atas keberhasilan bersama</li>
<li><strong>Perbedaan budaya organisasi</strong>: nilai dan cara kerja yang berbeda</li>
<li><strong>Perbedaan kepentingan</strong>: prioritas yang bertentangan</li>
<li><strong>Hambatan komunikasi</strong>: bahasa teknis, hierarki yang kaku</li>
</ul>

<h3>4. Strategi Membangun Kolaborasi Efektif</h3>
<div class="info">
① <strong>Bangun kepercayaan terlebih dahulu</strong> sebelum meminta kerja sama<br>
② <strong>Identifikasi kepentingan bersama</strong> yang menjadi landasan kolaborasi<br>
③ <strong>Komunikasi yang terbuka dan transparan</strong> tentang kendala dan ekspektasi<br>
④ <strong>Distribusi kredit yang adil</strong> — akui kontribusi semua pihak secara proporsional<br>
⑤ <strong>Kelola perbedaan secara konstruktif</strong> — gunakan sebagai kekayaan, bukan hambatan<br>
⑥ <strong>Evaluasi dan refleksi bersama</strong> — belajar dari pengalaman kolaborasi
</div>

<h3>5. Tim Multidisiplin</h3>
<p>Tim yang terdiri dari anggota dengan spesialisasi berbeda-beda membutuhkan:</p>
<ul>
<li>Pemahaman bersama tentang tujuan yang ingin dicapai</li>
<li>Penghargaan atas kontribusi unik setiap spesialisasi</li>
<li>Fasilitasi diskusi yang inklusif</li>
<li>Kepemimpinan yang memungkinkan cross-learning</li>
</ul>`,
  quiz:[
    {q:'Hambatan kolaborasi yang disebut "silo mentality" berarti ...',opts:['Rekan kerja bekerja terlalu keras','Setiap unit merasa urusan hanya miliknya dan enggan berbagi informasi/sumber daya','Ruang kerja yang terlalu sempit','Kurangnya anggaran untuk koordinasi','Terlalu banyak rapat koordinasi'],ans:1,discuss:'Silo mentality = mentalitas unit/departemen yang menganggap urusan hanya miliknya, tidak mau berbagi informasi atau bekerja sama dengan unit lain. Ini hambatan utama kolaborasi efektif.'},
    {q:'Ketika proyek membutuhkan data dari unit lain yang lambat merespons, langkah kolaboratif terbaik adalah ...',opts:['Menyerah dan mengerjakan tanpa data','Mengeluh kepada pimpinan','Mendatangi langsung kepala unit, memahami kendala mereka, dan mendiskusikan solusi mutual','Meminta rekan lain memaksa unit tersebut','Menunggu tanpa batas waktu'],ans:2,discuss:'Kolaborasi lintas unit memerlukan inisiatif aktif dan empati terhadap kendala pihak lain. Pendekatan langsung yang solutif lebih efektif dari eskalasi sepihak.'},
    {q:'Prinsip "distribusi kredit yang adil" dalam kolaborasi berarti ...',opts:['Semua anggota dapat kredit yang sama rata','Hanya pemimpin yang mendapat kredit','Mengakui kontribusi spesifik setiap pihak secara proporsional','Tidak perlu pengakuan resmi','Kredit hanya diberikan saat proyek sukses total'],ans:2,discuss:'Distribusi kredit yang adil = mengakui kontribusi unik setiap anggota/pihak secara proporsional dengan kontribusinya — membangun kepercayaan dan mendorong kolaborasi berkelanjutan.'},
    {q:'Kolaborasi antara pemerintah dengan sektor bisnis dalam pelaksanaan layanan publik disebut ...',opts:['Kolaborasi intra-unit','Kolaborasi lintas instansi','Public-Private Partnership (PPP)','Kolaborasi Pusat-Daerah','Kolaborasi multi-pemangku'],ans:2,discuss:'Public-Private Partnership (PPP) atau Kerjasama Pemerintah dan Badan Usaha (KPBU) adalah kemitraan antara pemerintah dengan sektor swasta dalam penyediaan infrastruktur dan layanan publik.'},
    {q:'Ketika dua unit berbeda mengklaim "keberhasilan" proyek bersama untuk laporan masing-masing, sikap terbaik adalah ...',opts:['Ikut mengklaim sepihak untuk unit Anda','Diam karena tidak mau konflik','Mengusulkan narasi keberhasilan bersama yang akurat — mengakui kontribusi semua pihak secara proporsional','Melapor kepada atasan bahwa unit lain mencuri kredit','Tidak peduli karena toh sudah selesai'],ans:2,discuss:'Narasi keberhasilan kolektif yang jujur membangun kepercayaan antar unit dan mendorong kultur kerja sama jangka panjang.'},
    {q:'Tim multidisiplin yang efektif membutuhkan ...',opts:['Semua anggota memiliki keahlian yang sama','Satu ahli yang mendominasi seluruh diskusi','Pemahaman bersama tentang tujuan dan penghargaan atas kontribusi unik setiap spesialisasi','Tidak ada diskusi — langsung bekerja','Pemisahan tugas yang ketat tanpa koordinasi'],ans:2,discuss:'Tim multidisiplin efektif: pemahaman bersama tentang tujuan + penghargaan atas kontribusi unik + fasilitasi diskusi inklusif + cross-learning antar spesialisasi.'},
    {q:'Kolaborasi yang baik dimulai dari ...',opts:['Langsung meminta bantuan tanpa perkenalan','Membangun kepercayaan dan mengidentifikasi kepentingan bersama terlebih dahulu','Memenangkan argumen agar pihak lain mengikuti','Menjanjikan imbalan finansial','Menunggu pihak lain yang memulai'],ans:1,discuss:'Kolaborasi efektif dibangun di atas kepercayaan dan kepentingan bersama. Tanpa kepercayaan, kerja sama akan bersifat transaksional dan mudah runtuh.'},
    {q:'Manfaat utama dari perspektif beragam dalam kolaborasi lintas spesialisasi adalah ...',opts:['Membuat rapat lebih lama','Mempersulit pengambilan keputusan','Menghasilkan solusi yang lebih komprehensif dan inovatif','Meningkatkan beban kerja','Memperlambat implementasi'],ans:2,discuss:'Perspektif beragam dari berbagai spesialisasi menghasilkan pemahaman masalah yang lebih lengkap dan solusi yang lebih inovatif daripada perspektif tunggal.'},
    {q:'Ketika kolaborasi proyek inovasi lintas unit berjalan lancar, cara memastikan keberlanjutannya adalah ...',opts:['Mengakhiri kolaborasi setelah satu proyek','Tidak mendokumentasikan proses','Mendokumentasikan pembelajaran, mengakui kontribusi bersama, dan membangun mekanisme kolaborasi yang berkelanjutan','Menyimpan pengalaman untuk diri sendiri','Hanya melanjutkan jika ada anggaran baru'],ans:2,discuss:'Kolaborasi berkelanjutan dibangun dari dokumentasi pembelajaran, penghargaan mutual, dan formalisasi mekanisme kerja sama untuk proyek-proyek berikutnya.'},
    {q:'Perbedaan kepentingan antar unit yang berpotensi menghambat kolaborasi sebaiknya dikelola dengan cara ...',opts:['Memaksa unit lain mengikuti kepentingan unit Anda','Mengabaikan perbedaan dan berharap hilang sendiri','Mendiskusikan secara terbuka, mencari titik temu, dan membangun kompromi berbasis kepentingan bersama yang lebih besar','Melaporkan unit lain kepada pimpinan','Menghindari interaksi dengan unit tersebut'],ans:2,discuss:'Perbedaan kepentingan adalah normal dalam kolaborasi. Diskusi terbuka yang mencari titik temu dan kompromi berbasis kepentingan bersama yang lebih besar adalah pendekatan yang konstruktif.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-sosialbudaya', icon:'🌍', label:'Sosial Budaya & Inklusi',
  content:`
<h2>🌍 Sosial Budaya & Inklusi</h2>
<p class="mc-sub">Kepekaan budaya, kepemimpinan inklusif, dan pelayanan berbasis kearifan lokal</p>

<h3>1. Kepekaan Budaya (Cultural Sensitivity)</h3>
<p>Kepekaan budaya berarti kemampuan mengenali, memahami, dan menghormati perbedaan budaya — serta menggunakannya sebagai aset dalam pelayanan, bukan menganggapnya sebagai hambatan.</p>

<h3>2. ASN di Daerah Multikultural</h3>
<div class="info">
<strong>Prinsip bertugas di daerah beragam:</strong><br>
① Pelajari budaya dan kearifan lokal sebelum dan selama bertugas<br>
② Hindari etnosentrisme — jangan menilai budaya lain dengan standar budaya sendiri<br>
③ Tunjukkan apresiasi tulus, bukan basa-basi<br>
④ Integrasikan kearifan lokal dalam desain program dan kebijakan<br>
⑤ Bangun kepercayaan tokoh adat dan masyarakat sebagai modal sosial
</div>

<h3>3. Implementasi Kebijakan yang Sensitif Budaya</h3>
<p>Kebijakan yang tidak mempertimbangkan konteks budaya lokal sering gagal di implementasi. Prinsip:</p>
<ul>
<li>Co-design dengan masyarakat — libatkan sejak perencanaan</li>
<li>Adaptasi pendekatan (bukan substansi) kebijakan dengan kearifan lokal</li>
<li>Gunakan tokoh adat sebagai jembatan sosialisasi</li>
<li>Bersikap fleksibel dalam metode, tegas dalam tujuan</li>
</ul>

<h3>4. Inklusi dalam Tim Kerja</h3>
<p>Tim inklusif memastikan semua anggota merasa dihargai dan dapat berkontribusi secara penuh, terlepas dari latar belakang mereka.</p>
<table class="tbl"><thead><tr><th>Perilaku Eksklusif</th><th>Perilaku Inklusif</th></tr></thead><tbody>
<tr><td>Mendominasi diskusi</td><td>Mengundang partisipasi aktif semua anggota</td></tr>
<tr><td>Mengabaikan anggota "diam"</td><td>Secara aktif mengundang kontribusi anggota diam</td></tr>
<tr><td>Membuat lelucon SARA</td><td>Menggunakan humor yang inklusif dan aman</td></tr>
<tr><td>Menilai ide dari siapa yang mengucapkan</td><td>Menilai ide berdasarkan kualitasnya</td></tr>
<tr><td>Membangun "in-group" dan mengucilkan orang lain</td><td>Membangun lingkungan aman untuk semua</td></tr>
</tbody></table>

<h3>5. Konflik Sosial-Budaya</h3>
<p>Ketika terjadi konflik yang bernuansa budaya:</p>
<ul>
<li>Jangan memihak secara etnis/agama — tetap netral dan berbasis fakta</li>
<li>Gunakan tokoh lintas budaya sebagai jembatan</li>
<li>Prioritaskan dialog dan mediasi</li>
<li>Atasi akar masalah, bukan hanya gejala</li>
<li>Bangun mekanisme pencegahan konflik jangka panjang</li>
</ul>

<h3>6. Kearifan Lokal sebagai Aset</h3>
<p>Indonesia memiliki kekayaan kearifan lokal yang dapat menjadi solusi kontekstual: gotong royong, musyawarah mufakat, subak (Bali), sasi (Maluku), dsb. ASN yang cerdas mengintegrasikan kearifan lokal dalam implementasi program.</p>`,
  quiz:[
    {q:'Etnosentrisme dalam konteks bertugas di daerah multikultural berarti ...',opts:['Mencintai budaya daerah sendiri','Mempelajari budaya daerah setempat','Menilai budaya lain dengan standar budaya sendiri sehingga menganggap budaya lain lebih rendah','Menghormati semua budaya secara setara','Mempromosikan budaya nasional'],ans:2,discuss:'Etnosentrisme = menilai budaya lain berdasarkan standar dan nilai budaya sendiri — cenderung mengganggap budaya sendiri lebih unggul. Ini harus dihindari ASN dalam pelayanan multikultural.'},
    {q:'Ketika program kebijakan mendapat resistensi kuat dari tokoh adat karena dianggap bertentangan dengan nilai lokal, langkah terbaik adalah ...',opts:['Memaksa implementasi karena itu kebijakan resmi','Membatalkan kebijakan sepenuhnya','Mengadakan dialog dengan tokoh adat, mendengarkan kekhawatiran, dan mencari pendekatan implementasi yang menghormati nilai lokal','Melaporkan tokoh adat kepada kepolisian','Mencari komunitas lain yang lebih mudah'],ans:2,discuss:'Implementasi efektif memerlukan legitimasi sosial-budaya. Dialog dan adaptasi pendekatan (bukan substansi) kebijakan adalah kunci implementasi yang berkelanjutan dan berhasil.'},
    {q:'Perilaku inklusif dalam rapat tim yang efektif adalah ...',opts:['Membiarkan perdebatan berjalan sendiri','Hanya memberikan waktu kepada yang sependapat','Secara aktif mengundang kontribusi dari anggota yang lebih diam, menciptakan ruang aman untuk semua suara','Memotong anggota vokal agar yang lain bisa bicara','Membatasi diskusi hanya 10 menit'],ans:2,discuss:'Fasilitasi inklusif: mengundang anggota diam — bukan memotong yang vocal — membangun keseimbangan partisipasi yang produktif dan memastikan semua perspektif terserap.'},
    {q:'Kearifan lokal "gotong royong" yang diintegrasikan dalam implementasi program pembangunan merupakan contoh ...',opts:['Pemborosan waktu dengan ritual tradisional','Ketidakefisienan birokrasi','Pemanfaatan modal sosial lokal untuk memperkuat implementasi program','Pelanggaran terhadap prinsip profesionalisme','Favoritisme terhadap satu kelompok'],ans:2,discuss:'Gotong royong adalah bentuk modal sosial yang terbukti efektif dalam memobilisasi partisipasi masyarakat. Mengintegrasikannya dalam program pembangunan meningkatkan efektivitas dan keberlanjutan.'},
    {q:'Dalam menangani konflik yang bernuansa budaya, ASN harus ...',opts:['Memihak kelompok yang lebih besar jumlahnya','Memihak kelompok yang paling berpengaruh secara politik','Tetap netral berbasis fakta dan hukum, menggunakan tokoh lintas budaya sebagai jembatan','Menghindari keterlibatan sama sekali','Langsung menetapkan keputusan tanpa dialog'],ans:2,discuss:'ASN dalam konflik sosial-budaya: netral berbasis fakta dan hukum, gunakan tokoh lintas budaya sebagai mediator, prioritaskan dialog, dan atasi akar masalah bukan hanya gejala.'},
    {q:'Sensitivitas budaya dalam pelayanan publik berarti ...',opts:['Mengutamakan budaya mayoritas','Menerapkan standar pelayanan yang seragam tanpa mempertimbangkan konteks budaya','Mengenali, memahami, dan menghormati perbedaan budaya dalam pelayanan','Hanya berlaku untuk daerah terpencil','Menghindari isu budaya dalam pelayanan'],ans:2,discuss:'Sensitivitas budaya = kemampuan mengenali, memahami, dan menghormati perbedaan budaya — menggunakannya sebagai aset pelayanan, bukan mengabaikan atau menganggapnya hambatan.'},
    {q:'Program pemerintah yang melibatkan masyarakat dalam proses perencanaan (co-design) biasanya lebih berhasil karena ...',opts:['Lebih mahal sehingga lebih berkualitas','Masyarakat yang merancang pasti paling tahu','Meningkatkan rasa kepemilikan dan relevansi program terhadap kebutuhan nyata masyarakat','Mengurangi tanggung jawab pemerintah','Proses yang lebih cepat'],ans:2,discuss:'Co-design meningkatkan relevansi (program sesuai kebutuhan nyata) dan rasa kepemilikan (masyarakat merasa program milik mereka) — keduanya kunci keberhasilan implementasi.'},
    {q:'Ketika ada anggota tim yang sering dikucilkan rekan-rekan karena dianggap "berbeda", peran Anda adalah ...',opts:['Mengabaikan karena itu urusan pribadi','Ikut mengucilkan agar tidak dianggap berbeda','Membangun inklusi aktif: memasukkan anggota tersebut dalam diskusi dan secara privat membicarakan dinamika kepada pelaku','Langsung menegur pelaku di forum terbuka','Hanya mengamati tanpa intervensi'],ans:2,discuss:'Intervensi inklusif yang terstruktur — bukan konfrontasi publik — lebih efektif mengubah dinamika tim secara berkelanjutan. Intervensi privat kepada pelaku memberikan kesempatan perubahan.'},
    {q:'Prinsip "adaptasi pendekatan, bukan substansi" dalam implementasi kebijakan berarti ...',opts:['Mengubah tujuan kebijakan agar cocok dengan budaya lokal','Mengabaikan standar nasional','Cara penyampaian dan metode disesuaikan dengan konteks lokal, namun tujuan/substansi kebijakan tetap dipertahankan','Kebijakan nasional tidak berlaku di daerah','Semua kebijakan bisa dimodifikasi bebas'],ans:2,discuss:'Adaptasi pendekatan = fleksibel dalam metode, tegas dalam tujuan. Cara sosialisasi, timing, dan mekanisme dapat disesuaikan budaya lokal, tapi substansi dan standar kebijakan dipertahankan.'},
    {q:'Contoh kearifan lokal yang dapat diintegrasikan dalam sistem pengelolaan sumber daya alam adalah ...',opts:['Gotong royong membangun gedung kantor','Sasi (Maluku) sebagai sistem larangan adat pengelolaan sumber daya laut','Upacara adat sebelum rapat','Pakaian tradisional untuk acara resmi','Seni tradisional dalam dekorasi kantor'],ans:1,discuss:'Sasi adalah kearifan lokal Maluku yang melarang pengambilan sumber daya laut pada waktu tertentu — semacam periode recovery yang efektif menjaga keberlanjutan ekosistem laut.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-tik', icon:'💻', label:'TIK & Transformasi Digital',
  content:`
<h2>💻 TIK & Transformasi Digital</h2>
<p class="mc-sub">Literasi digital, keamanan siber, dan transformasi digital pemerintahan</p>

<h3>1. Transformasi Digital Pemerintahan</h3>
<p>Transformasi digital pemerintah bukan sekadar digitalisasi layanan, melainkan perubahan mendasar dalam cara pemerintah bekerja dan melayani menggunakan teknologi.</p>
<table class="tbl"><thead><tr><th>Tahap</th><th>Deskripsi</th><th>Contoh</th></tr></thead><tbody>
<tr><td><strong>Digitisasi</strong></td><td>Mengonversi analog ke digital</td><td>Scan dokumen fisik ke file digital</td></tr>
<tr><td><strong>Digitalisasi</strong></td><td>Mengubah proses menggunakan teknologi digital</td><td>Formulir online menggantikan formulir kertas</td></tr>
<tr><td><strong>Transformasi Digital</strong></td><td>Perubahan mendasar model layanan dan bisnis proses</td><td>Layanan terintegrasi berbasis data, pengambilan keputusan berbasis AI</td></tr>
</tbody></table>

<h3>2. Komponen Literasi Digital ASN</h3>
<div class="info">
① <strong>Literasi data</strong> — kemampuan membaca, menganalisis, dan menggunakan data<br>
② <strong>Literasi teknologi</strong> — memahami cara kerja teknologi digital<br>
③ <strong>Literasi manusia</strong> — kemampuan komunikasi dan kolaborasi di era digital<br>
④ <strong>Keamanan siber</strong> — memahami ancaman dan praktik keamanan digital<br>
⑤ <strong>Privasi dan etika digital</strong> — pengelolaan data secara bertanggung jawab
</div>

<h3>3. Ancaman Siber yang Umum</h3>
<table class="tbl"><thead><tr><th>Jenis Ancaman</th><th>Deskripsi</th><th>Pencegahan</th></tr></thead><tbody>
<tr><td><strong>Phishing</strong></td><td>Email/pesan palsu yang mengelabui untuk mendapat kredensial</td><td>Verifikasi pengirim, jangan klik tautan mencurigakan</td></tr>
<tr><td><strong>Malware/Ransomware</strong></td><td>Software berbahaya yang merusak/mengenkripsi data</td><td>Update antivirus, jangan unduh dari sumber tidak terpercaya</td></tr>
<tr><td><strong>Social Engineering</strong></td><td>Manipulasi psikologis untuk mendapat akses tidak sah</td><td>Verifikasi identitas sebelum berbagi informasi sensitif</td></tr>
<tr><td><strong>Data Breach</strong></td><td>Kebocoran data sensitif</td><td>Enkripsi data, kontrol akses ketat, monitoring</td></tr>
<tr><td><strong>Insider Threat</strong></td><td>Ancaman dari dalam organisasi</td><td>Prinsip least privilege, monitoring perilaku anomali</td></tr>
</tbody></table>

<h3>4. Respons Insiden Siber</h3>
<div class="hl">
Jika terjadi insiden keamanan siber (kebocoran data, akses tidak sah, malware):<br>
① <strong>Laporkan segera</strong> kepada tim IT dan atasan<br>
② <strong>Ikuti protokol keamanan</strong> yang telah ditetapkan<br>
③ <strong>Amankan sistem</strong> — putuskan koneksi jika perlu<br>
④ <strong>Jangan sembunyikan</strong> — penutupan insiden jauh lebih merusak<br>
⑤ <strong>Preservasi bukti</strong> — jangan hapus log akses untuk investigasi
</div>

<h3>5. Prinsip Transformasi Digital Inklusif</h3>
<ul>
<li>No one left behind — warga yang belum melek digital tidak boleh tertinggal</li>
<li>Layanan digital HARUS disertai opsi analog sebagai jembatan inklusivitas</li>
<li>Transformasi bertahap dengan program peningkatan literasi digital SDM</li>
<li>Keamanan dan privasi data warga harus dijaga ketat</li>
</ul>

<h3>6. SPBE (Sistem Pemerintahan Berbasis Elektronik)</h3>
<p>SPBE diatur dalam <strong>Perpres No. 95 Tahun 2018</strong>. Tujuan: mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, dan akuntabel melalui pemanfaatan teknologi informasi dan komunikasi secara terintegrasi.</p>`,
  quiz:[
    {q:'Phishing dalam konteks keamanan siber adalah ...',opts:['Memancing ikan secara digital','Email/pesan palsu yang mengelabui pengguna untuk memberikan kredensial atau mengklik tautan berbahaya','Serangan pada server dengan banjir permintaan','Enkripsi data tanpa izin','Pencurian perangkat keras komputer'],ans:1,discuss:'Phishing = serangan siber yang menggunakan email/pesan palsu yang tampak resmi untuk mengelabui target agar memberikan kredensial login atau mengklik tautan berbahaya.'},
    {q:'Ketika menerima email yang terlihat resmi meminta mengklik tautan dan memasukkan kredensial login instansi, tindakan yang tepat adalah ...',opts:['Langsung mengklik dan mengisi data','Mengabaikan tanpa melaporkan','Tidak mengklik, memverifikasi keaslian email melalui jalur resmi, dan melaporkan kepada tim IT sebagai potensi phishing','Meneruskan email ke semua rekan','Membalas email menanyakan tujuannya'],ans:2,discuss:'Golden rule: jangan klik tautan mencurigakan, selalu verifikasi melalui jalur terpisah (hubungi langsung pengirim via telepon/email resmi), dan laporkan ke tim keamanan IT.'},
    {q:'Perbedaan antara "digitalisasi" dan "transformasi digital" adalah ...',opts:['Tidak ada perbedaan, keduanya sama','Digitalisasi lebih mahal dari transformasi digital','Digitalisasi mengubah proses menggunakan teknologi; transformasi digital adalah perubahan mendasar model layanan dan bisnis proses','Transformasi digital hanya untuk perusahaan swasta','Digitalisasi hanya untuk dokumen, transformasi untuk seluruh organisasi'],ans:2,discuss:'Digitalisasi = mengubah proses/prosedur dengan teknologi digital. Transformasi digital = perubahan mendasar cara organisasi beroperasi dan memberikan nilai menggunakan teknologi sebagai fondasi.'},
    {q:'Ketika data sensitif warga mengalami kebocoran akibat akses tidak sah, tindakan PERTAMA yang harus dilakukan adalah ...',opts:['Diam karena khawatir disalahkan','Mencoba memperbaiki sendiri tanpa melaporkan','Segera melaporkan insiden kepada tim IT dan atasan dan mengikuti protokol keamanan','Memberitahu publik sebelum investigasi selesai','Menghapus log akses untuk menyembunyikan insiden'],ans:2,discuss:'Respons insiden siber: laporkan segera, ikuti protokol, amankan sistem. Menyembunyikan insiden jauh lebih merusak daripada menghadapinya secara transparan dan terstruktur.'},
    {q:'SPBE (Sistem Pemerintahan Berbasis Elektronik) diatur dalam ...',opts:['UU No. 11/2008','PP No. 60/2008','Perpres No. 95/2018','Permenpan RB No. 5/2018','UU No. 14/2008'],ans:2,discuss:'SPBE diatur dalam Perpres No. 95 Tahun 2018 tentang SPBE — bertujuan mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan dan akuntabel melalui pemanfaatan TIK secara terintegrasi.'},
    {q:'Komponen literasi digital ASN yang mencakup kemampuan membaca, menganalisis, dan menggunakan data disebut ...',opts:['Literasi teknologi','Literasi manusia','Literasi data','Literasi media','Literasi siber'],ans:2,discuss:'Literasi data = kemampuan memahami, menginterpretasikan, menganalisis, dan mengomunikasikan informasi berbasis data. Ini berbeda dari literasi teknologi (cara kerja teknologi) dan literasi manusia (komunikasi digital).'},
    {q:'Prinsip "no one left behind" dalam transformasi digital pemerintahan mengharuskan ...',opts:['Semua layanan harus digital sepenuhnya','Layanan digital disertai opsi analog sebagai jembatan bagi yang belum melek digital','Warga dipaksa belajar teknologi dulu','Layanan analog dihapus setelah 2 tahun','Semua ASN harus ahli teknologi'],ans:1,discuss:'"No one left behind" = tidak ada warga yang tertinggal. Layanan digital harus disertai opsi analog untuk memastikan aksesibilitas bagi semua, termasuk yang belum melek digital.'},
    {q:'Strategi terbaik untuk digitalisasi layanan yang melibatkan pegawai dengan literasi digital rendah adalah ...',opts:['Digitalisasi penuh tanpa memperhatikan kapasitas SDM','Batalkan rencana karena terlalu kompleks','Transformasi bertahap dengan program peningkatan literasi digital dan pendampingan intensif','Hanya digitalisasi sebagian kecil yang aman','Minta semua pegawai ikut pelatihan eksternal berbayar sendiri'],ans:2,discuss:'Transformasi digital inklusif: bertahap + program literasi digital + pendampingan intensif = memastikan tidak ada SDM yang tertinggal dalam transisi.'},
    {q:'Ancaman "insider threat" dalam keamanan siber merujuk pada ...',opts:['Serangan dari negara asing','Virus yang masuk dari internet','Ancaman keamanan yang berasal dari dalam organisasi sendiri (pegawai atau mantan pegawai)','Hacker profesional dari luar','Kerusakan hardware akibat bencana alam'],ans:2,discuss:'Insider threat = ancaman dari orang dalam organisasi (pegawai aktif, mantan pegawai, atau kontraktor) yang menyalahgunakan akses mereka — sering lebih berbahaya dari ancaman eksternal karena kepercayaan yang dimiliki.'},
    {q:'Prinsip "least privilege" dalam keamanan data berarti ...',opts:['Memberikan semua pegawai akses penuh untuk efisiensi','Setiap pengguna hanya diberikan akses minimum yang diperlukan untuk melaksanakan tugasnya','Hanya pimpinan yang boleh mengakses data','Semua data harus bersifat publik','Akses data tidak perlu diatur secara ketat'],ans:1,discuss:'Least privilege = setiap pengguna hanya mendapat akses minimum yang dibutuhkan untuk tugasnya. Ini membatasi risiko kebocoran data jika akun dibobol atau pegawai berbuat curang.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-prestasi', icon:'🚀', label:'Semangat Berprestasi & Inovasi',
  content:`
<h2>🚀 Semangat Berprestasi & Inovasi</h2>
<p class="mc-sub">Motivasi berprestasi, kreativitas, dan inovasi dalam pelayanan publik</p>

<h3>1. Motivasi Berprestasi</h3>
<p>ASN yang memiliki motivasi berprestasi tinggi (high achievement motivation) cenderung:</p>
<ul>
<li>Menetapkan target yang menantang namun realistis</li>
<li>Bertanggung jawab penuh atas hasil kerjanya</li>
<li>Aktif mencari umpan balik untuk perbaikan</li>
<li>Tekun dan tidak mudah menyerah dalam menghadapi hambatan</li>
<li>Bangga pada kualitas kerja, bukan sekadar menyelesaikan tugas</li>
</ul>

<h3>2. Inovasi dalam Sektor Publik</h3>
<p>Inovasi publik berbeda dari inovasi swasta — bukan tentang profit, melainkan tentang <strong>meningkatkan kualitas layanan dan kemanfaatan publik</strong>.</p>
<table class="tbl"><thead><tr><th>Jenis Inovasi</th><th>Contoh</th></tr></thead><tbody>
<tr><td><strong>Inovasi Produk/Layanan</strong></td><td>Layanan online yang menggantikan antrean fisik</td></tr>
<tr><td><strong>Inovasi Proses</strong></td><td>Penyederhanaan prosedur dari 7 langkah menjadi 3 langkah</td></tr>
<tr><td><strong>Inovasi Organisasi</strong></td><td>Struktur tim agile yang lebih adaptif dari birokrasi tradisional</td></tr>
<tr><td><strong>Inovasi Kebijakan</strong></td><td>Pendekatan baru dalam penanganan kemiskinan berbasis data</td></tr>
<tr><td><strong>Inovasi Kolaborasi</strong></td><td>Kemitraan baru antara pemerintah dan komunitas lokal</td></tr>
</tbody></table>

<h3>3. Proses Berinovasi</h3>
<div class="info">
① <strong>Identifikasi masalah/peluang</strong> — apa yang bisa diperbaiki?<br>
② <strong>Eksplorasi solusi</strong> — brainstorming tanpa batas<br>
③ <strong>Prototype/pilot</strong> — uji coba skala kecil<br>
④ <strong>Evaluasi dan iterasi</strong> — perbaiki berdasarkan data<br>
⑤ <strong>Skalasi</strong> — terapkan secara lebih luas jika berhasil<br>
⑥ <strong>Replikasi</strong> — bagikan ke instansi lain yang menghadapi masalah serupa
</div>

<h3>4. Advokasi Inovasi kepada Atasan</h3>
<ul>
<li>Siapkan proposal yang solid dengan data dan bukti</li>
<li>Hubungkan inovasi dengan prioritas dan target instansi</li>
<li>Tunjukkan analisis risiko dan mitingasinya</li>
<li>Usulan pilot project kecil lebih mudah disetujui dari perubahan besar</li>
<li>Persistence yang berbasis argumen kuat — jangan menyerah jika ditolak pertama kali</li>
</ul>

<h3>5. Pembelajaran dari Kegagalan</h3>
<div class="hl">
Organisasi inovatif menggunakan prinsip <strong>"fail fast, learn fast"</strong>:<br>
• Kegagalan yang terdokumentasi = aset pembelajaran<br>
• Analisis penyebab kegagalan secara objektif tanpa mencari kambing hitam<br>
• Gunakan insight dari kegagalan untuk iterasi yang lebih baik<br>
• Ciptakan budaya "psikologis aman" di mana gagal tidak dihukum, tapi dianalisis
</div>

<h3>6. Benchmarking dan Transfer Pengetahuan</h3>
<p>ASN yang inovatif aktif belajar dari praktik terbaik:</p>
<ul>
<li>Benchmarking dengan instansi/negara lain yang lebih maju</li>
<li>Adaptasi kontekstual: tidak copy-paste, sesuaikan dengan kondisi lokal</li>
<li>Pilot project untuk menguji sebelum penerapan penuh</li>
<li>Mendokumentasikan dan berbagi inovasi (replikasi)</li>
</ul>`,
  quiz:[
    {q:'Inovasi dalam sektor publik berbeda dari swasta terutama karena ...',opts:['Inovasi publik lebih lambat','Inovasi swasta lebih mahal','Inovasi publik berorientasi pada layanan dan kemanfaatan publik, bukan profit','Inovasi publik tidak memerlukan kreativitas','Inovasi swasta tidak memiliki dampak sosial'],ans:2,discuss:'Inovasi publik = berorientasi pada peningkatan kualitas layanan dan kemanfaatan masyarakat. Berbeda dari inovasi swasta yang orientasi utamanya adalah profit dan keunggulan kompetitif.'},
    {q:'Prinsip "fail fast, learn fast" dalam organisasi inovatif berarti ...',opts:['Sengaja membuat banyak kesalahan','Menghukum pegawai yang gagal','Mendorong eksperimen cepat, mendokumentasikan, dan belajar dari kegagalan untuk iterasi yang lebih baik','Hanya cepat dalam proses administrasi','Merahasiakan kegagalan dari pimpinan'],ans:2,discuss:'"Fail fast, learn fast" = kegagalan yang cepat dan terdokumentasi lebih baik dari penundaan panjang. Kegagalan adalah sumber pembelajaran yang mendorong iterasi lebih baik.'},
    {q:'Ketika memiliki ide inovasi layanan yang potensial namun atasan kurang antusias, langkah terbaik adalah ...',opts:['Membuang ide karena tidak didukung','Menerapkan tanpa persetujuan','Menyempurnakan ide dengan data dan bukti, dan mengajukan kembali dengan argumen yang lebih kuat','Langsung menerapkan tanpa persetujuan atasan','Mengeluh kepada rekan tentang atasan yang tidak inovatif'],ans:2,discuss:'Advokasi inovasi yang efektif memerlukan persiapan matang: data, bukti, proposal yang solid. Persistence berbasis argumen kuat jauh lebih efektif daripada menyerah atau memaksakan.'},
    {q:'Jenis inovasi yang melibatkan penyederhanaan atau peningkatan cara kerja internal (dari 7 langkah menjadi 3 langkah) disebut ...',opts:['Inovasi produk','Inovasi proses','Inovasi organisasi','Inovasi kebijakan','Inovasi kolaborasi'],ans:1,discuss:'Inovasi proses = perubahan dalam cara kerja, prosedur, atau alur yang meningkatkan efisiensi dan efektivitas — seperti penyederhanaan SOP dari 7 langkah menjadi 3 langkah.'},
    {q:'ASN yang memiliki motivasi berprestasi tinggi dicirikan oleh ...',opts:['Menghindari target yang menantang','Hanya bekerja jika diawasi atasan','Menetapkan target menantang namun realistis, bertanggung jawab atas hasil, dan aktif mencari umpan balik','Menyelesaikan tugas seadanya asal selesai','Mengutamakan quantity daripada quality'],ans:2,discuss:'Motivasi berprestasi tinggi: target menantang+realistis, bertanggung jawab penuh, aktif mencari umpan balik, tekun, dan bangga pada kualitas — bukan sekadar penyelesaian tugas.'},
    {q:'Ketika menemukan riset yang menunjukkan pendekatan efektif dari negara lain yang relevan dengan isu instansi, langkah terbaik adalah ...',opts:['Mengabaikan karena "kondisi kita berbeda"','Langsung menerapkan tanpa adaptasi','Mempelajari mendalam, identifikasi konteks lokal, dan kembangkan pilot project yang sesuai','Membicarakan ide ke rekan tanpa tindak lanjut','Menunggu instansi lain mencoba lebih dulu'],ans:2,discuss:'Transfer knowledge lintas negara yang efektif tidak copy-paste — perlu adaptasi kontekstual. Pilot project kecil adalah cara cerdas menguji konsep sebelum penerapan penuh.'},
    {q:'Pilot project dalam konteks inovasi layanan publik bertujuan untuk ...',opts:['Mengurangi anggaran inovasi','Membuktikan bahwa inovasi selalu gagal','Menguji konsep dalam skala kecil sebelum penerapan luas untuk meminimalkan risiko','Memenuhi kewajiban pelaporan inovasi','Mendapat penilaian positif dari atasan'],ans:2,discuss:'Pilot project = uji coba skala kecil yang terkontrol untuk memvalidasi konsep inovasi dan mengidentifikasi masalah sebelum penerapan penuh — meminimalkan risiko kegagalan skala besar.'},
    {q:'Mendokumentasikan dan berbagi inovasi yang berhasil kepada instansi lain yang menghadapi masalah serupa disebut ...',opts:['Plagiarisme','Replikasi/Transfer inovasi','Benchmarking','Pilot project','Skalasi'],ans:1,discuss:'Replikasi inovasi = mendokumentasikan dan berbagi solusi inovatif kepada instansi lain yang menghadapi masalah serupa — mempercepat penyebaran praktik terbaik di seluruh pemerintahan.'},
    {q:'Ketika ada keluhan warga yang paling umum yang ternyata bisa diselesaikan oleh satu perubahan kecil di SOP, langkah yang tepat adalah ...',opts:['Mengabaikan karena ada atasan yang bertanggung jawab','Mengubah SOP sendiri tanpa izin','Mendokumentasikan temuan, menyusun proposal perubahan SOP berbasis data, dan mengajukan secara resmi kepada pimpinan','Membicarakan kepada rekan saja','Menunggu waktu evaluasi tahunan'],ans:2,discuss:'Inovasi berbasis data pelanggan adalah bentuk inovasi paling valid. Mendokumentasikan + proposal terstruktur + jalur resmi adalah cara inovasi yang bertanggung jawab dan berkelanjutan.'},
    {q:'Budaya "psikologis aman" (psychological safety) dalam organisasi yang mendorong inovasi berarti ...',opts:['Tidak ada tekanan kerja sama sekali','Pegawai bebas melakukan apapun tanpa sanksi','Pegawai merasa aman untuk berbagi ide, mengambil risiko, dan mengakui kegagalan tanpa takut dihukum','Tidak ada evaluasi kinerja','Tidak ada hierarki dalam organisasi'],ans:2,discuss:'Psychological safety = kondisi di mana anggota tim merasa aman berbagi ide, mengambil risiko kalkulatif, dan mengakui kegagalan tanpa takut dipermalukan atau dihukum — fondasi budaya inovatif.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-perubahan', icon:'🔄', label:'Manajemen Perubahan',
  content:`
<h2>🔄 Manajemen Perubahan</h2>
<p class="mc-sub">Mengelola perubahan organisasi, resistensi, dan menjadi agen perubahan</p>

<h3>1. Mengapa Perubahan Sulit?</h3>
<p>Resistensi terhadap perubahan adalah reaksi <strong>normal manusiawi</strong>, bukan tanda kelemahan. Penyebabnya:</p>
<ul>
<li>Ketidakpastian tentang konsekuensi perubahan</li>
<li>Rasa kehilangan zona nyaman (loss of comfort zone)</li>
<li>Kurangnya pemahaman tentang "mengapa" perubahan diperlukan</li>
<li>Ketakutan kehilangan kompetisi setelah perubahan</li>
<li>Kurangnya kepercayaan pada pemimpin perubahan</li>
</ul>

<h3>2. Model Perubahan Lewin (3 Langkah)</h3>
<div class="info">
<strong>① Unfreeze (Mencairkan):</strong> Menciptakan rasa urgensi dan kesiapan untuk berubah — mengguncang status quo, menjelaskan "mengapa"<br><br>
<strong>② Change (Mengubah):</strong> Implementasi perubahan — pelatihan, coaching, komunikasi intensif, dukungan<br><br>
<strong>③ Refreeze (Membekukan):</strong> Menstabilkan perubahan sebagai norma baru — reward, penguatan, institusionalisasi
</div>

<h3>3. Model Perubahan Kotter (8 Langkah)</h3>
<div class="hl">
① Ciptakan rasa urgensi &nbsp;② Bangun koalisi yang kuat<br>
③ Rumuskan visi yang jelas &nbsp;④ Komunikasikan visi secara masif<br>
⑤ Berdayakan orang untuk bertindak &nbsp;⑥ Raih "kemenangan kecil" (quick wins)<br>
⑦ Konsolidasikan keberhasilan dan lanjutkan &nbsp;⑧ Institusionalisasikan perubahan
</div>

<h3>4. ASN sebagai Agen Perubahan</h3>
<p>ASN tidak hanya objek perubahan, tetapi <strong>aktor aktif</strong> yang mendorong perubahan positif dari dalam:</p>
<ul>
<li>Memotivasi rekan untuk menerima dan mendukung perubahan</li>
<li>Menjadi contoh dalam implementasi perubahan</li>
<li>Membantu mengatasi kekhawatiran rekan dengan empati</li>
<li>Mengidentifikasi dan melaporkan hambatan implementasi</li>
<li>Merayakan quick wins bersama untuk membangun momentum</li>
</ul>

<h3>5. Kepemimpinan Perubahan di Lingkungan Baru</h3>
<div class="info">
<strong>Langkah pertama memimpin perubahan di lingkungan baru:</strong><br>
① Diagnosis: pahami kondisi saat ini sebelum mengubah apapun<br>
② Listening: dengarkan kekhawatiran pegawai dengan empati<br>
③ Trust-building: bangun kepercayaan sebelum mendorong perubahan<br>
④ Quick wins: identifikasi perubahan kecil yang menunjukkan hasil cepat<br>
⑤ Scaling: perluas perubahan secara bertahap dengan melibatkan banyak pihak
</div>

<h3>6. VUCA — Konteks Perubahan Modern</h3>
<p>Era VUCA (Volatility, Uncertainty, Complexity, Ambiguity) menuntut ASN untuk:</p>
<ul>
<li><strong>V — Volatility:</strong> fleksibel, cepat beradaptasi</li>
<li><strong>U — Uncertainty:</strong> berani memutuskan dengan data terbatas</li>
<li><strong>C — Complexity:</strong> berpikir sistemik, lihat gambaran besar</li>
<li><strong>A — Ambiguity:</strong> toleran terhadap ketidakpastian, tidak terburu-buru menyimpulkan</li>
</ul>`,
  quiz:[
    {q:'Resistensi terhadap perubahan dalam organisasi biasanya disebabkan oleh ...',opts:['Pegawai yang malas','Atasan yang tidak tegas','Ketidakpastian, rasa kehilangan zona nyaman, dan kurangnya pemahaman tentang alasan perubahan','Kurangnya anggaran','Terlalu banyak perubahan sekaligus'],ans:2,discuss:'Resistensi = reaksi normal. Akar masalah: ketidakpastian, loss of comfort zone, fear of failure, dan kurangnya "sense of why" perubahan diperlukan.'},
    {q:'Langkah pertama dalam model Lewin untuk manajemen perubahan adalah ...',opts:['Change (implementasi)','Refreeze (stabilisasi)','Unfreeze (menciptakan urgensi dan kesiapan untuk berubah)','Freeze (mempertahankan)','Evaluate (evaluasi)'],ans:2,discuss:'Lewin 3-step: Unfreeze (mempersiapkan untuk berubah dengan menciptakan rasa urgensi) → Change (implementasi) → Refreeze (menstabilkan perubahan).'},
    {q:'"Perayaan kemenangan kecil" (celebrating small wins) dalam manajemen perubahan penting karena ...',opts:['Hanya untuk pesta','Tidak ada manfaat nyata','Membangun momentum, meningkatkan keyakinan, dan menunjukkan bahwa perubahan menghasilkan hasil nyata','Hanya untuk memperlihatkan ke pimpinan','Hanya formalitas proses'],ans:2,discuss:'Quick wins = kemenangan kecil yang dirayakan bersama membangun momentum perubahan, meningkatkan kepercayaan bahwa perubahan bisa berhasil, dan mempertahankan antusiasme.'},
    {q:'Peran ASN sebagai "agen perubahan" berarti ...',opts:['Hanya menunggu perintah untuk berubah','Mendorong dan mendukung perubahan positif dari dalam, bukan hanya menjadi objek perubahan','Membuat perubahan radikal tanpa koordinasi','Mengubah kebijakan sendiri tanpa prosedur','Hanya menyampaikan pesan dari atasan'],ans:1,discuss:'Agen perubahan = aktor aktif yang mendorong perubahan dari dalam. ASN agen perubahan memotivasi rekan, mengatasi resistensi, dan mendukung implementasi perubahan positif.'},
    {q:'Ketika diminta memimpin perubahan di unit kerja yang baru, langkah pertama yang tepat adalah ...',opts:['Langsung mengimplementasikan perubahan besar','Mengabaikan kondisi eksisting','Memahami kondisi saat ini, mendengarkan kekhawatiran pegawai, dan membangun kepercayaan sebelum mendorong perubahan','Membuat semua keputusan sendiri','Memperkenalkan sebanyak mungkin perubahan sekaligus'],ans:2,discuss:'Memimpin perubahan di lingkungan baru: diagnosis dulu (pahami kondisi eksisting), bangun kepercayaan (dengarkan dan hargai), baru kemudian dorong perubahan. Tanpa kepercayaan, perubahan akan ditolak.'},
    {q:'Era VUCA menuntut ASN yang adaptif, salah satunya kemampuan "toleran terhadap ambiguitas" berarti ...',opts:['Tidak pernah mengambil keputusan','Selalu membutuhkan kepastian sebelum bertindak','Dapat bekerja dan mengambil keputusan dalam kondisi yang tidak pasti dan belum jelas sepenuhnya','Mengabaikan semua data dan bertindak secara intuitif','Hanya bertindak jika ada instruksi tertulis lengkap'],ans:2,discuss:'Toleran terhadap ambiguitas = dapat bekerja efektif dalam kondisi yang belum 100% jelas, membuat keputusan terbaik dengan data yang tersedia, sambil terus mencari kejelasan.'},
    {q:'Model Kotter 8 langkah dimulai dari ...',opts:['Membangun koalisi yang kuat','Merumuskan visi yang jelas','Menciptakan rasa urgensi yang kuat untuk berubah','Meraih kemenangan kecil','Mengkomunikasikan visi secara masif'],ans:2,discuss:'Kotter: langkah pertama adalah menciptakan rasa urgensi — tanpa urgensi, orang tidak akan bergerak dari zona nyaman. Urgensi adalah "bahan bakar" perubahan.'},
    {q:'Ketika menghadapi perubahan struktur besar yang mengubah tugas Anda secara signifikan, respons adaptif terbaik adalah ...',opts:['Menolak tugas baru karena bukan job desc lama','Pasif menunggu arahan lebih detail','Aktif memahami peran baru, mengidentifikasi kesenjangan kompetensi, dan mengomunikasikan kesiapan serta kebutuhan dukungan','Hanya mengerjakan tugas lama yang masih ada','Mengajukan keberatan formal atas perubahan struktur'],ans:2,discuss:'Reorganisasi adalah keniscayaan dalam birokrasi modern. Merespons dengan proaktivitas — bukan resistensi — mengubah perubahan dari ancaman menjadi peluang pengembangan diri.'},
    {q:'Langkah "Refreeze" dalam model Lewin bertujuan untuk ...',opts:['Menghentikan perubahan yang sudah dimulai','Menciptakan rasa urgensi baru','Menstabilkan perubahan sebagai norma baru melalui reward dan institusionalisasi','Membekukan anggaran perubahan','Mengevaluasi seluruh proses perubahan'],ans:2,discuss:'Refreeze = menstabilkan perubahan agar menjadi norma baru yang berkelanjutan — melalui penguatan perilaku baru (reward), pembaruan kebijakan, dan institusionalisasi dalam SOP.'},
    {q:'Pendekatan terbaik dalam mengatasi kekhawatiran pegawai terhadap perubahan adalah ...',opts:['Memaksa implementasi tanpa penjelasan','Mengabaikan kekhawatiran sebagai hambatan','Mendengarkan dengan empati, menjelaskan alasan perubahan, dan melibatkan mereka dalam proses','Menyalahkan pegawai yang tidak mau berubah','Langsung mengganti yang menolak perubahan'],ans:2,discuss:'Mengatasi resistensi: empati (dengarkan kekhawatiran), edukasi (jelaskan "mengapa"), dan partisipasi (libatkan dalam proses) adalah kombinasi paling efektif untuk membangun komitmen perubahan.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-kepemimpinan', icon:'🦁', label:'Kepemimpinan & Pengambilan Keputusan',
  content:`
<h2>🦁 Kepemimpinan & Pengambilan Keputusan</h2>
<p class="mc-sub">Gaya kepemimpinan, keputusan dalam ketidakpastian, dan memimpin tim</p>

<h3>1. Gaya-Gaya Kepemimpinan</h3>
<table class="tbl"><thead><tr><th>Gaya</th><th>Deskripsi</th><th>Kapan Efektif</th></tr></thead><tbody>
<tr><td><strong>Transformasional</strong></td><td>Menginspirasi visi bersama, memberdayakan pengikut untuk melampaui kepentingan pribadi</td><td>Organisasi yang butuh perubahan besar</td></tr>
<tr><td><strong>Transaksional</strong></td><td>Reward-punishment, target-kompensasi jelas</td><td>Tugas rutin dengan hasil terukur</td></tr>
<tr><td><strong>Servant Leadership</strong></td><td>Pemimpin melayani dan memberdayakan timnya</td><td>Tim yang butuh pengembangan dan otonomi</td></tr>
<tr><td><strong>Situasional</strong></td><td>Menyesuaikan gaya dengan kematangan anggota dan situasi</td><td>Tim dengan tingkat kompetensi beragam</td></tr>
<tr><td><strong>Demokratis/Partisipatif</strong></td><td>Melibatkan tim dalam pengambilan keputusan</td><td>Keputusan kompleks yang butuh buy-in</td></tr>
</tbody></table>

<h3>2. Kepemimpinan Transformasional</h3>
<div class="info">
<strong>4 Komponen (4I) Kepemimpinan Transformasional:</strong><br>
① <strong>Idealized Influence</strong> — menjadi teladan yang dikagumi<br>
② <strong>Inspirational Motivation</strong> — menginspirasi dan memotivasi<br>
③ <strong>Intellectual Stimulation</strong> — mendorong kreativitas dan inovasi<br>
④ <strong>Individualized Consideration</strong> — memperhatikan kebutuhan individual
</div>

<h3>3. Pengambilan Keputusan dalam Ketidakpastian</h3>
<p>Pemimpin harus mampu memutuskan bahkan tanpa data yang sempurna:</p>
<div class="hl">
<strong>Proses Keputusan dalam VUCA:</strong><br>
① Kumpulkan data kritis terbaik yang tersedia<br>
② Analisis cepat dengan mempertimbangkan risiko<br>
③ Konsultasi cepat dengan yang berpengalaman<br>
④ Putuskan dengan pertimbangan terbaik — JANGAN tunda tanpa alasan<br>
⑤ Monitor dan koreksi jika ada informasi baru
</div>

<h3>4. Pemimpin dan Tim</h3>
<ul>
<li><strong>Membangun psikologis aman</strong>: anggota berani berbicara, mengambil risiko, dan mengakui kesalahan</li>
<li><strong>Mendistribusikan pengakuan</strong>: akui kontribusi spesifik setiap anggota</li>
<li><strong>Memimpin dengan memberi contoh</strong>: integritas dan etos kerja yang terlihat</li>
<li><strong>Memberikan umpan balik berkualitas</strong>: spesifik, tepat waktu, berbasis fakta</li>
<li><strong>Mendelegasikan dengan kepercayaan</strong>: beri otonomi yang proporsional</li>
</ul>

<h3>5. Menyampaikan Kabar Buruk</h3>
<div class="info">
<strong>Prinsip menyampaikan kabar buruk kepada tim:</strong><br>
① Sampaikan secara langsung, jujur, dan transparan<br>
② Jelaskan konteks dan alasan di balik kabar buruk<br>
③ Tunjukkan empati dan hormati reaksi emosional tim<br>
④ Ajak tim bersama-sama merumuskan solusi adaptasi<br>
⑤ Fokus pada apa yang masih bisa dilakukan
</div>

<h3>6. Kepemimpinan Intergenerasional</h3>
<p>Memimpin tim yang terdiri dari berbagai generasi (Baby Boomer, Gen X, Milenial, Gen Z) memerlukan:</p>
<ul>
<li>Memahami motivasi dan preferensi kerja unik setiap generasi</li>
<li>Adaptasi gaya komunikasi (formal vs informal, face-to-face vs digital)</li>
<li>Mempertahankan standar dan nilai inti organisasi</li>
<li>Memaksimalkan kontribusi unik setiap generasi (pengalaman vs energi baru)</li>
</ul>`,
  quiz:[
    {q:'Kepemimpinan transformasional berbeda dari transaksional karena ...',opts:['Transformasional lebih otoriter','Transaksional lebih mahal','Transformasional menginspirasi visi bersama dan memberdayakan; transaksional berbasis reward-punishment','Transaksional lebih efektif untuk perubahan besar','Transformasional tidak menggunakan target kinerja'],ans:2,discuss:'Transformasional = menginspirasi, memberdayakan, mendorong melampaui kepentingan pribadi untuk visi bersama. Transaksional = berbasis pertukaran reward-punishment untuk target terukur.'},
    {q:'"Individualized Consideration" sebagai salah satu komponen kepemimpinan transformasional berarti ...',opts:['Hanya fokus pada individu terbaik','Memberikan bonus individual','Pemimpin memperhatikan dan merespons kebutuhan serta perkembangan setiap anggota tim secara personal','Menilai kinerja individu secara terpisah','Tidak memperhatikan dinamika tim'],ans:2,discuss:'Individualized consideration = pemimpin memperhatikan kebutuhan perkembangan unik setiap anggota, memberikan coaching dan mentoring yang disesuaikan, bukan perlakuan seragam untuk semua.'},
    {q:'Ketika harus mengambil keputusan penting namun data tidak lengkap, langkah terbaik pemimpin adalah ...',opts:['Menunda keputusan sampai data sempurna','Memutuskan secara acak','Kumpulkan data kritis terbaik yang tersedia, analisis risiko, konsultasi cepat, lalu putuskan dengan pertimbangan terbaik','Mendelegasikan keputusan ke bawahan saja','Memilih opsi yang paling aman meski tidak optimal'],ans:2,discuss:'Pemimpin dalam VUCA: keputusan berbasis data terbaik yang tersedia lebih baik dari penundaan atau ketergantungan pada informasi sempurna yang tak kunjung datang.'},
    {q:'Pemimpin yang mendistribusikan pengakuan kepada anggota tim secara spesifik bertujuan untuk ...',opts:['Meningkatkan biaya gaji','Mengurangi tanggung jawab pemimpin','Membangun motivasi intrinsik, loyalitas, dan kultur apresiasi yang mendorong kinerja berkelanjutan','Memperlihatkan kerendahan hati pemimpin','Hanya memenuhi formalitas evaluasi kinerja'],ans:2,discuss:'Pengakuan yang spesifik dan tulus membangun motivasi intrinsik — anggota yang merasa diakui kontribusinya lebih loyal, lebih termotivasi, dan lebih proaktif berkontribusi.'},
    {q:'Prinsip "servant leadership" (kepemimpinan pelayan) berarti ...',opts:['Pemimpin harus selalu tunduk pada bawahan','Pemimpin menghindari pengambilan keputusan sulit','Pemimpin menempatkan kebutuhan tim di atas kepentingan diri sendiri dan aktif memberdayakan anggota untuk berkembang','Pemimpin hanya mengurus tugas administratif','Pemimpin tidak boleh memberikan arahan'],ans:2,discuss:'Servant leadership = pemimpin yang melayani dan memberdayakan timnya agar berkembang — prioritas pertama adalah kebutuhan anggota dan organisasi, bukan kepentingan atau kekuasaan pribadi.'},
    {q:'Ketika menerima laporan bahwa unit Anda dituding melakukan pelanggaran, respons pertama pemimpin yang tepat adalah ...',opts:['Langsung menyangkal semua tuduhan','Memarahi staf yang dianggap bersalah','Melakukan investigasi internal yang objektif, mengumpulkan fakta sebelum bereaksi, memastikan proses yang adil','Menutup-nutupi agar tidak menyebar','Langsung memecat yang dituduh tanpa proses'],ans:2,discuss:'Pemimpin yang baik tidak bereaksi emosional pada tuduhan. Investigasi berbasis fakta dengan due process adalah fondasi kepemimpinan yang adil dan berintegritas.'},
    {q:'Ketika tim mencapai target besar, cara pemimpin merayakan yang paling membangun kultur positif adalah ...',opts:['Mengambil seluruh kredit untuk diri sendiri','Merayakan tanpa mengakui kontribusi spesifik','Merayakan bersama, mengakui kontribusi unik setiap anggota, dan mendokumentasikan pembelajaran untuk proyek selanjutnya','Hanya mengakui kontribusi anggota favorit','Tidak merayakan agar tidak menjadi kebiasaan'],ans:2,discuss:'Perayaan yang bermakna: kolektif + pengakuan kontribusi spesifik setiap anggota + dokumentasi pembelajaran = membangun motivasi tim, kultur apresiasi, dan kapasitas untuk proyek berikutnya.'},
    {q:'Pemimpin yang menerapkan gaya "situasional" menyesuaikan gaya kepemimpinannya berdasarkan ...',opts:['Mood pemimpin hari itu','Jumlah anggaran yang tersedia','Tingkat kematangan/kompetensi anggota dan konteks situasi yang dihadapi','Saran dari pemimpin senior','Kebijakan dari pusat'],ans:2,discuss:'Kepemimpinan situasional (Hersey-Blanchard): gaya disesuaikan dengan tingkat kematangan anggota (kompetensi + komitmen) — dari directing (anggota baru) sampai delegating (anggota berpengalaman).'},
    {q:'Ketika memimpin tim multigeneras (Milenial, Gen Z, dan senior), pendekatan yang paling efektif adalah ...',opts:['Memaksa generasi muda menyesuaikan cara kerja lama','Mengabaikan perbedaan generasi','Memahami motivasi unik setiap generasi, mengadaptasi gaya, dan mempertahankan standar serta nilai inti organisasi','Memperlakukan semua generasi identik tanpa penyesuaian','Memisahkan tim berdasarkan generasi'],ans:2,discuss:'Kepemimpinan intergenerasional efektif: pahami motivasi unik tiap generasi, adaptasi gaya komunikasi, pertahankan nilai inti, maksimalkan kontribusi unik setiap generasi.'},
    {q:'Menyampaikan kabar buruk (seperti pemotongan anggaran) kepada tim dengan cara yang paling efektif adalah ...',opts:['Menyembunyikan informasi selama mungkin','Menyalahkan pimpinan atas keputusan tersebut','Jujur dan transparan, jelaskan konteks dan alasan, ajak tim bersama-sama merumuskan solusi adaptasi','Menyampaikan lewat email tanpa diskusi','Memilih "utusan" untuk menyampaikan kabar buruk'],ans:2,discuss:'Komunikasi kabar buruk yang efektif: jujur + berempati + berbasis solusi. Pemimpin yang menyampaikan langsung dengan konteks yang jelas dan mengajak tim mencari solusi membangun kepercayaan.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-resiliensi', icon:'💪', label:'Resiliensi & Manajemen Diri',
  content:`
<h2>💪 Resiliensi & Manajemen Diri</h2>
<p class="mc-sub">Ketahanan mental, manajemen stres, dan pengembangan diri berkelanjutan</p>

<h3>1. Resiliensi (Ketahanan Mental)</h3>
<p>Resiliensi adalah kemampuan untuk <strong>bangkit kembali</strong> setelah menghadapi tekanan, kegagalan, atau perubahan besar — bukan absennya kesulitan, melainkan cara menghadapinya.</p>

<h3>2. Komponen Resiliensi</h3>
<div class="info">
① <strong>Optimisme realistis</strong>: percaya bahwa situasi bisa membaik tanpa mengabaikan realitas<br>
② <strong>Kemampuan mengatur emosi</strong>: mengenali dan mengelola emosi secara sehat<br>
③ <strong>Jaringan dukungan</strong>: memiliki rekan/mentor yang dapat diandalkan<br>
④ <strong>Pemaknaan</strong>: menemukan makna di balik kesulitan yang dihadapi<br>
⑤ <strong>Fleksibilitas kognitif</strong>: kemampuan mengubah perspektif dan cara pandang<br>
⑥ <strong>Self-efficacy</strong>: keyakinan pada kemampuan sendiri untuk mengatasi masalah
</div>

<h3>3. Manajemen Stres dan Burnout</h3>
<p><strong>Burnout</strong> adalah kondisi kelelahan fisik, emosional, dan mental akibat paparan tekanan kerja yang berkelanjutan. Tanda-tanda: kelelahan kronis, cynisme, penurunan kinerja.</p>
<div class="hl">
<strong>Strategi mencegah burnout:</strong><br>
• Kelola beban kerja dengan prioritisasi sistematis<br>
• Jaga keseimbangan kerja-kehidupan (work-life balance)<br>
• Ambil jeda/istirahat yang cukup secara rutin<br>
• Komunikasikan beban berlebihan kepada atasan secara proaktif<br>
• Bangun support system (rekan, mentor, keluarga)
</div>

<h3>4. Manajemen Prioritas</h3>
<div class="info">
<strong>Eisenhower Matrix (Matriks Prioritas):</strong><br>
• <strong>Q1 — Penting+Mendesak:</strong> Lakukan segera (krisis, deadline hari ini)<br>
• <strong>Q2 — Penting+Tidak Mendesak:</strong> Jadwalkan (pengembangan diri, perencanaan jangka panjang)<br>
• <strong>Q3 — Tidak Penting+Mendesak:</strong> Delegasikan (rapat yang bisa diwakilkan)<br>
• <strong>Q4 — Tidak Penting+Tidak Mendesak:</strong> Eliminasi (aktivitas buang waktu)
</div>

<h3>5. Pengembangan Diri Berkelanjutan</h3>
<ul>
<li><strong>Self-assessment</strong>: secara jujur kenali kekuatan dan kelemahan diri</li>
<li><strong>Rencana pengembangan</strong>: identifikasi gap kompetensi dan sumber belajar</li>
<li><strong>Mencari mentor</strong>: belajar dari yang lebih berpengalaman</li>
<li><strong>Stretch assignment</strong>: ambil tugas yang sedikit melebihi kemampuan saat ini</li>
<li><strong>Refleksi berkala</strong>: evaluasi kemajuan dan sesuaikan rencana</li>
</ul>

<h3>6. Kecerdasan Emosional (EQ)</h3>
<table class="tbl"><thead><tr><th>Komponen EQ</th><th>Deskripsi</th></tr></thead><tbody>
<tr><td><strong>Kesadaran diri</strong></td><td>Mengenali emosi sendiri dan dampaknya</td></tr>
<tr><td><strong>Pengelolaan diri</strong></td><td>Mengendalikan impuls dan emosi negatif</td></tr>
<tr><td><strong>Kesadaran sosial</strong></td><td>Empati — memahami perasaan orang lain</td></tr>
<tr><td><strong>Manajemen relasi</strong></td><td>Membangun dan memelihara hubungan yang sehat</td></tr>
</tbody></table>`,
  quiz:[
    {q:'Resiliensi dalam konteks pekerjaan berarti ...',opts:['Tidak pernah merasa tertekan','Menghindari semua situasi sulit','Kemampuan bangkit kembali setelah menghadapi tekanan, kegagalan, atau perubahan besar','Selalu dalam kondisi prima tanpa kesulitan','Hanya berlaku untuk pekerjaan fisik berat'],ans:2,discuss:'Resiliensi = kemampuan bangkit (bounce back) dari tekanan, kegagalan, atau perubahan — bukan absennya kesulitan, melainkan cara menghadapinya dengan sehat.'},
    {q:'Ketika mengalami kegagalan profesional yang berat dan merasa down, cara sehat menghadapinya adalah ...',opts:['Memendam perasaan dan berpura-pura baik-baik saja','Melampiaskan frustrasi kepada rekan kerja','Beri diri waktu memproses, analisis pembelajaran, cari dukungan mentor, dan bangkit dengan rencana yang lebih matang','Menghindar dari pekerjaan untuk waktu lama','Menyalahkan sistem atau orang lain sepenuhnya'],ans:2,discuss:'Proses resiliensi yang sehat: akui kondisi → proses emosi → analisis pembelajaran → bangkit dengan rencana lebih matang. Ini adalah siklus pertumbuhan profesional yang berkelanjutan.'},
    {q:'Dalam Eisenhower Matrix, tugas yang termasuk kategori "Penting + Tidak Mendesak" sebaiknya ...',opts:['Dilakukan segera tanpa tunda','Didelegasikan kepada orang lain','Dijadwalkan dan dikerjakan secara terencana (pengembangan diri, perencanaan jangka panjang)','Dieliminasi karena tidak mendesak','Diabaikan karena tidak ada deadline'],ans:2,discuss:'Q2 (Penting+Tidak Mendesak) = zona pengembangan dan perencanaan strategis. Harus dijadwalkan, bukan diabaikan — ini adalah zona investasi yang menghasilkan hasil jangka panjang.'},
    {q:'Burnout berbeda dari stres biasa karena burnout ...',opts:['Hanya berlangsung satu hari','Disebabkan oleh satu kejadian besar','Adalah kondisi kelelahan kronis (fisik, emosional, mental) akibat paparan tekanan kerja berkelanjutan','Hanya dialami oleh pemimpin','Dapat diatasi dengan tidur satu malam'],ans:2,discuss:'Burnout = kelelahan kronis multidimensi (fisik, emosional, mental) akibat tekanan kerja yang berlangsung lama tanpa pemulihan yang memadai. Berbeda dari stres akut yang bersifat sementara.'},
    {q:'Mengomunikasikan beban kerja yang berlebih kepada atasan secara proaktif adalah bentuk ...',opts:['Keluhan yang tidak profesional','Kelemahan yang harus disembunyikan','Manajemen ekspektasi yang bertanggung jawab dan tanda kecerdasan emosional yang sehat','Ketidakmampuan mengatur prioritas','Mencari-cari alasan untuk tidak bekerja keras'],ans:2,discuss:'Proaktif mengomunikasikan kapasitas kepada atasan adalah manajemen ekspektasi yang bertanggung jawab — lebih profesional dari menumpuk beban sampai kualitas turun atau burnout.'},
    {q:'Komponen kecerdasan emosional (EQ) yang berarti kemampuan memahami dan merasakan apa yang dirasakan orang lain adalah ...',opts:['Kesadaran diri','Pengelolaan diri','Empati/Kesadaran sosial','Manajemen relasi','Self-efficacy'],ans:2,discuss:'Empati (kesadaran sosial) = kemampuan mengenali, memahami, dan merespons perasaan orang lain. Ini fondasi hubungan profesional yang sehat dan kepemimpinan yang efektif.'},
    {q:'Stretch assignment dalam pengembangan diri berarti ...',opts:['Latihan peregangan fisik di kantor','Mengambil tugas yang jauh di atas kemampuan saat ini','Mengambil tugas yang sedikit melebihi zona nyaman untuk mendorong pertumbuhan','Hanya mengerjakan tugas yang sudah dikuasai','Memilih pekerjaan yang paling mudah'],ans:2,discuss:'Stretch assignment = tugas yang sedikit melampaui kemampuan saat ini — cukup menantang untuk mendorong pertumbuhan, tapi tidak terlalu jauh untuk menyebabkan kegagalan total.'},
    {q:'Self-efficacy dalam konteks resiliensi berarti ...',opts:['Percaya bahwa dunia selalu adil','Keyakinan pada kemampuan diri untuk mengatasi masalah dan mencapai tujuan','Rasa aman yang berlebihan','Menghindari semua risiko','Menganggap diri lebih baik dari orang lain'],ans:1,discuss:'Self-efficacy (Bandura) = keyakinan pada kemampuan diri untuk melaksanakan tindakan yang dibutuhkan untuk mencapai hasil tertentu. Tingginya self-efficacy meningkatkan resiliensi dan motivasi.'},
    {q:'Ketika deadline beberapa proyek bersamaan membuat sangat tertekan, strategi pengelolaan terbaik adalah ...',opts:['Mengeluh kepada atasan tentang beban berlebih','Mengerjakan semua sekaligus tanpa prioritas','Membuat matriks prioritas, pecah tugas menjadi unit terkelola, komunikasikan potensi kendala kepada atasan, dan cari bantuan bila diperlukan','Mengabaikan tugas yang dianggap kurang penting','Lembur tanpa istirahat sampai semua selesai'],ans:2,discuss:'Manajemen beban kerja efektif: prioritisasi sistematis + pemecahan tugas menjadi unit terkelola + komunikasi proaktif + self-care untuk produktivitas berkelanjutan.'},
    {q:'Fleksibilitas kognitif sebagai komponen resiliensi berarti ...',opts:['Tidak memiliki prinsip tetap','Selalu mengubah rencana tanpa alasan','Kemampuan melihat situasi dari berbagai perspektif dan menyesuaikan cara pandang saat kondisi berubah','Mengikuti semua pendapat orang lain','Tidak pernah konsisten dalam berpikir'],ans:2,discuss:'Fleksibilitas kognitif = kemampuan mengubah perspektif, mereframing situasi sulit, dan menemukan peluang di balik tantangan — salah satu kunci utama resiliensi yang tinggi.'}
  ]
});

MATERI_DATA.tkp.push({
  id:'tkp-etika', icon:'⚖️', label:'Etika Profesi & Kode Etik ASN',
  content:`
<h2>Etika Profesi & Kode Etik ASN</h2>
<p>Etika profesi adalah seperangkat norma moral yang mengatur perilaku seseorang dalam menjalankan profesinya. Bagi ASN, etika profesi diatur dalam berbagai peraturan perundang-undangan dan kode etik instansi.</p>

<h3>1. Dasar Hukum Etika ASN</h3>
<ul>
  <li>UU No. 5 Tahun 2014 tentang ASN — Pasal 5 mengatur kewajiban ASN</li>
  <li>PP No. 42 Tahun 2004 tentang Pembinaan Jiwa Korps dan Kode Etik PNS</li>
  <li>PP No. 94 Tahun 2021 tentang Disiplin PNS</li>
  <li>PermenPANRB tentang Nilai Dasar BerAKHLAK</li>
</ul>

<h3>2. Kode Etik PNS (PP 42/2004)</h3>
<table class="tbl"><thead><tr><th>Aspek</th><th>Norma Etika</th></tr></thead><tbody>
<tr><td>Terhadap Negara</td><td>Setia, taat, menjaga rahasia negara, tidak terlibat politik praktis</td></tr>
<tr><td>Terhadap Sesama</td><td>Menghormati, tidak diskriminatif, menjaga komunikasi positif</td></tr>
<tr><td>Terhadap Masyarakat</td><td>Responsif, transparan, memberikan pelayanan sebaik-baiknya</td></tr>
<tr><td>Terhadap Diri Sendiri</td><td>Jujur, tidak menyalahgunakan wewenang, menjaga integritas</td></tr>
</tbody></table>

<h3>3. Konflik Kepentingan</h3>
<p>Konflik kepentingan terjadi ketika kepentingan pribadi/kelompok bertentangan dengan kepentingan publik dalam pelaksanaan tugas jabatan.</p>
<ul>
  <li><strong>Bentuk konflik kepentingan:</strong> gratifikasi, suap, rangkap jabatan yang melanggar aturan, pengambilan keputusan yang menguntungkan pihak yang memiliki hubungan dengan ASN</li>
  <li><strong>Penanganan:</strong> disclose (lapor kepada atasan), recuse (mengundurkan diri dari pengambilan keputusan), atau refuse (menolak)</li>
</ul>

<h3>4. Whistle-blowing & Pelaporan Pelanggaran</h3>
<p>ASN yang mengetahui pelanggaran wajib melaporkan melalui saluran resmi (atasan, Inspektorat, KPK, Ombudsman). Pelapor dilindungi sesuai UU No. 13 Tahun 2006 tentang Perlindungan Saksi dan Korban.</p>

<h3>5. Sanksi Pelanggaran Etika</h3>
<ul>
  <li><strong>Ringan:</strong> teguran lisan/tertulis, pernyataan tidak puas secara tertulis</li>
  <li><strong>Sedang:</strong> penundaan kenaikan gaji/pangkat, penurunan pangkat sementara</li>
  <li><strong>Berat:</strong> penurunan pangkat permanen, pembebasan dari jabatan, pemberhentian dengan/tanpa hormat</li>
</ul>`,
  quiz:[
    {q:'Dasar hukum utama yang mengatur Kode Etik Pegawai Negeri Sipil adalah ...',opts:['UU No. 5 Tahun 2014','PP No. 42 Tahun 2004','PP No. 94 Tahun 2021','PermenPANRB BerAKHLAK','UU No. 13 Tahun 2006'],ans:1,discuss:'PP No. 42 Tahun 2004 tentang Pembinaan Jiwa Korps dan Kode Etik PNS adalah regulasi khusus yang mengatur kode etik PNS. UU No. 5/2014 mengatur ASN secara umum.'},
    {q:'Konflik kepentingan dalam jabatan ASN terjadi ketika ...',opts:['ASN bekerja sangat keras melebihi jam kerja','Kepentingan pribadi/kelompok bertentangan dengan kepentingan publik dalam pelaksanaan tugas','ASN tidak sepakat dengan kebijakan atasan','ASN memiliki prestasi yang menonjol','ASN mengikuti pelatihan di luar kantor'],ans:1,discuss:'Konflik kepentingan = situasi ketika kepentingan pribadi/kelompok ASN berpotensi mempengaruhi objektivitas dan integritas dalam pelaksanaan tugas jabatannya.'},
    {q:'Ketika seorang ASN mengetahui ada rekan kerja melakukan korupsi, tindakan etis yang benar adalah ...',opts:['Pura-pura tidak tahu agar tidak terlibat masalah','Langsung menyebarkan informasi ke media sosial','Melaporkan melalui saluran resmi yang tersedia (atasan, inspektorat, KPK)','Mengumpulkan bukti sendiri dan menyelesaikan secara internal','Mendiamkan karena bukan urusan sendiri'],ans:2,discuss:'ASN wajib melaporkan pelanggaran melalui saluran resmi. Ini adalah kewajiban moral dan hukum sesuai UU ASN dan UU Perlindungan Saksi. Pelapor (whistle-blower) dilindungi hukum.'},
    {q:'Gratifikasi dalam konteks etika ASN adalah ...',opts:['Bonus kinerja resmi dari pemerintah','Pemberian dalam arti luas kepada ASN terkait jabatan yang diterima dari pihak lain','Tunjangan ASN yang diatur peraturan','Fasilitas kantor yang dinikmati ASN','Dana operasional yang sah'],ans:1,discuss:'Gratifikasi = pemberian dalam arti luas (uang, barang, diskon, fasilitas, dll) kepada ASN yang berhubungan dengan jabatannya. Wajib dilaporkan ke KPK dalam 30 hari kerja.'},
    {q:'Dalam menghadapi konflik kepentingan, ASN dapat melakukan recuse yang berarti ...',opts:['Melaporkan konflik kepentingan kepada atasan','Menerima pemberian karena dianggap wajar','Mengundurkan diri dari proses pengambilan keputusan yang terkait konflik','Menolak semua tugas yang berhubungan dengan konflik','Meminta transfer ke unit lain'],ans:2,discuss:'Recuse (recusal) = mengundurkan diri dari keterlibatan dalam proses pengambilan keputusan di mana ASN memiliki konflik kepentingan — untuk menjaga objektivitas dan integritas keputusan.'},
    {q:'Sanksi berat bagi PNS yang melanggar disiplin antara lain ...',opts:['Teguran lisan','Penundaan kenaikan gaji berkala','Pemberhentian dengan hormat atau tidak dengan hormat','Pernyataan tidak puas secara tertulis','Penundaan kenaikan pangkat satu tahun'],ans:2,discuss:'Sesuai PP 94/2021, sanksi berat meliputi: penurunan pangkat permanen, pembebasan dari jabatan, dan pemberhentian dengan/tanpa hormat. Teguran dan penundaan kenaikan gaji termasuk sanksi ringan-sedang.'},
    {q:'ASN tidak diperbolehkan terlibat dalam politik praktis karena ...',opts:['Tidak memiliki waktu untuk berpolitik','Harus netral untuk melayani seluruh masyarakat tanpa memandang afiliasi politik','Tidak memiliki pengetahuan politik yang cukup','Dilarang memilih dalam Pemilu','Tidak memiliki hak berpendapat'],ans:1,discuss:'Netralitas ASN = ASN tidak boleh berpihak kepada partai/golongan politik tertentu agar dapat melayani seluruh masyarakat secara adil dan profesional, terlepas dari kepentingan politik.'},
    {q:'Prinsip "disclose" dalam penanganan konflik kepentingan ASN berarti ...',opts:['Menyembunyikan konflik agar tidak ketahuan','Mengungkapkan/melaporkan adanya konflik kepentingan kepada atasan atau pejabat berwenang','Mendiskusikan konflik dengan rekan kerja','Merahasiakan informasi konflik','Mengabaikan konflik yang dianggap kecil'],ans:1,discuss:'Disclose = keterbukaan/pengungkapan — ASN proaktif melaporkan potensi konflik kepentingannya kepada atasan sebelum terlibat dalam pengambilan keputusan terkait.'},
    {q:'Kode etik profesi bagi ASN bertujuan untuk ...',opts:['Membatasi kreativitas ASN dalam bekerja','Menjadi panduan perilaku profesional yang menjaga integritas, martabat, dan kepercayaan publik','Mempersulit ASN dalam mengambil keputusan','Memberikan hak istimewa kepada ASN tertentu','Hanya formalitas administrasi kepegawaian'],ans:1,discuss:'Kode etik adalah panduan norma perilaku profesional yang melindungi: integritas individu ASN, martabat profesi ASN, dan kepercayaan masyarakat kepada aparatur negara.'},
    {q:'Pelapor pelanggaran (whistle-blower) dalam instansi pemerintah dilindungi berdasarkan ...',opts:['UU No. 5 Tahun 2014 tentang ASN','UU No. 31 Tahun 1999 tentang Pemberantasan Korupsi','UU No. 13 Tahun 2006 tentang Perlindungan Saksi dan Korban','PP No. 42 Tahun 2004 tentang Kode Etik PNS','UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik'],ans:2,discuss:'UU No. 13 Tahun 2006 (diperbarui UU No. 31 Tahun 2014) memberikan perlindungan hukum bagi saksi dan pelapor — termasuk whistle-blower — dari ancaman, tekanan, atau tindakan balasan.'}
  ]
});
