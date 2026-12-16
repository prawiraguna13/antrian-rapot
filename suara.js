// Suara panggilan, dipakai layar panggilan dan menu Lihat antrian.

// Mesin suara membaca "XII" huruf per huruf, jadi angka Romawi kelas diucapkan sebagai kata.
const ROMAWI = { VII: "tujuh", VIII: "delapan", IX: "sembilan", X: "sepuluh", XI: "sebelas", XII: "dua belas" };
const ucapKelas = (n) => n.replace(/\b(VIII|VII|IX|XII|XI|X)\b/g, (m) => ROMAWI[m]).replace(/-/g, " ");

// Sebagian browser di dalam aplikasi lain tidak punya mesin suara: cukup denting saja.
const bisaBicara = "speechSynthesis" in window;
let audio;

// Harus dipanggil langsung dari ketukan. Tanpa itu browser HP, terutama iPhone, menolak bersuara.
function siapkanSuara() {
  audio ||= new AudioContext();
  audio.resume();
  if (bisaBicara) {
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
  }
}

function diamkan() {
  if (bisaBicara) speechSynthesis.cancel();
}

function denting() {
  if (!audio) return;
  [[660, 0], [880, 0.28]].forEach(([f, t]) => {
    const o = audio.createOscillator(), g = audio.createGain(), w = audio.currentTime + t;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.25, w);
    g.gain.exponentialRampToValueAtTime(0.001, w + 0.6);
    o.connect(g).connect(audio.destination);
    o.start(w);
    o.stop(w + 0.6);
  });
}

function ucapkan(teks) {
  if (!bisaBicara) return Promise.resolve();
  return new Promise((selesai) => {
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = "id-ID";
    u.rate = 0.9;
    u.voice = speechSynthesis.getVoices().find((v) => /^id/i.test(v.lang)) || null;
    u.onend = u.onerror = selesai;
    setTimeout(selesai, 20000); // sebagian browser tidak pernah mengirim onend
    speechSynthesis.speak(u);
  });
}
