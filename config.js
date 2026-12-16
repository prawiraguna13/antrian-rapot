// Nama sekolah tampil di semua halaman. Logonya ada di logo.jpg.
const SEKOLAH = "SMKS Cyber Media";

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
  "Ruang 14": ["XII-MPLB-2", "XII-PG"],
};

// Wali kelas. Ikut terisi lewat tombol Isi dari denah.
const WALI = {
  "X-TJKT-1": "Kian Tangguh, S.Kom",
  "X-TJKT-2": "Pekik Muhammad Yasser, S.Pd",
  "X-TJKT-3": "Banu Salam, S.Pdi., S.Kom",
  "X-DKV-1": "Faisal Dwi Rahman, S.Pd",
  "X-DKV-2": "Abdurrosyid, S.Pd",
  "X-DKV-3": "Mita Julisatriani, S.Pd",
  "X-MPLB-1": "Haryanto Novdi P. TUA, ST",
  "X-MPLB-2": "Mauldia Sari Shah, S.Pd",
  "X-MPLB-3": "Siti Aisyah, M.Pd.",
  "X-PG": "Ananda Rizki Fadillah, S.Kom",
  "XI-TJKT-1": "Lilih Yudha Rini, M.Pd.",
  "XI-TJKT-2": "Nina Ruliana, S.Pd.",
  "XI-TJKT-3": "Tri Indah Oktaviani, S.Kom",
  "XI-DKV-1": "Wenny Pudiastuti, S.Si",
  "XI-DKV-2": "Muhamad Maulidin, S.Ds.",
  "XI-DKV-3": "Yan Mastur, S.Kom",
  "XI-MPLB-1": "Arie Dhimas Treelaksono, S.Pd",
  "XI-MPLB-2": "Ester Thalia Heidyani, S.Pd",
  "XI-PG": "Novanda Putri, S.Ds",
  "XII-TJKT-1": "Eka Sulistiawati, S.Pd",
  "XII-TJKT-2": "Marudin, S.Kom.",
  "XII-TJKT-3": "Rizki Mulya Maulidhan",
  "XII-DKV-1": "M. Farhan Septian",
  "XII-DKV-2": "Ahmad Mulyadi, S.Pd.",
  "XII-DKV-3": "Andriyan Saputra, S.Kom",
  "XII-MPLB-1": "Eka Suci Lestari, S.Pd",
  "XII-MPLB-2": "Afifa Iftamala, S.Pd",
  "XII-PG": "Nida Auliah, M.Hum",
};
