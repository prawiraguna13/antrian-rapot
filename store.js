// Lapisan data. Halaman hanya memakai objek `store` dan helper di bawah.
// Dua backend dengan bentuk sama: Firestore, atau localStorage untuk demo.

// ---------- helper tampilan ----------
const $ = (id) => document.getElementById(id);

// Membuat elemen dengan textContent, jadi nama dari publik tidak pernah jadi HTML.
function h(tag, props = {}, ...isi) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...isi.flat().filter((x) => x !== null && x !== undefined && x !== false));
  return el;
}

const nomor = (kode, num) => `${kode}-${String(num).padStart(2, "0")}`;
const jam = (ms) =>
  ms ? new Date(ms).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "";
const banding = (a, b) => a.localeCompare(b, "id", { numeric: true });
const urutKelas = (a, b) => banding(a.ruang || "~", b.ruang || "~") || banding(a.nama, b.nama);

// Mengelompokkan kelas per ruang: [["Ruang 1", [kelas, kelas]], ...]
function perRuang(kelas) {
  const peta = new Map();
  for (const k of [...kelas].sort(urutKelas)) {
    const r = k.ruang || "Ruang belum diisi";
    peta.set(r, [...(peta.get(r) || []), k]);
  }
  return [...peta];
}

// Dokumen classes/daftar merangkum semua kelas dalam satu dokumen, jadi membuka halaman
// cukup 1 kali baca, bukan 28. Kuota gratis Firestore 50.000 baca per hari.
const dariDaftar = (d) =>
  Object.entries(d || {}).filter(([, k]) => k).map(([kode, k]) => ({ kode, ...k })).sort(urutKelas);

// A..Z lalu AA, AB, ...: huruf pertama yang belum dipakai.
function kodeBaru(terpakai) {
  const huruf = (n) => (n < 26 ? "" : huruf(Math.floor(n / 26) - 1)) + String.fromCharCode(65 + (n % 26));
  for (let i = 0; ; i++) if (!terpakai.has(huruf(i))) return huruf(i);
}

let toastTimer;
function toast(pesan, galat = false) {
  let el = $("toast");
  if (!el) document.body.append((el = h("div", { id: "toast", role: "status" })));
  el.textContent = pesan;
  el.className = galat ? "tampil galat" : "tampil";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.className = ""), 4500);
}

// Menjalankan aksi tombol: kunci selama proses, tampilkan galat bila gagal.
async function aksi(tombol, fn) {
  if (tombol.disabled) return;
  tombol.disabled = true;
  try {
    await fn();
  } catch (e) {
    console.error(e);
    toast(pesanGalat(e), true);
  } finally {
    tombol.disabled = false;
  }
}

function pesanGalat(e) {
  const kode = e.code || "";
  if (kode.includes("permission-denied")) return "Ditolak. Antrian mungkin sudah ditutup, atau akun ini belum terdaftar sebagai guru.";
  if (kode.includes("unavailable") || kode.includes("network")) return "Tidak ada koneksi. Periksa internet lalu coba lagi.";
  if (kode.startsWith("auth/")) return "Email atau password salah.";
  return e.message || "Terjadi kesalahan. Coba lagi.";
}

// ---------- backend demo ----------
function backendDemo() {
  const KUNCI = "antrian-rapot-demo-2";
  const awal = () => ({ classes: {}, counters: {}, tickets: {} });
  const baca = () => JSON.parse(localStorage.getItem(KUNCI)) || awal();
  const pengamat = new Set();
  const kabari = () => pengamat.forEach((f) => f());
  const tulis = (db) => {
    localStorage.setItem(KUNCI, JSON.stringify(db));
    kabari();
  };
  if (!localStorage.getItem(KUNCI)) tulis(awal());
  addEventListener("storage", (e) => e.key === KUNCI && kabari());

  const daftar = (col, saring) =>
    Object.entries(baca()[col])
      .map(([id, d]) => ({ id, ...d }))
      .filter((d) => !saring || d[saring[0]] === saring[1]);
  const amati = (f) => {
    pengamat.add(f);
    f();
    return () => pengamat.delete(f);
  };
  const guru = () => (sessionStorage.getItem("guru-demo") ? { email: "Guru (demo)" } : null);
  let kabariAuth = () => {};

  return {
    demo: true,
    getDoc: async (col, id) => baca()[col][id] || null,
    watchCol: (col, cb, _galat, saring) => amati(() => cb(daftar(col, saring))),
    watchDoc: (col, id, cb) => amati(() => cb(baca()[col][id] || null)),
    async commit(ops) {
      const db = baca();
      for (const { op, col, id, data } of ops) {
        if (op === "delete") delete db[col][id];
        else db[col][id] = op === "set" ? data : { ...db[col][id], ...data };
      }
      tulis(db);
    },
    async ambilNomor(kode, buat) {
      const db = baca();
      const id = Math.random().toString(36).slice(2) + Date.now().toString(36);
      const num = (db.counters[kode]?.last || 0) + 1;
      if (!db.classes[kode]?.buka) throw new Error("Antrian kelas ini sudah ditutup.");
      db.counters[kode] = { last: num, tiket: id };
      db.tickets[id] = buat(num);
      tulis(db);
      return { id, ...db.tickets[id] };
    },
    onAuth(cb) {
      kabariAuth = () => cb(guru());
      kabariAuth();
    },
    async masuk() {
      sessionStorage.setItem("guru-demo", "1");
      kabariAuth();
    },
    async keluar() {
      sessionStorage.removeItem("guru-demo");
      kabariAuth();
    },
  };
}

// ---------- backend Firestore ----------
function backendFirebase() {
  firebase.initializeApp(FIREBASE_CONFIG);
  const db = firebase.firestore();
  const auth = firebase.auth();
  const isi = (d) => ({ id: d.id, ...d.data() });
  return {
    demo: false,
    async getDoc(col, id) {
      const d = await db.collection(col).doc(id).get();
      return d.exists ? d.data() : null;
    },
    watchCol(col, cb, galat, saring) {
      const q = saring ? db.collection(col).where(saring[0], "==", saring[1]) : db.collection(col);
      return q.onSnapshot((s) => cb(s.docs.map(isi)), galat);
    },
    watchDoc: (col, id, cb, galat) =>
      db.collection(col).doc(id).onSnapshot((d) => cb(d.exists ? d.data() : null), galat),
    async commit(ops) {
      // Batas Firestore 500 operasi per batch.
      for (let i = 0; i < ops.length; i += 450) {
        const batch = db.batch();
        for (const { op, col, id, data } of ops.slice(i, i + 450)) {
          const ref = db.collection(col).doc(id);
          if (op === "delete") batch.delete(ref);
          else if (op === "gabung") batch.set(ref, data, { merge: true });
          else batch[op](ref, data);
        }
        await batch.commit();
      }
    },
    ambilNomor(kode, buat) {
      const tiket = db.collection("tickets").doc();
      const counter = db.collection("counters").doc(kode);
      return db.runTransaction(async (tx) => {
        const c = await tx.get(counter);
        const num = (c.exists ? c.data().last : 0) + 1;
        const data = buat(num);
        tx.set(counter, { last: num, tiket: tiket.id });
        tx.set(tiket, data);
        return { id: tiket.id, ...data };
      });
    },
    onAuth: (cb) => auth.onAuthStateChanged(cb),
    masuk: (email, password) => auth.signInWithEmailAndPassword(email, password),
    keluar: () => auth.signOut(),
  };
}

// ---------- aturan antrian ----------
function buatStore(b) {
  const ubahTiket = (t, data) => ({ op: "update", col: "tickets", id: t.id, data });
  const ubahKelas = (k, data) => ({ op: "update", col: "classes", id: k.kode, data });
  const rangkum = ({ nama, wali, ruang, buka }) => ({ nama, wali, ruang, buka });
  const opsDaftar = (isi) => ({ op: "gabung", col: "classes", id: "daftar", data: isi });
  const opsTambah = (data) => ({
    op: "set", col: "classes", id: data.kode, data: { ...data, buka: true, panggil: null, sampai: 0 },
  });
  const opsPanggil = (k, t) => {
    const at = Date.now();
    return [
      ubahTiket(t, { status: "dipanggil", calledAt: at }),
      ubahKelas(k, {
        panggil: { num: t.num, siswa: t.siswa, at, aktif: true },
        sampai: Math.max(k.sampai || 0, t.num),
      }),
    ];
  };
  return {
    ...b,
    ambil: (kode, siswa, pengambil) =>
      b.ambilNomor(kode, (num) => ({
        kode, num, siswa, pengambil, status: "menunggu", createdAt: Date.now(), calledAt: null, doneAt: null,
      })),
    panggil: (k, t) => b.commit(opsPanggil(k, t)),
    panggilUlang: (k) => b.commit([ubahKelas(k, { panggil: { ...k.panggil, at: Date.now(), aktif: true } })]),
    // Menutup nomor yang sedang dilayani, lalu langsung memanggil `berikut` bila ada.
    tutup: (k, t, status, berikut) =>
      b.commit([
        ubahTiket(t, { status, doneAt: status === "selesai" ? Date.now() : null }),
        ...(berikut ? opsPanggil(k, berikut) : [ubahKelas(k, { panggil: { ...k.panggil, aktif: false } })]),
      ]),
    kembalikan: (t) => b.commit([ubahTiket(t, { status: "menunggu", calledAt: null, doneAt: null })]),
    hapusTiket: (t) => b.commit([{ op: "delete", col: "tickets", id: t.id }]),
    tambahKelas: (data) =>
      b.commit([opsTambah(data), opsDaftar({ [data.kode]: rangkum({ ...data, buka: true }) })]),
    ubahKelas: (k, data) =>
      b.commit([ubahKelas(k, data), opsDaftar({ [k.kode]: rangkum({ ...k, ...data }) })]),
    // Menambah kelas yang belum ada, membetulkan ruang, dan mengisi wali yang masih kosong.
    // Wali yang sudah diubah guru tidak ditimpa. Aman diulang.
    isiDenah(kelas, denah, wali) {
      const terpakai = new Set(kelas.map((k) => k.kode));
      const ops = [], daftar = {};
      for (const [ruang, namaKelas] of Object.entries(denah))
        for (const nama of namaKelas) {
          const ada = kelas.find((k) => k.nama.toLowerCase() === nama.toLowerCase());
          const isi = { ruang, wali: ada?.wali || wali[nama] || "" };
          if (ada && ada.ruang === ruang && ada.wali === isi.wali) continue;
          const kode = ada ? ada.kode : kodeBaru(terpakai);
          terpakai.add(kode);
          ops.push(ada ? ubahKelas(ada, isi) : opsTambah({ kode, nama, ...isi }));
          daftar[kode] = rangkum(ada ? { ...ada, ...isi } : { nama, ...isi, buka: true });
        }
      return b.commit([...ops, opsDaftar(daftar)]);
    },
    reset: (k, tiket, hapusKelas = false) =>
      b.commit([
        ...tiket.map((t) => ({ op: "delete", col: "tickets", id: t.id })),
        { op: "delete", col: "counters", id: k.kode },
        ...(hapusKelas
          ? [{ op: "delete", col: "classes", id: k.kode }, opsDaftar({ [k.kode]: null })]
          : [ubahKelas(k, { panggil: null, sampai: 0 })]),
      ]),
  };
}

const store = buatStore(FIREBASE_CONFIG ? backendFirebase() : backendDemo());
if (store.demo) store.getDoc("classes", "daftar").then((d) => d || store.isiDenah([], DENAH, WALI));

document.querySelectorAll("[data-sekolah]").forEach((el) => {
  el.textContent = SEKOLAH;
  el.hidden = !SEKOLAH;
});
document.querySelectorAll("[data-demo]").forEach((el) => (el.hidden = !store.demo));

// ---------- mode terang / gelap ----------
function pasangTema(tema) {
  document.documentElement.dataset.tema = tema;
  document.querySelector('meta[name="theme-color"]').content = tema === "gelap" ? "#0a1430" : "#dce8fb";
}
pasangTema(document.documentElement.dataset.tema);
document.querySelectorAll("[data-tema]:not(html)").forEach((b) => {
  b.onclick = () => {
    const baru = document.documentElement.dataset.tema === "gelap" ? "terang" : "gelap";
    localStorage.setItem("tema", baru);
    pasangTema(baru);
  };
});
