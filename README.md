# Sambung Ayat (P'Nata)

Gim kuis sambung ayat Juz 'Amma untuk anak PAUD, TK, dan kelas 1–2 SD. 4 level, 10 soal per level, 15 surah.

## Cara publikasi di GitHub Pages
1. Buat repo baru, misalnya `sambung-ayat-game`.
2. Unggah **isi** folder ini (bukan folder luarnya) sehingga `index.html` berada di akar repo.
3. Settings → Pages → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
4. Alamat gim: `https://khusnajulidar.github.io/sambung-ayat-game/`

## Ikon P'Nata
Letakkan berkas ikon sebagai `assets/img/pnata-icon.png` (misalnya dari `PNata_Ikon_HQ_4x`, ubah ukuran ke sekitar 256 px). Jika berkas ini tidak ada, gim tetap jalan dan ikon otomatis disembunyikan.

## Offline
Berkas gim disimpan otomatis oleh `sw.js` setelah dibuka sekali dengan internet. Audio bacaan ayat (Mishary Alafasy dari everyayah.com) tetap membutuhkan internet. Tanpa internet, gim memakai suara Arab bawaan perangkat bila ada. Setiap kali mengubah berkas, naikkan `VERSION` di `sw.js` (misalnya `sambung-ayat-v2`).

## Mengubah soal
- `assets/data.js` → `SURAHS`: teks Arab dan latin tiap ayat (urut sesuai mushaf).
- `assets/data.js` → `LEVELS`: pasangan `[kunci surah, indeks ayat pertanyaan]`, mulai dari 0. Jawaban selalu ayat berikutnya.

Font (Fredoka, Scheherazade New) sudah disertakan di `assets/fonts` dan berlisensi SIL OFL.
