# Unrestricted Grammar — Muh Khairaan Khaalish S

Proyek mata kuliah Teori Bahasa Formal dan Automata oleh **Muh Khairaan Khaalish S** (D121251041), Teknik Informatika, Universitas Hasanuddin.
Tema visual mengikuti referensi merdekasiber.com (hitam, merah, pola heksagon). Struktur halaman tidak berubah: Beranda, Materi, Studio praktik, Evaluasi, Tentang proyek.

## Menayangkan di GitHub Pages

1. Ekstrak ZIP. Unggah **isi** hasil ekstraksi ke repositori GitHub, sehingga di tab Code langsung terlihat `index.html`, `style.css`, `config.js`, `js/`, dan `assets/`. Sertakan `.nojekyll`.
2. Commit ke branch `main`. Di **Settings → Pages → Build and deployment** pilih **Deploy from a branch**, branch **main**, folder **/(root)**, lalu **Save**.
3. Setelah publikasi selesai, buka tautan dari **Visit site**, putar video, dan coba satu praktik sebelum dikirim ke dosen.

Semua file di bawah 25 MB, jadi bisa diunggah lewat browser GitHub (Add file → Upload files). Video `assets/video-tugas.mp4` berukuran sekitar 12 MB.

## Foto profil

- Di halaman **Tentang proyek**, tombol **Unggah foto** langsung menampilkan foto (dipotong persegi). Foto ini hanya tersimpan di browser yang dipakai mengunggah.
- Agar foto tampil untuk **semua pengunjung** (termasuk dosen): setelah mengunggah, klik **Unduh foto-profil.jpg**, lalu simpan file itu di folder `assets/` repositori dengan nama persis `foto-profil.jpg`.

## Mengubah isi

- `config.js` — video (`src`, `duration`, `poster`), foto profil, dan tautan GitHub/Instagram/LinkedIn.
- Ganti video: letakkan MP4 baru di `assets/`, ubah `src` dan `duration` di `config.js`. Atau isi `provider: "youtube"` dan `youtube`.
- Ganti gambar sampul video: ganti `assets/poster.jpg`.
- `js/data.js` materi, `js/questions.js` soal, `js/engine.js` mesin simulasi, `style.css` tampilan.

Tema, bahasa, penanda selesai membaca, dan jawaban evaluasi disimpan lokal di browser pengunjung. Menu pencarian dapat dibuka dengan Ctrl+K atau Cmd+K.
