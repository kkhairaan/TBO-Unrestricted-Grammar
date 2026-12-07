'use strict';
// Tugas 3 · Pemanfaatan Teori Bahasa Formal & Automata: materi, praktik, dan evaluasi.
const APL={
chapters:[
{key:"map",icon:"layers",formula:"REG → regex · CFL → parser · TM → batas komputasi",time:5,lab:"match",
 name:I("Peta pemanfaatan"),title:I("Dari hierarki Chomsky ke dunia nyata"),
 lead:I("Teori bahasa formal bukan sekadar latihan di kertas. Setiap tingkat hierarki Chomsky berpasangan dengan alat yang dipakai praktisi setiap hari."),
 parts:[
  [I("Satu hierarki, banyak alat"),I("Bahasa regular berpasangan dengan regex dan lexer, CFL dengan parser, dan mesin Turing dengan analisis tentang apa yang bisa dan tidak bisa dihitung. Mengetahui tingkat suatu masalah membantu memilih alat yang cukup dan tidak berlebihan."),"REG → regex · CFL → parser · TM → batas komputasi"],
  [I("Di mana kita menemuinya sehari-hari"),I("Syntax highlighting di editor kode, kompiler dan interpreter, kolom isian yang memvalidasi NIM atau nomor telepon, mesin pencari dan filter, protokol jaringan, serta mesin virtual semuanya memakai konsep dari mata kuliah ini, sering tanpa disadari penggunanya."),"editor · kompiler · formulir · protokol · pencarian"],
  [I("Memilih model terkecil yang cukup"),I("Regex lebih cepat dan lebih mudah diaudit daripada parser penuh, tetapi tidak bisa membaca struktur bersarang. Parser mampu membaca struktur bersarang, tetapi tidak bisa menjawab pertanyaan seperti 'apakah program ini pasti berhenti?', yang tidak dapat diputuskan oleh algoritma umum mana pun."),"pilih model paling sederhana yang cukup untuk masalahnya"]
 ],
 table:{head:["Bidang","Kebutuhan","Alat dari teori"],rows:[["Kompiler","Memecah dan menyusun kode program","Finite automaton (lexer) + CFG/PDA (parser)"],["Validasi input","Format NIM, email, nomor telepon","Regex ≡ finite automaton"],["Dokumen bersarang","HTML, XML, JSON yang well-formed","CFG / PDA"],["Perangkat dan protokol","Urutan status mesin minuman, kunci, TCP","Finite state machine"],["Bahasa alami","Struktur kalimat","CFG dan parsing"],["Bioinformatika","Struktur sekunder RNA","CFG (algoritma mirip CYK)"],["Analisis program","Apakah program pasti berhenti","Mesin Turing, ketakdapatputusan"]]},
 check:I("Mengapa tidak memakai mesin Turing untuk semua masalah?"),
 answer:I("Model yang lebih kuat lebih sulit dianalisis dan diverifikasi. Untuk masalah yang cukup diselesaikan regex atau parser, model sederhana memberi jaminan: selalu berhenti, dapat dioptimalkan, dan mudah diaudit.")},
{key:"compiler",icon:"code",formula:"kode → token → pohon sintaks → makna",time:7,lab:"lexer",
 name:I("Compiler & interpreter"),title:I("Lexer memakai automata, parser memakai grammar"),
 lead:I("Kompiler adalah contoh paling lengkap pemanfaatan teori ini: dua tahap pertamanya langsung berasal dari bahasa regular dan bahasa bebas-konteks."),
 parts:[
  [I("Alur kompilasi"),I("Kompiler memproses kode sumber dalam beberapa tahap. Analisis leksikal (lexer) memecah teks menjadi token, analisis sintaks (parser) menyusun token menjadi pohon sintaks, analisis semantik memeriksa makna, lalu generator kode menghasilkan instruksi."),"kode → token → pohon sintaks → pemeriksaan makna → kode mesin"],
  [I("Lexer: bahasa regular"),I("Setiap jenis token (angka, pengenal, operator) adalah bahasa regular, sehingga dapat ditulis sebagai regex dan dijalankan sebagai finite automaton. Alat seperti Lex dan Flex membuat DFA dari daftar regex lalu membaca kode dalam satu lintasan."),"NUM = [0-9]+   ·   ID = [A-Za-z_][A-Za-z0-9_]*"],
  [I("Parser: CFG dan PDA"),I("Struktur program seperti ekspresi bersarang, blok, dan pemanggilan fungsi dideskripsikan dengan CFG. Parser LL dan LR pada dasarnya menjalankan PDA deterministik. Kurung yang tidak tertutup terdeteksi karena PDA tidak bisa melanjutkan atau berakhir dengan stack yang tidak kosong."),"ekspresi → ekspresi + suku | suku"],
  [I("Yang tidak ditangkap CFG"),I("Aturan seperti 'variabel harus dideklarasikan sebelum dipakai' bergantung pada konteks, mirip bahasa ww yang bukan CFL. Karena itu aturan tersebut tidak ditulis dalam grammar sintaks, melainkan diperiksa pada tahap analisis semantik dengan tabel simbol."),"deklarasi sebelum pemakaian ∉ CFL  →  analisis semantik"]
 ],
 table:{head:["Tahap","Model dari teori","Masukan → keluaran"],rows:[["Lexer","Finite automaton / regex","teks → token"],["Parser","CFG / PDA","token → pohon sintaks"],["Analisis semantik","Tabel simbol dan tipe","pohon → pohon beranotasi"],["Generator kode","Aturan penerjemahan","pohon → instruksi mesin"]]},
 check:I("Mengapa lexer dan parser dipisah?"),
 answer:I("Token cukup dikenali dengan model sederhana (regular) yang sangat cepat, sedangkan struktur bersarang memerlukan CFG. Memisahkannya membuat masing-masing lebih sederhana dan efisien.")},
{key:"regex",icon:"scan",formula:"Regex ≡ NFA ≡ DFA",time:6,lab:"regex",
 name:I("Regex, validasi & keamanan"),title:I("Pencocokan pola dan batasnya"),
 lead:I("Regex ada di hampir setiap bahasa pemrograman. Memahami bahwa regex setara finite automaton menjelaskan apa yang bisa dan tidak bisa ia lakukan."),
 parts:[
  [I("Regex dan finite automaton setara"),I("Teorema Kleene menyatakan bahwa bahasa yang dapat ditulis sebagai regex persis sama dengan bahasa yang dikenali finite automaton. Mesin regex dapat mengubah pola menjadi NFA lalu DFA, sehingga pencocokan berjalan dalam waktu linear terhadap panjang masukan."),"Regex ≡ NFA ≡ DFA  (bahasa regular)"],
  [I("Validasi format masukan"),I("Pola ^D\\d{9}$ menerima NIM seperti D121251041: huruf D diikuti tepat sembilan angka. Pola serupa dipakai untuk nomor telepon, kode pos, dan kode produk. Karena formatnya regular, regex adalah alat yang tepat untuk lapisan validasi pertama."),"^D\\d{9}$  ∋  D121251041"],
  [I("Batas regex"),I("Regex tidak bisa memeriksa tanda kurung seimbang atau tag HTML bersarang, karena itu bukan bahasa regular. Usaha menambal regex untuk HTML hanya bekerja pada kedalaman tertentu dan gagal pada masukan yang sengaja dibuat lebih dalam. Untuk struktur bersarang, gunakan parser."),"{ (ⁿ )ⁿ | n ≥ 0 }  ∉  REG"],
  [I("Keamanan: LangSec dan ReDoS"),I("Prinsip keamanan berbasis bahasa (LangSec) menyatakan bahwa masukan harus di-parse oleh pengenal yang menerima tepat bahasa yang dimaksud sebelum diproses. Mesin regex berbasis backtracking dapat memakan waktu eksponensial untuk pola ambigu seperti (a+)+$ pada masukan tertentu (ReDoS), sehingga pola yang tidak aman dapat dipakai menjatuhkan layanan."),"(a+)+$  →  backtracking eksponensial"]
 ],
 table:{head:["Pola","Contoh diterima","Contoh ditolak"],rows:[["^D\\d{9}$ (NIM)","D121251041","d121251041, D12125104"],["^(\\+62|0)8\\d{8,11}$ (HP)","081234567890","0712345678"],["^[A-Z]{2}-\\d{4}$ (kode)","AB-1234","ab-1234, AB-12345"]]},
 check:I("Mengapa kurung seimbang tidak bisa ditulis sebagai regex murni?"),
 answer:I("Bahasa kurung seimbang bukan bahasa regular. Finite automaton tidak bisa mengingat kedalaman bersarang yang tak terbatas, sehingga diperlukan stack (CFG/PDA).")},
{key:"fsm",icon:"tape",formula:"M = (Q, Σ, δ, q₀, F)",time:6,lab:"fsm",
 name:I("Mesin status & pemodelan"),title:I("Memodelkan perangkat, protokol, dokumen, dan bahasa alami"),
 lead:I("Finite state machine adalah alat pemodelan yang sangat praktis: dari mesin minuman sampai protokol jaringan, dan dari dokumen bersarang sampai struktur RNA."),
 parts:[
  [I("Finite state machine pada perangkat"),I("Mesin minuman, kunci kode, lampu lalu lintas, dan gerbang tiket adalah finite state machine. Ada sejumlah state berhingga, masukan menggerakkan perpindahan state, dan sebagian state menandai keadaan siap atau terbuka. Tabel transisi menjelaskan perilaku sistem secara lengkap dan tidak ambigu."),"M = (Q, Σ, δ, q₀, F)"],
  [I("Protokol dan verifikasi model"),I("Protokol jaringan seperti jabat tangan tiga arah TCP (SYN, SYN-ACK, ACK) dimodelkan sebagai mesin status. Model checking menelusuri seluruh state yang dapat dicapai untuk memeriksa sifat seperti 'tidak pernah ada dua lampu hijau bersamaan'. Karena state berhingga, penelusuran selalu berakhir."),"semua state terjangkau  ⊨  sifat keselamatan"],
  [I("Dokumen bersarang: HTML, XML, JSON"),I("Dokumen well-formed dideskripsikan dengan CFG, yaitu setiap tag pembuka punya penutup yang cocok, dan pemeriksa XML atau JSON bekerja sebagai PDA. Itulah sebabnya validasi dokumen memakai parser, sementara pemeriksaan satu atribut cukup memakai regex."),"<a><b></b></a>  ∈  XML well-formed"],
  [I("Bahasa alami dan biologi"),I("Dalam pemrosesan bahasa alami, CFG dipakai menguraikan kalimat menjadi frasa (kalimat → subjek predikat objek), dengan versi probabilistik untuk menangani pengecualian bahasa manusia. Dalam bioinformatika, struktur sekunder RNA yang berpasangan secara bersarang dimodelkan dengan CFG, dan algoritma mirip CYK dipakai untuk memprediksinya."),"K → S P O   ·   RNA: S → aSu | uSa | gSc | cSg | SS | ε"]
 ],
 table:{head:["Sistem","State","Masukan"],rows:[["Mesin minuman","Rp0, Rp1000, Siap","koin 1000, koin 2000, batal"],["Kunci kode","L0 sampai L3 (terbuka)","tombol 1, 2, 3"],["Lampu lalu lintas","Merah, Hijau, Kuning","timer, darurat"],["TCP (disederhanakan)","CLOSED, SYN_SENT, ESTABLISHED","SYN, SYN-ACK, ACK"]]},
 check:I("Mengapa model checking aman dijalankan pada finite state machine?"),
 answer:I("Karena jumlah state berhingga, penelusuran semua state terjangkau pasti berakhir, sehingga suatu sifat dapat dibuktikan atau dicari contoh penyangkalnya.")}
],
questions:[
 qn(0,"Alat dari teori yang paling tepat untuk memvalidasi format NIM adalah...",["Regex (finite automaton)","Mesin Turing","Grammar tak terbatas","PDA dengan dua stack"],0,"Format NIM adalah bahasa regular: huruf D diikuti tepat sembilan angka."),
 qn(0,"Tugas mana yang membutuhkan lebih dari finite automaton?",["Memeriksa string berakhir .pdf","Mengenali kata kunci if","Memeriksa tag HTML bersarang sedalam sembarang","Memeriksa format kode pos"],2,"Kedalaman bersarang tak terbatas membutuhkan stack, yaitu CFG atau PDA."),
 qn(0,"Mengapa pertanyaan 'apakah program ini pasti berhenti?' tidak dapat dijawab algoritma umum?",["Karena komputer terlalu lambat","Karena masalah berhenti tidak dapat diputuskan","Karena memori tidak cukup","Karena program selalu berhenti"],1,"Masalah berhenti (halting problem) tidak dapat diputuskan oleh algoritma umum mana pun, bukti klasik dari teori mesin Turing."),
 qn(0,"Prinsip memilih model yang baik adalah...",["Selalu pakai model terkuat","Pilih model paling sederhana yang cukup untuk masalahnya","Selalu pakai regex","Hindari model formal"],1,"Model sederhana lebih cepat, mudah diaudit, dan dijamin berhenti."),
 qn(1,"Tahap pertama kompilasi yang memecah teks menjadi token adalah...",["Analisis sintaks","Analisis leksikal (lexer)","Analisis semantik","Generator kode"],1,"Lexer membaca karakter dan menghasilkan token seperti ID, NUM, dan OP."),
 qn(1,"Lexer biasanya dimodelkan dengan...",["Finite automaton atau regex","Mesin Turing","Pushdown automaton","Grammar Tipe 0"],0,"Setiap jenis token adalah bahasa regular."),
 qn(1,"Parser memakai model...",["Regex","CFG dan PDA","Finite automaton saja","Tabel hash"],1,"Struktur bersarang pada program dideskripsikan dengan CFG dan dikenali PDA."),
 qn(1,"Mengapa 'variabel harus dideklarasikan sebelum dipakai' tidak ditulis dalam CFG sintaks?",["Karena terlalu mudah","Karena aturan itu bergantung konteks dan bukan CFL, sehingga diperiksa saat analisis semantik","Karena kompiler tidak mengenal variabel","Karena regex sudah cukup"],1,"Aturan itu mirip bahasa ww yang bukan CFL, maka dicek dengan tabel simbol."),
 qn(2,"Bahasa yang dikenali regex setara dengan bahasa yang dikenali...",["Finite automaton","Pushdown automaton","Mesin Turing saja","Linear bounded automaton saja"],0,"Teorema Kleene: regex ≡ NFA ≡ DFA."),
 qn(2,"Pola ^D\\d{9}$ menerima string...",["D12125104","d121251041","D121251041","D1212510412"],2,"Huruf D besar diikuti tepat sembilan angka. Pilihan lain kurang angka, huruf kecil, atau kelebihan angka."),
 qn(2,"Hal yang tidak dapat dilakukan regex murni adalah...",["Memeriksa format telepon","Memeriksa kurung seimbang","Mencari kata kunci","Memeriksa ekstensi file"],1,"Kurung seimbang bukan bahasa regular."),
 qn(2,"ReDoS terjadi karena...",["Regex terlalu pendek","Backtracking eksponensial pada pola ambigu untuk masukan tertentu","Server kehabisan listrik","Regex tidak bisa dijalankan"],1,"Pola seperti (a+)+$ memaksa mesin backtracking mencoba sangat banyak kemungkinan."),
 qn(3,"Ciri utama finite state machine adalah...",["Memiliki stack tak terbatas","Memiliki sejumlah state berhingga","Memiliki pita tak terbatas","Tidak memiliki state awal"],1,"State berhingga membuat perilakunya mudah dianalisis."),
 qn(3,"Mesin minuman: dari Rp0 diberi koin 1000 lalu koin 1000. State akhirnya adalah...",["Rp0","Rp1000","Siap (Rp2000)","Batal"],2,"Rp0 → Rp1000 → Siap. Coba sendiri di praktik Mesin status."),
 qn(3,"Model checking pada finite state machine dilakukan dengan...",["Menjalankan satu kali uji","Menelusuri semua state yang dapat dicapai untuk memeriksa suatu sifat","Menghapus state yang jarang dipakai","Menambah state baru"],1,"Karena state berhingga, semua keadaan yang terjangkau dapat diperiksa."),
 qn(3,"Struktur sekunder RNA yang berpasangan secara bersarang dimodelkan dengan...",["Regex","CFG","Tabel hash","Finite automaton tanpa stack"],1,"Pasangan basa bersarang adalah struktur bebas-konteks.")
],
labs:[]
};
