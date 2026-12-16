# Antrian Ambil Rapot

Web antrian pengambilan rapot per kelas. HTML, CSS, dan JavaScript biasa, dengan Firebase sebagai database.

| Halaman | Untuk |
| --- | --- |
| `index.html` | Orang tua mengisi nama dan kelas, lalu mendapat nomor yang statusnya berubah langsung di HP |
| `index.html?kios` | Satu tablet dipakai bergantian: tiket hilang dari layar setelah 20 detik |
| `layar.html` | TV atau proyektor: nomor yang dipanggil, suara, dan status semua kelas |
| `layar.html?kelas=A` | Layar untuk satu kelas saja |
| `guru.html` | Guru memanggil, melewati, menyelesaikan, mengatur kelas, dan mengunduh rekap |

Selama `FIREBASE_CONFIG` di `config.js` bernilai `null`, web berjalan dalam mode demo. Data demo hanya ada di satu browser.

## Menghubungkan ke Firebase

Pakai project Firebase baru. Aturan di repo ini menggantikan semua aturan Firestore di project tersebut.

1. Buka [Firebase Console](https://console.firebase.google.com) dan buat project.
2. **Firestore Database**: buat database, buka tab **Rules**, tempel isi `firestore.rules`, lalu Publish.
3. **Authentication > Sign-in method**: aktifkan **Email/Password**.
4. **Authentication > Users**: tambahkan akun guru, lalu salin **User UID**-nya.
5. **Firestore > Data**: buat koleksi `teachers`. Document ID diisi User UID tadi, dengan satu field `nama` (string). Akun tanpa dokumen ini tidak bisa membuka data antrian.
6. **Project settings > Your apps**: tambah aplikasi web, lalu salin `firebaseConfig` ke `config.js`.
7. Masuk di `guru.html`, lalu isi daftar kelas lewat **Atur kelas**.

Nilai `firebaseConfig` memang boleh publik. Yang melindungi data adalah `firestore.rules`, jadi jangan lewati langkah 2.

## Saat acara

- Di `layar.html`, tekan **Nyalakan suara** sekali. Browser tidak mengizinkan suara sebelum ada klik.
- Setelah selesai, unduh rekap tiap kelas lalu tekan **Reset antrian kelas** supaya nama tidak terus tersimpan.

## Data yang bisa dilihat publik

Daftar kelas, nomor terakhir, dan nama siswa yang terakhir dipanggil di tiap kelas. Daftar lengkap siswa dan pengambil rapot hanya bisa dibuka guru.
