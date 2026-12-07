# Teori Bahasa Formal dan Automata — Muh Khairaan Khaalish S

Website tugas mata kuliah Teori Bahasa Formal dan Automata oleh **Muh Khairaan Khaalish S** (D121251041), Teknik Informatika, Universitas Hasanuddin.
Memuat tiga tugas dalam satu website. Setiap tugas punya Materi (bab demi bab), Studio praktik (interaktif), dan Evaluasi.

| Tugas | Topik | Materi | Praktik | Soal |
|---|---|---|---|---|
| 1 | Unrestricted Grammar (+ video Bengkel Bahasa 9:40) | 4 bab | 6 | 16 |
| 2 | Context-Free Language | 5 bab | 5 | 20 |
| 3 | Pemanfaatan Teori Bahasa Formal & Automata | 4 bab | 5 | 16 |

Alamat langsung: `#/home` (portal 3 tugas), `#/ug`, `#/cfl`, `#/apl`. Tiap tugas memiliki `/learn`, `/studio`, dan `/quiz`
(Tugas 1 memakai `#/learn`, `#/studio`, `#/quiz`; Tugas 2 dan 3 memakai awalan `#/cfl/…` dan `#/apl/…`).

## Menayangkan di GitHub Pages

1. Ekstrak ZIP, lalu unggah **isi** hasil ekstraksi ke repositori (menimpa file lama), sehingga `index.html`, `style.css`, `config.js`, `js/`, dan `assets/` berada di akar repositori. Sertakan `.nojekyll`.
2. Commit ke branch `main`. Di **Settings → Pages**: **Deploy from a branch**, branch **main**, folder **/(root)**.
3. Tunggu centang hijau pada commit, buka situs, lalu tekan Ctrl+Shift+R.

## Mengubah isi

- `config.js` — video Tugas 1, foto profil (`assets/foto-profil.jpg`), dan tautan GitHub, Instagram, LinkedIn.
- `js/data.js`, `js/questions.js`, `js/workshops.js` — Tugas 1.
- `js/cfl.js` (materi + soal) dan `js/cfl-labs.js` (praktik) — Tugas 2.
- `js/apl.js` (materi + soal) dan `js/apl-labs.js` (praktik) — Tugas 3.
- `js/topics.js` — portal, menu, dan halaman umum Tugas 2 dan 3. `style.css` — tampilan.

Menambah soal Tugas 2 atau 3: tambahkan baris `qn(nomorBab, "pertanyaan", ["A","B","C","D"], indeksJawabanBenar, "pembahasan")` pada daftar `questions` di `js/cfl.js` atau `js/apl.js`. Jumlah soal pada portal dan menu terhitung otomatis.

Teks materi Tugas 2 dan 3 ditulis dalam Bahasa Indonesia; antarmuka dapat diganti ke English.
Tema, penanda selesai, dan jawaban evaluasi disimpan lokal di browser pengunjung. Pencarian: Ctrl+K atau Cmd+K.
