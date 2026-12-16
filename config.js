// Nama sekolah tampil di semua halaman. Boleh dikosongkan.
const SEKOLAH = "";

// Dari Firebase Console > Project settings > Your apps. Boleh publik: data dilindungi firestore.rules.
// Isi null untuk MODE DEMO: data hanya ada di browser ini.
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDOcQFDIYgfkqChn28IxQzNhMHBguZj_5k",
  authDomain: "antrian-rapot-9908a.firebaseapp.com",
  projectId: "antrian-rapot-9908a",
  storageBucket: "antrian-rapot-9908a.firebasestorage.app",
  messagingSenderId: "1081779013541",
  appId: "1:1081779013541:web:6321e3a36d4774f1a00a4c",
};

// Denah ruang bagi rapot. Di panel guru: Atur kelas > Isi dari denah.
const DENAH = {
  "Ruang 1": ["X-TJKT-1", "X-TJKT-2"],
  "Ruang 2": ["X-TJKT-3", "X-DKV-1"],
  "Ruang 3": ["X-DKV-2", "X-DKV-3"],
  "Ruang 4": ["X-MPLB-1", "X-MPLB-2"],
  "Ruang 5": ["X-MPLB-3", "X-PG"],
  "Ruang 6": ["XI-TJKT-1", "XI-TJKT-2"],
  "Ruang 7": ["XI-TJKT-3", "XI-DKV-1"],
  "Ruang 8": ["XI-DKV-2", "XI-DKV-3"],
  "Ruang 9": ["XI-MPLB-1", "XI-MPLB-2"],
  "Ruang 10": ["XI-PG", "XII-TJKT-1"],
  "Ruang 11": ["XII-TJKT-2", "XII-TJKT-3"],
  "Ruang 12": ["XII-DKV-1", "XII-DKV-2"],
  "Ruang 13": ["XII-DKV-3", "XII-MPLB-1"],
  "Ruang 14": ["XII-MPLB-2", "XII-PG"], // di denah tertulis XII-MPLB-1 lagi, dianggap salah ketik
};
