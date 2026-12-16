# Antrian Ambil Rapot

Web antrian pengambilan rapot per kelas. HTML, CSS, dan JavaScript biasa, dengan Firebase sebagai database.

| Halaman | Untuk |
| --- | --- |
| `index.html` | Orang tua mengisi nama, memilih ruang lalu kelas, dan mendapat nomor yang statusnya berubah langsung di HP |
| `index.html#lihat` | Orang tua memilih ruang untuk melihat nomor yang sedang dilayani |
| `index.html?kios` | Satu tablet dipakai bergantian: tiket hilang dari layar setelah 20 detik |
| `poster.html` | Poster A4 berisi QR, siap cetak. QR saja ada di `qr.png` dan `qr.svg` |
| `layar.html` | TV atau proyektor: nomor yang dipanggil, suara, dan status semua kelas |
| `layar.html?ruang=Ruang 1` | Layar untuk satu ruang saja |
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
7. Masuk di `guru.html`, lalu buka **Atur kelas > Isi dari denah**. Isinya diambil dari `DENAH` dan `WALI` di `config.js`.

Nilai `firebaseConfig` memang boleh publik. Yang melindungi data adalah `firestore.rules`, jadi jangan lewati langkah 2.

## Setelah mengubah kode

Naikkan angka `?v=` pada `style.css` dan semua file `.js` di ketiga file HTML. Tanpa itu HP bisa memakai file lama sampai 10 menit.

## Saat acara

- Di `layar.html`, tekan **Nyalakan suara** sekali. Browser tidak mengizinkan suara sebelum ada klik.
- Setelah selesai, unduh rekap tiap kelas lalu tekan **Reset antrian kelas** supaya nama tidak terus tersimpan.

## Data yang bisa dilihat publik

Daftar kelas dan ruang, nomor terakhir, dan nama siswa yang terakhir dipanggil di tiap kelas. Daftar lengkap siswa dan pengambil rapot hanya bisa dibuka guru.
