// ===== Konfigurasi website =====
// Video tugas (file MP4 lokal). Ganti file di assets/ lalu sesuaikan src dan duration.
// Untuk YouTube: provider:"youtube" dan isi youtube dengan URL atau ID video.
window.FILM = {
  provider: "local",
  src: "assets/video-tugas.mp4",
  youtube: "",
  title: { id: "Bengkel Bahasa", en: "The Language Workshop" },
  poster: "assets/poster.jpg",
  duration: "9:40",
  originalChapters: false
};

// Foto profil permanen: simpan file bernama foto-profil.jpg di folder assets/.
// Tombol "Unggah foto" di halaman Tentang hanya menyimpan foto di browser pengunjung itu sendiri.
window.PROFILE = { photo: "assets/foto-profil.jpg" };

// Tautan sosial (tampil di halaman Tentang dan footer).
window.SOCIAL = [
  { key: "github",    label: "GitHub",    handle: "kkhairaan",              url: "https://github.com/kkhairaan" },
  { key: "instagram", label: "Instagram", handle: "@kkhairaan_",            url: "https://www.instagram.com/kkhairaan_" },
  { key: "linkedin",  label: "LinkedIn",  handle: "Muh Khairaan Khaalish S", url: "https://www.linkedin.com/in/muh-khairaan-khaalish-s" }
];
