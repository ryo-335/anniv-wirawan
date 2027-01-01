
const $ = s => document.querySelector(s);
const el = (tag, props={}) => Object.assign(document.createElement(tag), props);
let z = 10, urutan = 0;

// pakai gambar sendiri jika filenya ada, kalau tidak ada tampil ikon bawaan
function buatIkon([file, bawaan], nama, aksi){
  const b = el("button",{className:"ikon", onclick:aksi});
  const gbr = el("span",{className:"gbr", textContent:bawaan});
  if(file){
    const img = el("img",{alt:""});
    img.onload = ()=> gbr.replaceChildren(img);
    img.src = file;
  }
  b.append(gbr, nama);
  $("#ikon").append(b);
}

// window yang paling depan jadi aktif, yang lain abu-abu
function aktifkan(j){
  j.style.zIndex=++z;
  document.querySelectorAll(".jendela").forEach(w=>{
    w.classList.toggle("inactive", w!==j);
    w.tab.classList.toggle("aktif", w===j);
  });
}

function bukaJendela(nama, isi){
  const ada = [...document.querySelectorAll(".jendela")].find(j=>j.dataset.nama===nama);
  if(ada){ ada.style.display=""; aktifkan(ada); return; }
  const j = el("section",{className:"jendela"}); j.dataset.nama = nama;
  const geser = (urutan++ % 5) * 28;
  j.style.left = Math.max(4, Math.min(110+geser, $("#desktop").clientWidth-640)) + "px";
  j.style.top = 30+geser+"px";
  const bar = el("div",{className:"judul"});
  const kontrol = el("div",{className:"kontrol"});
  const kecil = el("button",{textContent:"_", ariaLabel:"Minimize"});
  const penuh = el("button",{textContent:"□", ariaLabel:"Maximize"});
  const x = el("button",{textContent:"×", ariaLabel:"Close"});
  kontrol.append(kecil, penuh, x);
  bar.append(el("span",{textContent:nama}), kontrol);
  const menu = el("div",{className:"menu"});
  ["File","Edit","View","Help"].forEach(t=> menu.append(el("span",{textContent:t})));
  const badan = el("div",{className:"isi"}); badan.append(isi);
  j.append(bar, menu, badan); $("#desktop").append(j);
  const tab = el("button",{textContent:nama});
  j.tab = tab; $("#tugas").append(tab);
  const sembunyikan = ()=>{ j.style.display="none"; tab.classList.remove("aktif"); };
  x.onclick = ()=>{ j.remove(); tab.remove(); };
  kecil.onclick = sembunyikan;
  penuh.onclick = ()=> j.classList.toggle("besar");
  tab.onclick = ()=>{
    if(j.style.display==="none"){ j.style.display=""; aktifkan(j); }
    else if(tab.classList.contains("aktif")) sembunyikan();
    else aktifkan(j);
  };
  j.addEventListener("pointerdown", ()=> aktifkan(j));
  aktifkan(j);
  bar.onpointerdown = e=>{
    if(e.target.closest(".kontrol") || j.classList.contains("besar")) return;
    const dx=e.clientX-j.offsetLeft, dy=e.clientY-j.offsetTop;
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = m=>{
      j.style.left = Math.max(-200, Math.min(m.clientX-dx, $("#desktop").clientWidth-60))+"px";
      j.style.top = Math.max(0, Math.min(m.clientY-dy, $("#desktop").clientHeight-34))+"px";
    };
    bar.onpointerup = bar.onpointercancel = ()=> bar.onpointermove=null;
  };
}

const adalahVideo = p => /\.(mp4|webm)$/i.test(p.src);
function bukaFolder(f){
  const wadah = el("div",{style:"height:100%"});
  const grid = el("div",{className:"grid"});
  const tombol = (teks, aksi)=> el("button",{textContent:teks, onclick:aksi});
  function lihat(i){
    i = (i+f.foto.length)%f.foto.length;
    const p = f.foto[i];
    const kotak = el("div",{className:"lihat", tabIndex:0});
    const alat = el("div",{className:"alat"});
    alat.append(tombol("← Kembali", ()=>wadah.replaceChildren(grid)),
      tombol("‹", ()=>lihat(i-1)), tombol("›", ()=>lihat(i+1)),
      el("span",{textContent:`${p.nama} (${i+1}/${f.foto.length})`}));
    const bingkai = el("div",{className:"bingkai"});
    bingkai.append(adalahVideo(p) ? el("video",{src:p.src, controls:true, playsInline:true}) : el("img",{src:p.src, alt:p.nama}));
    kotak.append(alat, bingkai);
    kotak.onkeydown = e=>{
      if(e.key==="ArrowLeft") lihat(i-1);
      if(e.key==="ArrowRight") lihat(i+1);
      if(e.key==="Escape") wadah.replaceChildren(grid);
    };
    wadah.replaceChildren(kotak);
    kotak.focus();
  }
  f.foto.forEach((p,i)=>{
    const b = el("button",{className:"foto", onclick:()=>lihat(i)});
    b.append(adalahVideo(p) ? el("div",{textContent:"🎬", style:"font-size:44px"}) : el("img",{src:p.src, alt:p.nama, loading:"lazy"}), p.nama);
    grid.append(b);
  });
  if(!f.foto.length) grid.append(el("p",{textContent:"Kejutan sedang disiapkan..."}));
  wadah.append(grid);
  bukaJendela(f.nama, wadah);
}
const bukaTentang = ()=> bukaJendela("Tentang Saya.txt", el("pre",{textContent:TENTANG, style:"white-space:pre-wrap;font-size:11px"}));

function avatar(a){
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34"><rect width="34" height="34" fill="${a.warna}"/><text x="17" y="23" font-size="17" font-family="Tahoma" text-anchor="middle" fill="white">${a.nama[0]}</text></svg>`;
  return el("img",{className:"xp-avatar", alt:a.nama, src:a.foto || "data:image/svg+xml,"+encodeURIComponent(svg)});
}
function balon(p){
  const {dari, teks, gambar, waktu} = p;
  if(p.jenis === "system") {
    const event = el("div", {className:"xp-system-event", textContent:p.teks});
    if(p.waktu) event.dataset.waktu = p.waktu;
    return event;
  }
  const a = ANGGOTA[dari], keluar = dari==="pai";
  const baris = el("div",{className:"xp-msg "+(keluar?"outgoing":"incoming")});
  const isi = el("div",{className:"xp-msg-content"});
  if(!keluar) isi.append(el("strong",{textContent:a.nama}));
  if(teks) isi.append(el("div",{className:"xp-bubble", textContent:teks}));
  if(gambar) isi.append(el("img",{className:"xp-chat-img", src:gambar, alt:"Gambar terkirim"}));
  isi.append(el("span",{className:"xp-time", textContent:waktu}));
  keluar ? baris.append(isi, avatar(a)) : baris.append(avatar(a), isi);
  return baris;
}
function buatMessenger(){
  const kotak = el("div",{className:"xp-messenger"});
  const kepala = el("div",{className:"xp-subheader"});
  const kepada = el("span",{innerHTML:`To: <strong>${GRUP}</strong> (${Object.values(ANGGOTA).map(a=>a.nama).join(", ")})`});
  kepala.append(el("span",{className:"xp-to-icon"}), kepada);
  const area = el("div",{className:"xp-chat-area"});
  PESAN_CHAT.forEach(p=> area.append(balon(p)));
  const tambah = p=>{ area.append(balon({dari:"pai", waktu:"baru saja", ...p})); area.scrollTop = area.scrollHeight; };
  const form = el("form",{className:"xp-input-bar"});
  const input = el("input",{className:"xp-input", placeholder:"Tulis pesan...", ariaLabel:"Pesan"});
  const file = el("input",{type:"file", accept:"image/*", hidden:true});
  file.onchange = ()=>{ if(file.files[0]) tambah({gambar:URL.createObjectURL(file.files[0])}); file.value=""; };
  form.append(input,
    el("button",{type:"button", className:"xp-attach-btn", title:"Kirim gambar", textContent:"🖼️", onclick:()=>file.click()}),
    el("button",{className:"xp-send-btn", textContent:"Send"}), file);
  form.onsubmit = e=>{
    e.preventDefault();
    const teks = input.value.trim();
    if(teks) tambah({teks});
    input.value="";
  };
  kotak.append(kepala, area, form);
  if(pesta){
    let i = 0;
    const lanjut = ()=>{
      const p = UCAPAN_CHAT[i++];
      if(!p) return;
      const ketik = el("div",{className:"ketik", textContent:`${ANGGOTA[p.dari].nama} sedang mengetik...`});
      area.append(ketik); area.scrollTop = area.scrollHeight;
      setTimeout(()=>{ ketik.remove(); area.append(balon({...p, waktu:"baru saja"})); area.scrollTop = area.scrollHeight; setTimeout(lanjut,900); }, 1800);
    };
    setTimeout(lanjut, 800);
  }
  return kotak;
}
function bukaChat(){
  const cari = ()=> [...document.querySelectorAll(".jendela")].find(j=>j.dataset.nama===NAMA_CHAT);
  const sudahAda = cari();
  bukaJendela(NAMA_CHAT, sudahAda ? "" : buatMessenger());
  if(!sudahAda){
    const j = cari(), d = $("#desktop");
    j.classList.add("xp");
    j.style.left = Math.max(8, Math.min(360, d.clientWidth - j.offsetWidth - 8)) + "px";
    j.style.top = "24px";
  }
}

const NAMA_KONTAK = "Messenger";
const cariJendela = nama => [...document.querySelectorAll(".jendela")].find(j=>j.dataset.nama===nama);
function bukaKontak(){
  if(cariJendela(NAMA_KONTAK)){ bukaJendela(NAMA_KONTAK, ""); return; }
  const kotak = el("div",{className:"xp-contacts"});
  const cariWrap = el("div",{className:"xp-search-wrap"});
  const cari = el("input",{className:"xp-search", placeholder:"Find a user", ariaLabel:"Cari chat"});
  cariWrap.append(cari);

  const daftarChat = el("div",{className:"xp-contact-list"});
  const item = el("button",{type:"button", className:"xp-contact-item"});
  const info = el("div",{className:"xp-contact-info"});
  const terakhir = [...PESAN_CHAT].reverse().find(p=>p.dari && p.teks) || {dari:"pai",teks:"Transkrip percakapan"};
  info.append(el("div",{className:"xp-contact-name", textContent:GRUP}),
    el("div",{className:"xp-contact-preview", textContent:`${ANGGOTA[terakhir.dari].nama}: ${terakhir.teks}`}));
  const titik = el("span",{className:"xp-unread-dot"});
  item.append(avatar({nama:GRUP, warna:"#0054e3", foto:""}), info, titik);
  item.onclick = ()=>{ titik.remove(); bukaChat(); };
  daftarChat.append(item);
  cari.oninput = ()=> item.hidden = !GRUP.toLowerCase().includes(cari.value.trim().toLowerCase());

  const profil = el("div",{className:"xp-profile-bar"});
  const data = el("div",{className:"xp-profile-info"});
  const keluar = el("button",{type:"button", className:"xp-logout-btn", textContent:"logout"});
  keluar.onclick = ()=> [NAMA_CHAT, NAMA_KONTAK].forEach(n=> cariJendela(n)?.querySelector('[aria-label="Close"]').click());
  data.append(el("div",{className:"xp-profile-name", textContent:ANGGOTA.pai.nama}),
    el("div",{className:"xp-profile-handle", textContent:"<pai@wirawan.corp>"}), keluar);
  profil.append(avatar(ANGGOTA.pai), data);

  kotak.append(cariWrap, daftarChat, profil);
  bukaJendela(NAMA_KONTAK, kotak);
  const j = cariJendela(NAMA_KONTAK);
  j.classList.add("xp","daftar");
  j.querySelector(".judul span").textContent = "Windows XP Messenger";
}

function bukaSambutan(){
  const sudahAda = [...document.querySelectorAll(".jendela")].some(j=>j.dataset.nama===NAMA_APP);
  bukaJendela(NAMA_APP, el("div",{className:"pesan", innerHTML:PESAN}));
  if(sudahAda) return;
  const j = [...document.querySelectorAll(".jendela")].find(w=>w.dataset.nama===NAMA_APP);
  j.classList.add("sambutan");
  // diletakkan di kanan bawah supaya countdown tetap terlihat
  const d = $("#desktop");
  j.style.left = Math.max(8, d.clientWidth - j.offsetWidth - 24) + "px";
  j.style.top = Math.max(8, d.clientHeight - j.offsetHeight - 24) + "px";
}
buatIkon(IKON_APP, NAMA_APP, bukaSambutan);
buatIkon(IKON_CHAT, GRUP, bukaKontak);
FOLDER.forEach(f=> buatIkon(IKON_FOLDER, f.nama, ()=>bukaFolder(f)));
buatIkon(IKON_NOTEPAD, "Tentang Saya", bukaTentang);
$("#mulai").onclick = bukaTentang;

// ====== PESTA ======
// Tes: tambahkan ?tes di alamat (langsung hari H) atau ?tes=hitung (10 detik sebelum hari H)
const TES = new URLSearchParams(location.search).get("tes");
const MULAI = new Date(TARGET).getTime();
const geserWaktu = TES===null ? 0 : (TES==="hitung" ? MULAI-10000 : MULAI+1000) - Date.now();
const sekarang = ()=> Date.now() + geserWaktu;
let pesta = false, sesudah = false;

// --- kembang api (di belakang bukit) dan confetti ---
function partikel(kanvas){
  const c = kanvas.getContext("2d");
  let isi = [], jalan = false;
  function gambarUlang(){
    c.clearRect(0,0,kanvas.width,kanvas.height);
    isi = isi.filter(p=>p.umur-- > 0);
    for(const p of isi){
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985;
      c.globalAlpha = Math.min(1, p.umur/30); c.fillStyle = p.warna;
      c.fillRect(p.x, p.y, p.uk, p.uk);
    }
    jalan = isi.length>0;
    if(jalan) requestAnimationFrame(gambarUlang);
  }
  return function(tambahan){
    if(kanvas.width!==kanvas.clientWidth){ kanvas.width=kanvas.clientWidth; kanvas.height=kanvas.clientHeight; }
    isi.push(...tambahan(kanvas.width, kanvas.height));
    if(!jalan){ jalan=true; requestAnimationFrame(gambarUlang); }
  };
}
const PELANGI = ["#ff4d6d","#ffd60a","#4cc9f0","#80ed99","#c77dff","#ffffff"];
const acak = arr => arr[Math.floor(Math.random()*arr.length)];
const diLangit = partikel($("#langitPesta")), diDepan = partikel($("#confettiDepan"));
function kembangApi(){
  diLangit((W,H)=>{
    const x = W*(.1+Math.random()*.8), y = H*(.08+Math.random()*.35), warna = acak(PELANGI);
    return Array.from({length:70},()=>{ const a=Math.random()*6.283, v=1+Math.random()*4;
      return {x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, g:.05, umur:60+Math.random()*30, uk:4, warna}; });
  });
}
function confetti(target, jumlah){
  target((W,H)=> Array.from({length:jumlah},()=>({x:Math.random()*W, y:-Math.random()*H*.4,
    vx:Math.random()*2-1, vy:1+Math.random()*2, g:.02, umur:220, uk:7, warna:acak(PELANGI)})));
}

// --- popup "berhasil diinstal" ---
function popupPasang(){
  const isi = el("div",{className:"pasang"});
  const teks = el("p",{textContent:"Memasang Anniversary.exe..."});
  const bar = el("div",{className:"bar"}), jalur = el("div"), persen = el("p",{textContent:"0%"});
  bar.append(jalur); isi.append(teks, bar, persen);
  bukaJendela("Anniversary.exe", isi);
  const j = cariJendela("Anniversary.exe");
  j.classList.add("sambutan");
  j.style.left = Math.max(8, ($("#desktop").clientWidth - j.offsetWidth)/2)+"px";
  j.style.top = "24px";
  let n = 0;
  const t = setInterval(()=>{
    n = Math.min(100, n+4); jalur.style.width = n+"%"; persen.textContent = n+"%";
    if(n===100){ clearInterval(t); teks.textContent = "Anniversary.exe berhasil diinstal ✔";
      persen.replaceWith(el("p",{textContent:"Tiup lilin di kue, ya!"}));
      setTimeout(()=>j.querySelector('[aria-label="Close"]').click(), 3500); }
  }, 120);
}

// --- kue: sekali klik, semua lilin padam ---
// memuat gambar; fungsi hanya dijalankan kalau filenya ada
function jikaAda(src, pakai){
  if(!src) return;
  const img = new Image();
  img.onload = ()=> pakai(img);
  img.src = src;
}
function buatKue(){
  const kue = el("div",{className:"kue"});
  const baris = el("div",{className:"lilin-baris"});
  const ket = el("p",{textContent:"Klik kue untuk meniup lilin"});
  let padam = false, fotoPadam = null, fotoKue = null;
  function tiup(){
    if(padam) return;
    padam = true;
    baris.querySelectorAll(".lilin").forEach(l=>l.classList.add("padam"));
    if(fotoKue && fotoPadam) fotoKue.src = fotoPadam.src;
    ket.textContent = "Yeay! Selamat 4 tahun, Wirawan! 🎂";
    confetti(diDepan, 260); kembangApi(); kembangApi();
  }
  for(let i=1;i<=4;i++)
    baris.append(el("button",{type:"button", className:"lilin", ariaLabel:"Tiup lilin", innerHTML:"<i></i><b></b>", onclick:tiup}));
  const gambarKue = el("div",{onclick:tiup});
  gambarKue.innerHTML = '<svg viewBox="0 0 50 22"><path d="M5 2h40v8H5z" fill="#ff8fb1"/><path d="M5 2h40v3H5zM8 5h4v2H8zM20 5h4v3h-4zM34 5h4v2h-4z" fill="#fff"/><path d="M2 10h46v9H2z" fill="#8d5524"/><path d="M2 10h46v2H2z" fill="#fff"/><path d="M0 19h50v3H0z" fill="#c0c0c0"/></svg>';
  kue.append(baris, gambarKue, ket);
  $("#desktop").append(kue);
  jikaAda(KUE_NYALA, img=>{
    img.className = "foto-kue"; img.alt = "Tiup lilin di kue"; img.tabIndex = 0;
    img.onload = null; img.onclick = tiup;
    img.onkeydown = e=>{ if(e.key==="Enter") tiup(); };
    fotoKue = img; baris.remove(); gambarKue.replaceWith(img);
    jikaAda(KUE_PADAM, p=>{ fotoPadam = p; if(padam) fotoKue.src = p.src; });
  });
}

// --- balon kenangan ---
function buatBalon(){
  KENANGAN.forEach((teks,i)=>{
    const b = el("button",{type:"button", className:"balon", ariaLabel:"Balon kenangan"});
    b.style.left = (14 + i*14)+"%"; b.style.background = PELANGI[i%5];
    let foto = "";
    jikaAda(FOTO_BALON[i], img=>{
      foto = img.src;
      b.classList.add(/\.png$/i.test(FOTO_BALON[i]) ? "utuh" : "berfoto");
      b.style.background = `url("${FOTO_BALON[i]}")`;
    });
    b.style.animationDuration = (14+(i%3)*3)+"s"; b.style.animationDelay = -(i*2.7)+"s";
    b.onclick = ()=>{
      const d = $("#desktop").getBoundingClientRect(), k = b.getBoundingClientRect();
      const pesan = el("div",{className:"kenang", textContent:"💥 "+teks});
      if(foto) pesan.prepend(el("img",{src:foto, alt:""}));
      pesan.style.left = Math.max(115, Math.min(k.left+23, d.width-115))+"px";
      pesan.style.top = Math.max(foto ? 250 : 80, k.top)+"px";
      $("#desktop").append(pesan);
      b.style.visibility = "hidden";
      setTimeout(()=>pesan.remove(), 3500);
      setTimeout(()=>b.style.visibility="", 6000);
    };
    $("#desktop").append(b);
  });
}

// --- slideshow ala screensaver ---
function bukaSaver(){
  if($("#saver")) return;
  const semua = FOLDER.flatMap(f=>f.foto.filter(p=>!adalahVideo(p)).map(p=>({...p, tahun:f.nama})));
  if(!semua.length) return;
  const layar = el("div",{id:"saver"}), foto = el("img",{alt:""}), ket = el("div");
  let i = 0;
  const ganti = ()=>{
    const p = semua[i++ % semua.length];
    foto.src = p.src; ket.textContent = `${p.tahun} · ${p.nama}  (klik untuk keluar)`;
    foto.style.animation = "none"; void foto.offsetWidth; foto.style.animation = "";
  };
  layar.append(foto, ket); document.body.append(layar); ganti();
  const t = setInterval(ganti, 3000);
  const tutup = ()=>{ clearInterval(t); layar.remove(); removeEventListener("keydown", tutup); };
  layar.onclick = tutup; addEventListener("keydown", tutup);
}
let diam;
function tungguDiam(){
  clearTimeout(diam);
  if(pesta) diam = setTimeout(bukaSaver, 60000);   // otomatis setelah 60 detik tidak disentuh
}
["pointerdown","pointermove","keydown"].forEach(e=> addEventListener(e, tungguDiam));

function ikonRahasia(){ buatIkon(["ikon/rahasia.png","🎁"], "Jangan Dibuka", ()=>bukaFolder({nama:"Jangan Dibuka", foto:RAHASIA})); }

function mulaiPesta(){
  pesta = true;
  document.body.classList.add("ucapan");
  $("#angka").textContent = UCAPAN_HARI_H;
  cariJendela(NAMA_APP)?.querySelector('[aria-label="Close"]').click();
  ikonRahasia();
  buatIkon(["ikon/saver.png","📺"], "Kenangan.scr", bukaSaver);
  buatKue(); buatBalon(); popupPasang(); atur();
  confetti(diLangit, 220); kembangApi();
  setInterval(()=>{ if(!document.hidden){ kembangApi(); if(Math.random()<.15) confetti(diLangit,80); } }, 1100);
  tungguDiam();
}
function modeSesudah(){
  sesudah = true;
  document.body.classList.add("ucapan");
  $("#angka").textContent = UCAPAN_SESUDAH;
  ikonRahasia();
  buatIkon(["ikon/saver.png","📺"], "Kenangan.scr", bukaSaver);
  atur();
}

const dua = n => String(n).padStart(2,"0");
function detak(){
  const kini = sekarang(), sehari = 86400000;
  $("#jam").textContent = new Date().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:true});
  if(kini >= MULAI + sehari){
    if(pesta) location.reload(); else if(!sesudah) modeSesudah();
  } else if(kini >= MULAI){
    if(!pesta) mulaiPesta();
  } else {
    const sisa = Math.ceil((MULAI-kini)/1000);
    $("#judulHitung").textContent = JUDUL;
    $("#angka").textContent = [Math.floor(sisa/86400), Math.floor(sisa/3600)%24, Math.floor(sisa/60)%60, sisa%60].map(dua).join(":");
  }
}
// menjaga posisi angka tetap pas di belakang bukit di semua ukuran layar
function atur(){
  const W=$("#desktop").clientWidth, H=$("#desktop").clientHeight;
  const s=Math.max(W/1344, H/756);
  const c=$("#countdown");
  c.style.width="100%";
  c.style.bottom=(756-(document.body.classList.contains("ucapan") ? 330 : 385))*s+"px";
}
addEventListener("resize",atur); atur();
if(sekarang() < MULAI) bukaSambutan();   // terbuka otomatis sebelum hari H
detak(); setInterval(detak,1000);
