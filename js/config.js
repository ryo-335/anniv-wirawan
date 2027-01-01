// ====== PENGATURAN: cukup ubah file ini ======
const TARGET = "2027-01-09T00:00:00+07:00";   // hari anniversary (WIB)
const JUDUL  = "Menuju Anniversary Wirawan ke-4";
const UCAPAN_HARI_H = "HAPPY 4th ANNIVERSARY WIRAWAN!";
const UCAPAN_SESUDAH = "4 TAHUN & TERUS BERLANJUT";

// Isi folder rahasia. Foto atau video (.mp4), contoh: {src:"rahasia/video.mp4", nama:"Video spesial"}
const RAHASIA = [];

// Ucapan yang muncul satu per satu di chat pada hari H
const UCAPAN_CHAT = [
  {dari:"pani",  teks:"Happy 4th anniversary, Wirawan! 🎉"},
  {dari:"nayla", teks:"4 tahun bareng, semoga makin kompak ya!"},
  {dari:"muti",  teks:"Makasih untuk semua kenangannya 🥳"},
  {dari:"pai",   teks:"Sampai ketemu di tahun ke-5!"},
];

// Foto kue (latar transparan paling bagus). Selama file belum ada, tampil kue pixel.
const KUE_NYALA = "kue/nyala.webp";   // kue dengan lilin menyala
const KUE_PADAM = "kue/padam.webp";   // kue setelah ditiup (boleh tidak ada)
// Foto balon, berurutan sesuai balon. .webp = foto di dalam balon, .png = gambar balon utuh
const FOTO_BALON = ["balon/1.webp","balon/2.webp","balon/3.webp","balon/4.webp","balon/5.webp","balon/6.webp"];
// Isi balon kenangan
const KENANGAN = [
  "2023: awal mula semuanya dimulai.",
  "2024: makin kompak, makin banyak cerita.",
  "2025: tahun penuh tantangan, tapi terlewati.",
  "2026: foto-foto terbaik kita!",
  "Terima kasih sudah jadi bagian dari Wirawan.",
  "4 tahun & terus berlanjut!",
];

// Ganti dengan foto sendiri, contoh: {src:"foto/liburan1.webp", nama:"Liburan 1"}
function contoh(n, warna){
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${warna}"/><text x="400" y="320" font-size="60" text-anchor="middle" fill="white">Foto ${n}</text></svg>`;
  return {src:"data:image/svg+xml," + encodeURIComponent(svg), nama:"Foto " + n};
}
// Jumlah foto per tahun. File: foto/2023/1.webp, 2.webp, dst.
// Isi 0 = tampilkan foto contoh.
const JUMLAH = {"2023":20, "2024":15, "2025":23, "2026":33};
const WARNA = ["#c0563b","#3b7dc0","#8a5ac0","#3ba07a","#c09a3b","#555f70"];
const FOLDER = Object.entries(JUMLAH).map(([tahun, n])=>({
  nama: tahun,
  foto: n ? Array.from({length:n}, (_, i)=>({src:`foto/${tahun}/${i+1}.jpg`, nama:`Foto ${i+1}`}))
          : WARNA.map((w,i)=>contoh(i+1,w))
}));

const TENTANG = "Halo! Saya ...\nTulis perkenalan, keahlian, dan kontak di sini.";
// Gambar ikon sendiri (PNG latar transparan paling bagus)
const IKON_FOLDER  = ["ikon/folder.png", "📁"];
const IKON_NOTEPAD = ["ikon/notepad.png", "📝"];
const NAMA_APP = "Wirawan Anniversary.exe";
const PESAN = `
  <h2>System Countdown!</h2>
  <p>Bersiap menyambut Anniversary Wirawan yang ke-4...</p>
  <h3>4 Tahun Penuh Kenangan</h3>
  <p>Perayaan spesial sebentar lagi tiba. Nantikan momen istimewanya!</p>
  <div class="status"><span class="pasir" aria-hidden="true">⏳</span>Countdown in progress...</div>`;
const IKON_APP = ["ikon/app.png", "🎉"];

// ----- Chat grup: transkrip asli dari chat.txt -----
const NAMA_CHAT = "Windows XP Messenger";
const GRUP = "Wirawan Corp";
const ANGGOTA = {
  pani:  {nama:"Pani",  warna:"#c0563b", foto:""},
  nayla: {nama:"Nayla", warna:"#3ba07a", foto:""},
  pai:   {nama:"Pai",   warna:"#1b72e8", foto:""},
  muti:  {nama:"Muti",  warna:"#8a5ac0", foto:""},
};

const PESAN_CHAT = [
  {
    "jenis": "system",
    "teks": "Pani membuat grup \"[ BLEKPING ]\".",
    "waktu": "20:37"
  },
  {
    "jenis": "system",
    "teks": "Pani menambahkan Pai.",
    "waktu": "20:37"
  },
  {
    "jenis": "system",
    "teks": "Pani mengubah ikon grup ini.",
    "waktu": "20:37"
  },
  {
    "dari": "pani",
    "teks": "Hay ol",
    "waktu": "20:37"
  },
  {
    "dari": "pani",
    "teks": "stiker-1",
    "waktu": "20:37"
  },
  {
    "dari": "nayla",
    "teks": "Welkom",
    "waktu": "20:37"
  },
  {
    "dari": "nayla",
    "teks": "😋😋😋😋",
    "waktu": "20:37"
  },
  {
    "dari": "nayla",
    "teks": "Kk pai seleb",
    "waktu": "20:37"
  },
  {
    "dari": "nayla",
    "teks": "😋😋😋",
    "waktu": "20:37"
  },
  {
    "jenis": "system",
    "teks": "Pai kini adalah admin.",
    "waktu": "20:37"
  },
  {
    "dari": "nayla",
    "teks": "Diospek dlu yh",
    "waktu": "20:37"
  },
  {
    "dari": "pani",
    "teks": "Welkom",
    "waktu": "20:37"
  },
  {
    "dari": "pani",
    "teks": "Yey blekping lengkap",
    "waktu": "20:38"
  },
  {
    "dari": "pani",
    "teks": "stiker-2",
    "waktu": "20:38"
  },
  {
    "dari": "pai",
    "teks": "njir kalian ampe buat baru",
    "waktu": "20:38"
  },
  {
    "dari": "pai",
    "teks": "bagus",
    "waktu": "20:38"
  },
  {
    "dari": "nayla",
    "teks": "Klo ak join hima nnti ga ada waktu buat kalian🥺🥺",
    "waktu": "20:38"
  },
  {
    "dari": "nayla",
    "teks": "Effort!!",
    "waktu": "20:38"
  },
  {
    "dari": "pani",
    "teks": "Iyah soalnya satu lagi bahasannya privasi cwe, kata nayla 😩😩😩",
    "waktu": "20:39"
  },
  {
    "dari": "pai",
    "teks": "ya baik",
    "waktu": "20:39"
  },
  {
    "dari": "pani",
    "teks": "Sekip",
    "waktu": "20:39"
  },
  {
    "dari": "nayla",
    "teks": "😅😅😅😅😅😅😅😅😅",
    "waktu": "20:39"
  },
  {
    "dari": "nayla",
    "teks": "TOTTTT",
    "waktu": "20:39"
  },
  {
    "dari": "pai",
    "teks": "memang, kan makanya aku gamo masuk",
    "waktu": "20:39"
  },
  {
    "dari": "pani",
    "teks": "Mmaf yah",
    "waktu": "20:39"
  },
  {
    "dari": "nayla",
    "teks": "BLOG IH",
    "waktu": "20:39"
  },
  {
    "dari": "pai",
    "teks": "aku tau min, tenang saja😎",
    "waktu": "20:40"
  },
  {
    "dari": "nayla",
    "teks": "Ak gk maksud mendiskriminasi kamu kk pai🥺🙏🏻",
    "waktu": "20:40"
  },
  {
    "dari": "pai",
    "teks": "aku tau kok",
    "waktu": "20:40"
  },
  {
    "dari": "pani",
    "teks": "Bukan pap si, pap mah bkan privasi 2 curut ntu",
    "waktu": "20:40"
  },
  {
    "dari": "pai",
    "teks": "soalnya temen ceweku juga da grup gtuan",
    "waktu": "20:40"
  },
  {
    "dari": "pani",
    "teks": "😩😩😩😩",
    "waktu": "20:40"
  },
  {
    "dari": "nayla",
    "teks": "😭😭😭😭😭😭",
    "waktu": "20:40"
  },
  {
    "dari": "nayla",
    "teks": "CAPEK",
    "waktu": "20:40"
  },
  {
    "dari": "nayla",
    "teks": "MUTI LAMA BANGET ALLAH GUSTU",
    "waktu": "20:40"
  },
  {
    "dari": "nayla",
    "teks": "Gusti",
    "waktu": "20:40"
  },
  {
    "dari": "nayla",
    "teks": "Keburu gue join hima",
    "waktu": "20:41"
  },
  {
    "dari": "pai",
    "teks": "dih lo yg bilang bisa naikin value dirimu egk",
    "waktu": "20:41"
  },
  {
    "dari": "pani",
    "teks": "TAU YA",
    "waktu": "20:41"
  },
  {
    "dari": "pani",
    "teks": "SEKIP ANYING",
    "waktu": "20:41"
  },
  {
    "dari": "pai",
    "teks": "bentar aku sep kalian yh",
    "waktu": "20:41"
  },
  {
    "dari": "pani",
    "teks": "Beh katanya pengen kerja blio",
    "waktu": "20:41"
  },
  {
    "dari": "nayla",
    "teks": "Hmmm aku gak minat, tp ditawarin",
    "waktu": "20:41"
  },
  {
    "dari": "nayla",
    "teks": ".",
    "waktu": "20:41"
  },
  {
    "dari": "nayla",
    "teks": "Hmmm",
    "waktu": "20:41"
  },
  {
    "dari": "nayla",
    "teks": "Rikues blh?",
    "waktu": "20:42"
  },
  {
    "dari": "nayla",
    "teks": "Kan mmg sdh kerja",
    "waktu": "20:42"
  },
  {
    "dari": "pai",
    "teks": "ydah aku kasi nama si",
    "waktu": "20:42"
  },
  {
    "dari": "pani",
    "teks": "Yh sekip",
    "waktu": "20:42"
  },
  {
    "dari": "pani",
    "teks": "😎😎",
    "waktu": "20:42"
  },
  {
    "dari": "pai",
    "teks": "wasaf muti sok misterius banget",
    "waktu": "20:43"
  },
  {
    "dari": "pani",
    "teks": "Ingyah si",
    "waktu": "20:43"
  },
  {
    "dari": "pani",
    "teks": "Padahal PP nya Jerome 😅😅",
    "waktu": "20:43"
  },
  {
    "dari": "nayla",
    "teks": "😅😅😅😅 @Muti",
    "waktu": "20:43"
  },
  {
    "dari": "nayla",
    "teks": "😅😅😅😅😅",
    "waktu": "20:43"
  },
  {
    "dari": "pani",
    "teks": "MUTI KEMANAKAH",
    "waktu": "20:43"
  },
  {
    "dari": "nayla",
    "teks": "Cumuk",
    "waktu": "20:43"
  },
  {
    "dari": "nayla",
    "teks": "Mau bikin muti kesel",
    "waktu": "20:43"
  },
  {
    "dari": "pani",
    "teks": "Lu yg nyuruh jing😅😅😅",
    "waktu": "20:43"
  },
  {
    "dari": "nayla",
    "teks": "😅😅😅😅",
    "waktu": "20:43"
  },
  {
    "dari": "nayla",
    "teks": "APA",
    "waktu": "20:43"
  },
  {
    "dari": "muti",
    "teks": "Ini apalagi",
    "waktu": "20:44"
  },
  {
    "jenis": "system",
    "teks": "Nayla mengubah nama grup dari \"[ BLEKPING ]\" menjadi \"Welkom muti😅😅\".",
    "waktu": "20:44"
  },
  {
    "dari": "pani",
    "teks": "Em sepil",
    "waktu": "20:44"
  },
  {
    "dari": "pani",
    "teks": "Wow",
    "waktu": "20:44"
  },
  {
    "dari": "pani",
    "teks": "APAKAH NAMAKU 😭😭😭",
    "waktu": "20:44"
  },
  {
    "dari": "nayla",
    "teks": "JELEK BANGET",
    "waktu": "20:44"
  },
  {
    "dari": "pai",
    "teks": "p tebak aku sapa",
    "waktu": "20:44"
  },
  {
    "dari": "nayla",
    "teks": "Dikira admin sopi",
    "waktu": "20:44"
  },
  {
    "dari": "pani",
    "teks": "Rikues rinem anime",
    "waktu": "20:44"
  },
  {
    "dari": "pai",
    "teks": "km bukan anime",
    "waktu": "20:44"
  },
  {
    "dari": "nayla",
    "teks": "Pani😭😭😭😭😅😅😅😅",
    "waktu": "20:44"
  },
  {
    "dari": "nayla",
    "teks": "Loh kok aku ga pasang pp tah",
    "waktu": "20:45"
  },
  {
    "dari": "pani",
    "teks": "Gapapa, biar ga Hindu KTP aja, tapi Hindu kontak wa😅😅💞💋💐💗",
    "waktu": "20:45"
  },
  {
    "dari": "pani",
    "teks": "Emang engga",
    "waktu": "20:45"
  },
  {
    "dari": "muti",
    "teks": "stiker-3",
    "waktu": "20:45"
  },
  {
    "dari": "nayla",
    "teks": "Kok ga bilang",
    "waktu": "20:45"
  },
  {
    "dari": "muti",
    "teks": "Disuruh siapa ya pas itu",
    "waktu": "20:45"
  },
  {
    "dari": "nayla",
    "teks": "😅😅😅😅😅",
    "waktu": "20:45"
  },
  {
    "dari": "pani",
    "teks": "YAAA KIRAIN EMG KEMAUANNYA",
    "waktu": "20:45"
  },
  {
    "dari": "pai",
    "teks": "stiker-4",
    "waktu": "20:45"
  },
  {
    "dari": "nayla",
    "teks": "Kan demi nilai uas😅😅",
    "waktu": "20:46"
  },
  {
    "dari": "muti",
    "teks": "Hengker darimana...",
    "waktu": "20:46"
  },
  {
    "dari": "muti",
    "teks": "Yuta",
    "waktu": "20:46"
  },
  {
    "dari": "pani",
    "teks": "GANTI PP MUT DAH MINGGU",
    "waktu": "20:46"
  },
  {
    "dari": "pai",
    "teks": "stiker-5",
    "waktu": "20:46"
  },
  {
    "dari": "pani",
    "teks": "Kena baal Lo entar",
    "waktu": "20:46"
  },
  {
    "dari": "pai",
    "teks": "Alhamdulillah betul",
    "waktu": "20:46"
  },
  {
    "dari": "pai",
    "teks": "sef aku pai anime!",
    "waktu": "20:46"
  },
  {
    "dari": "muti",
    "teks": "Iyuhh",
    "waktu": "20:46"
  },
  {
    "dari": "pai",
    "teks": "manhwa juga boleh",
    "waktu": "20:46"
  },
  {
    "dari": "muti",
    "teks": "Okk",
    "waktu": "20:46"
  },
  {
    "dari": "nayla",
    "teks": "Anjay jawa",
    "waktu": "20:46"
  },
  {
    "dari": "muti",
    "teks": "GA GAK, YUTA COWOKKU",
    "waktu": "20:47"
  },
  {
    "dari": "muti",
    "teks": "Ga ngerti",
    "waktu": "20:47"
  },
  {
    "dari": "nayla",
    "teks": "😭😭😭😭😭😭",
    "waktu": "20:47"
  },
  {
    "dari": "pai",
    "teks": "njing padahal aku kul bet gini dibilang alay",
    "waktu": "20:47"
  },
  {
    "dari": "pai",
    "teks": "@Muti plis kk muti km harapan terakhirku",
    "waktu": "20:47"
  },
  {
    "dari": "pani",
    "teks": "Rinem aku anime baru aku rinem km manhwa",
    "waktu": "20:47"
  },
  {
    "dari": "muti",
    "teks": "Bentar yank",
    "waktu": "20:48"
  },
  {
    "dari": "pani",
    "teks": "@Muti WML kontaknya jele",
    "waktu": "20:48"
  },
  {
    "dari": "pai",
    "teks": "katanya kamu cakep",
    "waktu": "20:48"
  },
  {
    "dari": "pani",
    "teks": "Makanya jawa",
    "waktu": "20:48"
  },
  {
    "dari": "pai",
    "teks": "lu bali",
    "waktu": "20:48"
  },
  {
    "dari": "pai",
    "teks": "yo ganti pai kul aja",
    "waktu": "20:48"
  },
  {
    "dari": "muti",
    "teks": "Boonk",
    "waktu": "20:48"
  },
  {
    "dari": "pai",
    "teks": "jelek bgt dah",
    "waktu": "20:49"
  },
  {
    "dari": "nayla",
    "teks": "Jgn berharap sama muti",
    "waktu": "20:49"
  },
  {
    "dari": "nayla",
    "teks": "Ayo mulai lg anjir",
    "waktu": "20:49"
  },
  {
    "dari": "pani",
    "teks": "😅😅😅😅😅😅😅😅",
    "waktu": "20:49"
  },
  {
    "dari": "nayla",
    "teks": "Mau mulai gk",
    "waktu": "20:49"
  },
  {
    "dari": "pai",
    "teks": "si muti kalo ngesef no orang jangan2 pake nama panjang kea absensi kelas",
    "waktu": "20:49"
  },
  {
    "dari": "pani",
    "teks": "Mmaf ak jawa",
    "waktu": "20:49"
  },
  {
    "dari": "muti",
    "teks": "Ok aku beri nama ripai ganteng",
    "waktu": "20:49"
  },
  {
    "dari": "nayla",
    "teks": "Klo gk mau tilpunan sm ayang bep😅😅😅",
    "waktu": "20:49"
  },
  {
    "dari": "pai",
    "teks": "stiker-6",
    "waktu": "20:49"
  },
  {
    "dari": "pai",
    "teks": "yodah ayo",
    "waktu": "20:49"
  },
  {
    "dari": "nayla",
    "teks": "Begitulah muti",
    "waktu": "20:49"
  },
  {
    "dari": "pai",
    "teks": "join",
    "waktu": "20:50"
  },
  {
    "dari": "pani",
    "teks": "Rinem ya tapi",
    "waktu": "20:50"
  },
  {
    "dari": "nayla",
    "teks": "Mna link",
    "waktu": "20:50"
  },
  {
    "dari": "muti",
    "teks": "Engga....kalo yang deket",
    "waktu": "20:50"
  },
  {
    "dari": "pani",
    "teks": "Muti ko video ku Lom diupload",
    "waktu": "20:50"
  },
  {
    "dari": "pani",
    "teks": "Jjur iya",
    "waktu": "20:50"
  },
  {
    "dari": "muti",
    "teks": "OHH IYHH LUPA SAYANG",
    "waktu": "20:50"
  },
  {
    "dari": "pani",
    "teks": "@Pai biasain ya Pai, dia emg gitu",
    "waktu": "20:50"
  },
  {
    "dari": "pani",
    "teks": "Beda emang klo ak🤭🤭",
    "waktu": "20:50"
  },
  {
    "dari": "nayla",
    "teks": "Pani😅😅😅😅",
    "waktu": "20:51"
  },
  {
    "jenis": "system",
    "teks": "Main Gartic"
  },
  {
    "dari": "pai",
    "teks": "ini",
    "waktu": "20:52"
  },
  {
    "dari": "muti",
    "teks": "EHHH, eh itu buat kelas 😭",
    "waktu": "20:52"
  },
  {
    "dari": "pani",
    "teks": "Apakah enih",
    "waktu": "20:52"
  },
  {
    "dari": "nayla",
    "teks": "Iyh",
    "waktu": "20:52"
  },
  {
    "dari": "muti",
    "teks": "Saranin uname ripai",
    "waktu": "20:52"
  },
  {
    "dari": "pai",
    "teks": "buru join",
    "waktu": "20:52"
  },
  {
    "dari": "pai",
    "teks": "ripai lucu",
    "waktu": "20:53"
  },
  {
    "dari": "pani",
    "teks": "Yh",
    "waktu": "20:53"
  },
  {
    "dari": "muti",
    "teks": "Ga dulu",
    "waktu": "20:53"
  },
  {
    "dari": "pai",
    "teks": "yh ok mulai ya",
    "waktu": "20:53"
  },
  {
    "dari": "muti",
    "teks": "Yy",
    "waktu": "20:53"
  },
  {
    "dari": "pai",
    "teks": "apa anjir",
    "waktu": "20:56"
  },
  {
    "dari": "nayla",
    "teks": "Ish muti ikut2",
    "waktu": "20:57"
  },
  {
    "dari": "muti",
    "teks": "Nyet 😭",
    "waktu": "20:57"
  },
  {
    "dari": "pani",
    "teks": "GUE CAPE BGT 😭😭",
    "waktu": "20:57"
  },
  {
    "dari": "pai",
    "teks": "njir salah tu bangkr",
    "waktu": "20:57"
  },
  {
    "dari": "pai",
    "teks": "apaan pipa bersina",
    "waktu": "20:58"
  },
  {
    "dari": "nayla",
    "teks": "Pipa bersina tu apa jink",
    "waktu": "20:58"
  },
  {
    "dari": "pani",
    "teks": "GUE KENA MULU 😭😭",
    "waktu": "20:58"
  },
  {
    "dari": "pai",
    "teks": "bersinar td njir",
    "waktu": "20:58"
  },
  {
    "dari": "nayla",
    "teks": "Kaya mau apa ya",
    "waktu": "20:58"
  },
  {
    "dari": "nayla",
    "teks": "😭😭😭",
    "waktu": "20:58"
  },
  {
    "dari": "pani",
    "teks": "😭😭😭😭😭😭",
    "waktu": "20:58"
  },
  {
    "dari": "pai",
    "teks": "njir pdhl udah aku kasi kacamata",
    "waktu": "20:59"
  },
  {
    "dari": "pani",
    "teks": "Pai gambar ketiga kaya mau kayang😭😭",
    "waktu": "20:59"
  },
  {
    "dari": "muti",
    "teks": "Breakdance",
    "waktu": "20:59"
  },
  {
    "dari": "pai",
    "teks": "tu naik",
    "waktu": "20:59"
  },
  {
    "dari": "nayla",
    "teks": "😭😭",
    "waktu": "20:59"
  },
  {
    "dari": "pani",
    "teks": "PADAHAL GUE GA MIKIR SAMPE SITY 😭😭",
    "waktu": "20:59"
  },
  {
    "dari": "pai",
    "teks": "ok lnjut",
    "waktu": "20:59"
  },
  {
    "dari": "pani",
    "teks": "Yh",
    "waktu": "20:59"
  },
  {
    "dari": "nayla",
    "teks": "Gem yg lain gk ada kh",
    "waktu": "21:00"
  },
  {
    "dari": "pai",
    "teks": "ada min, bis ni yh",
    "waktu": "21:00"
  },
  {
    "dari": "muti",
    "teks": "Abis waktu sayyy",
    "waktu": "21:04"
  },
  {
    "dari": "nayla",
    "teks": "😭😭😭😭",
    "waktu": "21:05"
  },
  {
    "dari": "pai",
    "teks": "bner kan aku",
    "waktu": "21:05"
  },
  {
    "dari": "nayla",
    "teks": "Yuta joging di mo tu apa",
    "waktu": "21:05"
  },
  {
    "dari": "nayla",
    "teks": "Kren bgt ajg",
    "waktu": "21:05"
  },
  {
    "dari": "muti",
    "teks": "😭😭😭😭",
    "waktu": "21:05"
  },
  {
    "dari": "pai",
    "teks": "monyet gelantungan",
    "waktu": "21:05"
  },
  {
    "dari": "pani",
    "teks": "Jjur jyah",
    "waktu": "21:05"
  },
  {
    "dari": "pai",
    "teks": "mo apa tu milih2",
    "waktu": "21:06"
  },
  {
    "dari": "pani",
    "teks": "Mo apakah mut",
    "waktu": "21:06"
  },
  {
    "dari": "pai",
    "teks": "imitasi?",
    "waktu": "21:06"
  },
  {
    "dari": "nayla",
    "teks": "Gak paham",
    "waktu": "21:06"
  },
  {
    "dari": "muti",
    "teks": "Up to uuu",
    "waktu": "21:07"
  },
  {
    "dari": "pai",
    "teks": "imitasi tu niru gambar awal, kea estafet gambar punggung itu",
    "waktu": "21:07"
  },
  {
    "dari": "pai",
    "teks": "kl g salah",
    "waktu": "21:07"
  },
  {
    "dari": "pani",
    "teks": "Sabiii",
    "waktu": "21:08"
  },
  {
    "dari": "pani",
    "teks": "Itu aja",
    "waktu": "21:08"
  },
  {
    "dari": "pani",
    "teks": "IH ulang dong Kaka pai",
    "waktu": "21:08"
  },
  {
    "dari": "pai",
    "teks": "ulang apanya",
    "waktu": "21:09"
  },
  {
    "dari": "pai",
    "teks": "nanggung slesein dulu lah minz",
    "waktu": "21:09"
  },
  {
    "dari": "nayla",
    "teks": "STOP",
    "waktu": "21:13"
  },
  {
    "dari": "pai",
    "teks": "itu apaan njir",
    "waktu": "21:13"
  },
  {
    "dari": "nayla",
    "teks": "Timernya",
    "waktu": "21:13"
  },
  {
    "dari": "pani",
    "teks": "DEFINISI BERAK SAMBIL KAYANG",
    "waktu": "21:13"
  },
  {
    "dari": "nayla",
    "teks": "Buru buru bgt",
    "waktu": "21:13"
  },
  {
    "dari": "pani",
    "teks": "😭😭😭😭😭😭😭😭😭",
    "waktu": "21:13"
  },
  {
    "dari": "pai",
    "teks": "emang gitu, makin lama makin cepet",
    "waktu": "21:14"
  },
  {
    "dari": "muti",
    "teks": "Menyot pinggang nya",
    "waktu": "21:14"
  },
  {
    "dari": "pani",
    "teks": "Iyh jjur",
    "waktu": "21:14"
  },
  {
    "dari": "nayla",
    "teks": "😠😠😠",
    "waktu": "21:14"
  },
  {
    "dari": "muti",
    "teks": "Kaos kaki 😭",
    "waktu": "21:14"
  },
  {
    "dari": "pani",
    "teks": "Gatau 😭😭😭",
    "waktu": "21:14"
  },
  {
    "dari": "pai",
    "teks": "ufo njir",
    "waktu": "21:14"
  },
  {
    "dari": "pani",
    "teks": "IHH SAKIT PERUT",
    "waktu": "21:14"
  },
  {
    "dari": "pai",
    "teks": "pdhl dah kliatan motor",
    "waktu": "21:14"
  },
  {
    "dari": "pai",
    "teks": "mobil",
    "waktu": "21:14"
  },
  {
    "dari": "nayla",
    "teks": "W kira amhulan???",
    "waktu": "21:14"
  },
  {
    "dari": "nayla",
    "teks": "B",
    "waktu": "21:14"
  },
  {
    "dari": "pani",
    "teks": "Kaos kaki anj sapa tu yg bilang 😭😭",
    "waktu": "21:14"
  },
  {
    "dari": "muti",
    "teks": "Iya emang...",
    "waktu": "21:14"
  },
  {
    "dari": "muti",
    "teks": "Gwe 🤘🏼😔",
    "waktu": "21:15"
  },
  {
    "dari": "pai",
    "teks": "meh cb lg",
    "waktu": "21:15"
  },
  {
    "dari": "pai",
    "teks": "ok gas",
    "waktu": "21:15"
  },
  {
    "dari": "pani",
    "teks": "Gas",
    "waktu": "21:15"
  },
  {
    "dari": "nayla",
    "teks": "Yu",
    "waktu": "21:15"
  },
  {
    "dari": "pani",
    "teks": "Ih koneksi",
    "waktu": "21:16"
  },
  {
    "dari": "pai",
    "teks": "lah pani hidu keluar",
    "waktu": "21:17"
  },
  {
    "dari": "pani",
    "teks": "Kaka Pai minta link coba",
    "waktu": "21:17"
  },
  {
    "dari": "pai",
    "teks": "tu yg tadi",
    "waktu": "21:17"
  },
  {
    "dari": "nayla",
    "teks": ".",
    "waktu": "21:17"
  },
  {
    "dari": "pani",
    "teks": "Trims",
    "waktu": "21:18"
  },
  {
    "dari": "nayla",
    "teks": "Hmmm",
    "waktu": "21:20"
  },
  {
    "dari": "nayla",
    "teks": "Kepencet keluar",
    "waktu": "21:20"
  },
  {
    "dari": "pai",
    "teks": "hmm",
    "waktu": "21:21"
  },
  {
    "dari": "pani",
    "teks": "Hmm",
    "waktu": "21:21"
  },
  {
    "dari": "pai",
    "teks": "masuk lg min",
    "waktu": "21:21"
  },
  {
    "dari": "nayla",
    "teks": "Ak mw bobo dlyan",
    "waktu": "21:22"
  },
  {
    "dari": "nayla",
    "teks": "Sesok ada axara",
    "waktu": "21:22"
  },
  {
    "dari": "nayla",
    "teks": "Ddh",
    "waktu": "21:22"
  },
  {
    "dari": "nayla",
    "teks": "Meet bobo",
    "waktu": "21:22"
  },
  {
    "dari": "pani",
    "teks": "Boong, pasti mau tilpunan",
    "waktu": "21:22"
  },
  {
    "dari": "nayla",
    "teks": "Engk",
    "waktu": "21:22"
  },
  {
    "dari": "nayla",
    "teks": "Serius",
    "waktu": "21:22"
  },
  {
    "dari": "nayla",
    "teks": "Msh marahan kok",
    "waktu": "21:22"
  },
  {
    "dari": "nayla",
    "teks": "Ak kan gengsi",
    "waktu": "21:22"
  },
  {
    "dari": "nayla",
    "teks": "😅😅😅",
    "waktu": "21:22"
  },
  {
    "dari": "pani",
    "teks": "Okh, MET bobo dek",
    "waktu": "21:23"
  },
  {
    "dari": "pani",
    "teks": "😅",
    "waktu": "21:23"
  },
  {
    "dari": "pai",
    "teks": "yahh",
    "waktu": "21:23"
  },
  {
    "dari": "pai",
    "teks": "yo dah met turu",
    "waktu": "21:23"
  },
  {
    "dari": "pani",
    "teks": "Jj gas",
    "waktu": "21:23"
  },
  {
    "dari": "pani",
    "teks": "Nayla masi mau di editin gak",
    "waktu": "21:23"
  },
  {
    "dari": "pai",
    "teks": "km aj jj",
    "waktu": "21:23"
  },
  {
    "dari": "muti",
    "teks": "Nyet memo mu berapa si",
    "waktu": "21:23"
  },
  {
    "dari": "pani",
    "teks": "Payah",
    "waktu": "21:23"
  },
  {
    "dari": "pani",
    "teks": "Udah abis sbnernya 😭😭",
    "waktu": "21:23"
  },
  {
    "dari": "pai",
    "teks": "aku meh blik twit ketemu pacarku",
    "waktu": "21:24"
  },
  {
    "dari": "muti",
    "teks": "stiker-7",
    "waktu": "21:24"
  },
  {
    "dari": "pani",
    "teks": "Siapakah",
    "waktu": "21:24"
  },
  {
    "dari": "muti",
    "teks": "Yhh sno, smg realistis",
    "waktu": "21:24"
  },
  {
    "dari": "pani",
    "teks": "Muti 😅😅😅😅😅",
    "waktu": "21:24"
  },
  {
    "dari": "pai",
    "teks": "kasian gatau",
    "waktu": "21:24"
  },
  {
    "dari": "pai",
    "teks": "rill ko",
    "waktu": "21:25"
  },
  {
    "dari": "pani",
    "teks": "Parah egk spil spil",
    "waktu": "21:26"
  },
  {
    "dari": "muti",
    "teks": "Parsss",
    "waktu": "21:26"
  },
  {
    "dari": "pai",
    "teks": "stiker-8",
    "waktu": "21:27"
  },
  {
    "dari": "pani",
    "teks": "Fiks repan AHHAHAHAHAH",
    "waktu": "21:30"
  },
  {
    "dari": "pai",
    "teks": "bukan njir",
    "waktu": "21:30"
  },
  {
    "dari": "muti",
    "teks": "Uwoww uwoww",
    "waktu": "21:30"
  },
  {
    "dari": "pai",
    "teks": "daripada salah paham aku spill deh",
    "waktu": "21:31"
  },
  {
    "dari": "muti",
    "teks": "stiker-9",
    "waktu": "21:31"
  },
  {
    "dari": "muti",
    "teks": "Aku males berekspetasi sm manusia",
    "waktu": "21:31"
  },
  {
    "dari": "pani",
    "teks": "Woww manakah",
    "waktu": "21:31"
  },
  {
    "dari": "pani",
    "teks": "Korban editan ku 😭😭😭",
    "waktu": "21:31"
  },
  {
    "dari": "muti",
    "teks": "Udah males banget😜",
    "waktu": "21:32"
  },
  {
    "dari": "pai",
    "teks": "njir emot wa jelek, kek kebelet ee",
    "waktu": "21:32"
  },
  {
    "dari": "muti",
    "teks": "Aku udah tau sih jawabannya gitu",
    "waktu": "21:32"
  },
  {
    "dari": "muti",
    "teks": "Tapi masih aja kecewa",
    "waktu": "21:32"
  },
  {
    "dari": "muti",
    "teks": "stiker-10",
    "waktu": "21:33"
  },
  {
    "dari": "pani",
    "teks": "[9/1 10.32 PM] Muti Pantek: Aku udah tau sih jawabannya gitu",
    "waktu": "21:33"
  },
  {
    "dari": "pani",
    "teks": "#Stop_Berharap",
    "waktu": "21:33"
  },
  {
    "dari": "pani",
    "teks": "Pai, mau ku editin ga kaya muti",
    "waktu": "21:33"
  },
  {
    "dari": "pai",
    "teks": "kecewa dengan ekspektasi sendiri",
    "waktu": "21:33"
  },
  {
    "dari": "muti",
    "teks": "Janganberharap",
    "waktu": "21:33"
  },
  {
    "dari": "pai",
    "teks": "stop salahin orang lain",
    "waktu": "21:33"
  },
  {
    "dari": "pai",
    "teks": "apa",
    "waktu": "21:33"
  },
  {
    "dari": "muti",
    "teks": "Aku ga ekspektasi aja kecewa",
    "waktu": "21:33"
  },
  {
    "dari": "muti",
    "teks": "Pakyu🥰🖕🏼",
    "waktu": "21:33"
  },
  {
    "dari": "pani",
    "teks": "Jawab aj mw ap egk",
    "waktu": "21:34"
  },
  {
    "dari": "pai",
    "teks": "km berharap aku punya pacar yg gmn",
    "waktu": "21:34"
  },
  {
    "dari": "pani",
    "teks": "Rituit 1000x",
    "waktu": "21:34"
  },
  {
    "dari": "pai",
    "teks": "mw",
    "waktu": "21:34"
  },
  {
    "dari": "muti",
    "teks": "Gengsi banget temen lu pan",
    "waktu": "21:34"
  },
  {
    "dari": "pani",
    "teks": "Gini yah rasanya jadi muti yg sllu berharap namun dijatuhkan oleh ekspektasi sndiri",
    "waktu": "21:34"
  },
  {
    "dari": "muti",
    "teks": "stiker-10",
    "waktu": "21:34"
  },
  {
    "dari": "pani",
    "teks": "Okeg",
    "waktu": "21:34"
  },
  {
    "dari": "pani",
    "teks": "Mmg",
    "waktu": "21:34"
  },
  {
    "dari": "muti",
    "teks": "SADAR LO",
    "waktu": "21:34"
  },
  {
    "dari": "pai",
    "teks": "@Nayla",
    "waktu": "21:35"
  },
  {
    "dari": "muti",
    "teks": "Elu elu",
    "waktu": "21:36"
  },
  {
    "dari": "muti",
    "teks": "stiker-10",
    "waktu": "21:36"
  },
  {
    "dari": "pani",
    "teks": "APAKAH",
    "waktu": "21:38"
  },
  {
    "dari": "pai",
    "teks": "mana jj nya",
    "waktu": "21:39"
  },
  {
    "dari": "pani",
    "teks": "Bentar masi nyari template",
    "waktu": "21:40"
  },
  {
    "dari": "pani",
    "teks": "Bukan jj😅😅😅",
    "waktu": "21:40"
  },
  {
    "dari": "pani",
    "teks": "Gak bs buka capcut anying, besok yah",
    "waktu": "21:52"
  },
  {
    "dari": "pai",
    "teks": "huuuu",
    "waktu": "21:52"
  },
  {
    "dari": "pai",
    "teks": "stiker-11",
    "waktu": "21:52"
  },
  {
    "dari": "muti",
    "teks": "Lawak bat WKWKWK",
    "waktu": "21:53"
  },
  {
    "dari": "pani",
    "teks": "Beliin sinyal",
    "waktu": "21:53"
  },
  {
    "dari": "pani",
    "teks": "stiker-12",
    "waktu": "21:53"
  },
  {
    "dari": "pai",
    "teks": "dih bali masa gaada sinyal",
    "waktu": "21:53"
  },
  {
    "dari": "pani",
    "teks": "Aku di pedalamanny😔☝🏻",
    "waktu": "21:55"
  },
  {
    "dari": "pani",
    "teks": "Lagi gk di kos",
    "waktu": "21:55"
  }
];

const IKON_CHAT = ["ikon/chat.png", "💬"];