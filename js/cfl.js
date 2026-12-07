'use strict';
// Tugas 2 · Context-Free Language: materi, praktik, dan evaluasi.
const I=s=>({id:s,en:s});
const qn=(chapter,prompt,options,answer,explain)=>({chapter,prompt:I(prompt),options:options.map(I),answer,explain:I(explain)});

const CFL={
chapters:[
{key:"what",icon:"layers",formula:"G = (N, Σ, P, S)",time:6,lab:"classify",
 name:I("Apa itu CFL?"),title:I("Grammar bebas-konteks dan posisinya di hierarki Chomsky"),
 lead:I("Context-Free Language (CFL) adalah bahasa yang dapat dihasilkan oleh grammar bebas-konteks (CFG). Bab ini menjawab dua pertanyaan: apa itu CFL, dan di mana ia berada dalam klasifikasi Chomsky."),
 parts:[
  [I("Definisi: grammar dengan sisi kiri tunggal"),I("CFG adalah empat serangkai G = (N, Σ, P, S). N adalah himpunan nonterminal, Σ himpunan terminal, S ∈ N simbol awal, dan P himpunan aturan produksi berbentuk A → α. Sisi kiri A harus tepat satu nonterminal, sedangkan sisi kanan α boleh berupa deret nonterminal dan terminal apa pun, termasuk deret kosong. CFL adalah himpunan semua string terminal yang dapat diturunkan dari S."),"A → α,  A ∈ N,  α ∈ (N ∪ Σ)*"],
  [I("Contoh pertama: aⁿbⁿ"),I("Grammar S → aSb | ε menghasilkan ε, ab, aabb, aaabbb, dan seterusnya. Setiap kali aturan S → aSb dipakai, satu a ditambahkan di kiri dan satu b di kanan, sehingga jumlah keduanya selalu sama. Hitungan 'sama banyak' inilah yang tidak mampu diingat oleh mesin berstate berhingga."),"S ⇒ aSb ⇒ aaSbb ⇒ aabb"],
  [I("Mengapa disebut bebas-konteks"),I("Aturan A → γ boleh dipakai pada A di mana pun ia muncul, tanpa melihat simbol di kiri atau kanannya (konteks). Pada Tipe 1 dan Tipe 0, sisi kiri boleh berbentuk seperti aB → ab sehingga penulisan ulang bergantung pada tetangganya."),"αAβ ⇒ αγβ  jika  A → γ ∈ P"],
  [I("Posisi di hierarki Chomsky"),I("CFL adalah Tipe 2. Setiap bahasa regular (Tipe 3) adalah CFL, setiap CFL adalah context-sensitive (Tipe 1), dan setiap CSL adalah recursively enumerable (Tipe 0). Semua inklusi ini ketat: ada bahasa yang berada di satu tingkat tetapi tidak di tingkat di bawahnya."),"REG ⊊ CFL ⊊ CSL ⊊ RE"],
  [I("Apa yang bertambah dan apa yang hilang"),I("Dibanding regular, CFG menambah rekursi di tengah (S → aSb), sehingga bisa menjodohkan dua bagian string. Dibanding Tipe 1, CFG kehilangan kemampuan menjodohkan tiga bagian sekaligus: aⁿbⁿcⁿ bukan CFL meskipun aⁿbⁿ adalah CFL."),"aⁿbⁿ ∈ CFL ∖ REG,   aⁿbⁿcⁿ ∈ CSL ∖ CFL"]
 ],
 table:{head:["Tipe","Keluarga bahasa","Bentuk aturan","Mesin pengenal","Contoh bahasa"],rows:[["3","Regular","A → aB | a","Finite automaton","(ab)*"],["2","Context-free (CFL)","A → α","Pushdown automaton","aⁿbⁿ, palindrom"],["1","Context-sensitive","αAβ → αγβ, γ ≠ ε","Linear bounded automaton","aⁿbⁿcⁿ, ww"],["0","Recursively enumerable","α → β","Mesin Turing","A_TM"]]},
 check:I("Mengapa aⁿbⁿ termasuk Tipe 2 tetapi bukan Tipe 3?"),
 answer:I("Karena aⁿbⁿ dapat dihasilkan oleh S → aSb | ε yang bersisi kiri tunggal, tetapi tidak ada finite automaton yang bisa menghitung n tak terbatas dengan state berhingga.")},
{key:"why",icon:"branch",formula:"teks → token → pohon → makna",time:5,lab:"ambig",
 name:I("Mengapa CFL penting?"),title:I("Struktur bersarang ada di mana-mana"),
 lead:I("Hampir semua bahasa yang dibaca komputer, dari kode program sampai HTML, punya struktur bersarang. CFL adalah model paling sederhana yang mampu menangkapnya."),
 parts:[
  [I("Struktur bersarang tak terbatas"),I("Tanda kurung, blok if-else, tag HTML, dan objek JSON dapat bersarang sedalam apa pun. Untuk memeriksa bahwa setiap pembuka punya penutup yang cocok, kita perlu mengingat kedalaman saat ini, dan kedalaman itu tidak dibatasi. Mesin berstate berhingga tidak bisa melakukannya, sedangkan stack bisa."),"( ( ) ( ( ) ) )  ∈  Dyck"],
  [I("Dari teks menjadi pohon"),I("Grammar tidak hanya menjawab 'sah atau tidak'. Penurunannya menghasilkan parse tree yang menunjukkan struktur: bagian mana yang menjadi operan dan bagian mana operator. Kompiler, interpreter, dan pengolah bahasa alami bekerja pada pohon ini."),"string  ⇒  parse tree  ⇒  makna"],
  [I("Keanggotaan dapat diputuskan secara efisien"),I("Untuk CFG apa pun ada algoritma yang memutuskan apakah w ∈ L(G). CYK berjalan dalam waktu O(n³) setelah grammar diubah ke bentuk normal Chomsky. Untuk subkelas deterministik (LL dan LR) yang dipakai kompiler, waktunya linear."),"CYK: O(|w|³ · |G|),   LL/LR: O(|w|)"],
  [I("Sifat tertutup"),I("CFL tertutup terhadap gabungan, konkatenasi, dan bintang Kleene, sehingga grammar besar bisa dirakit dari grammar kecil. Namun CFL tidak tertutup terhadap irisan dan komplemen, sehingga dua aturan sintaks tidak bisa begitu saja digabung dengan AND."),"L₁ ∪ L₂, L₁L₂, L₁* ∈ CFL;   L₁ ∩ L₂ ∉ CFL (umumnya)"]
 ],
 check:I("Mengapa regex tidak cukup untuk memvalidasi tanda kurung bersarang?"),
 answer:I("Regex setara finite automaton yang hanya punya state berhingga, sedangkan kedalaman bersarang tidak terbatas dan harus diingat, misalnya dengan stack.")},
{key:"how",icon:"rewrite",formula:"E ⇒ E + T ⇒ … ⇒ a + a",time:7,lab:"derive",
 name:I("Bagaimana grammar bekerja"),title:I("Derivasi, pohon penurunan, dan ambiguitas"),
 lead:I("Satu grammar dapat dibaca sebagai resep: mulai dari S, ganti satu nonterminal pada satu waktu sampai hanya terminal yang tersisa."),
 parts:[
  [I("Derivasi leftmost"),I("Pada derivasi leftmost, setiap langkah menulis ulang nonterminal paling kiri. Dengan E → E+T | T, T → T*F | F, dan F → a, string a+a*a diturunkan lewat E ⇒ E+T ⇒ T+T ⇒ F+T ⇒ a+T ⇒ a+T*F ⇒ a+F*F ⇒ a+a*F ⇒ a+a*a. Derivasi rightmost memilih nonterminal paling kanan, dan keduanya menghasilkan string yang sama."),"E ⇒ E+T ⇒ T+T ⇒ … ⇒ a+a*a"],
  [I("Pohon penurunan"),I("Pohon penurunan menyimpan struktur tanpa urutan langkah. Akarnya S, simpul dalamnya nonterminal dengan anak sesuai sisi kanan aturan yang dipakai, dan daun yang dibaca dari kiri ke kanan membentuk string. Derivasi leftmost dan rightmost dari pohon yang sama berbeda urutan, tetapi pohonnya satu."),"yield(pohon) = w"],
  [I("Ambiguitas"),I("Grammar disebut ambigu jika ada string dengan dua pohon penurunan berbeda. E → E+E | E*E | a membuat a+a*a dapat dibaca sebagai (a+a)*a atau a+(a*a), dengan arti berbeda. Solusi umum adalah menambah tingkatan nonterminal (E, T, F) agar * mengikat lebih kuat daripada +."),"E → E+E | E*E | a   ⟹   2 pohon untuk a+a*a"],
  [I("Bentuk normal Chomsky"),I("Setiap CFG tanpa ε dapat diubah menjadi bentuk normal Chomsky (CNF), yaitu hanya aturan A → BC atau A → a. Bentuk ini membuat pohon penurunan biner dan menjadi dasar algoritma CYK, yang mengisi tabel substring dari yang terpendek."),"A → BC  |  A → a"]
 ],
 check:I("Apakah ambiguitas selalu bisa dihilangkan dengan menulis ulang grammar?"),
 answer:I("Tidak selalu. Ada CFL yang inheren ambigu, yaitu semua grammar-nya ambigu. Untuk bahasa pemrograman, ambiguitas biasanya diselesaikan dengan menulis ulang grammar atau menetapkan aturan prioritas.")},
{key:"pda",icon:"stack",formula:"δ(q, a, X) = {(p, γ)}",time:7,lab:"pda",
 name:I("Mesin logika: PDA"),title:I("Pushdown automaton: automaton dengan stack"),
 lead:I("Setiap CFL dikenali oleh sebuah pushdown automaton (PDA), dan setiap bahasa yang dikenali PDA adalah CFL. PDA adalah finite automaton yang ditambah satu stack."),
 parts:[
  [I("Apa itu PDA"),I("PDA adalah tujuh serangkai (Q, Σ, Γ, δ, q₀, Z₀, F): state, alfabet masukan, alfabet stack, fungsi transisi, state awal, simbol dasar stack, dan state penerima. Stack berperilaku LIFO: hanya simbol teratas yang dapat dibaca, ditambah (push), atau diambil (pop). Memori stack tak terbatas, tetapi aksesnya hanya dari ujung atas."),"M = (Q, Σ, Γ, δ, q₀, Z₀, F)"],
  [I("Cara kerja satu langkah"),I("Setiap langkah, PDA melihat tiga hal: state saat ini, simbol masukan berikutnya (atau ε), dan simbol teratas stack. Lalu ia berpindah state dan mengganti simbol teratas dengan deret simbol baru. String diterima bila seluruh masukan terbaca dan PDA berada di state penerima."),"(q, aw, Xβ) ⊢ (p, w, γβ)"],
  [I("Contoh: mengenali aⁿbⁿ"),I("Push satu A untuk setiap a. Ketika b pertama muncul, pop satu A per b. Jika masukan habis tepat saat hanya Z₀ tersisa di stack, jumlah a dan b sama, dan PDA pindah ke state penerima. Jika stack habis lebih dulu atau masih tersisa A, string ditolak. Coba sendiri di praktik PDA."),"(q₀,aabb,Z) ⊢ (q₀,abb,AZ) ⊢ (q₀,bb,AAZ) ⊢ (q₁,b,AZ) ⊢ (q₁,ε,Z) ⊢ (q₂,ε,Z)"],
  [I("Deterministik dan nondeterministik"),I("PDA nondeterministik (NPDA) setara dengan CFG. PDA deterministik (DPDA) lebih lemah: palindrom wwᴿ butuh menebak titik tengah, sehingga hanya NPDA yang mengenalinya. Parser LR yang dipakai kompiler adalah DPDA, itulah mengapa bahasa pemrograman dirancang agar deterministik."),"L(NPDA) = CFL,   L(DPDA) = DCFL ⊊ CFL"]
 ],
 table:{head:["State","Masukan","Teratas stack","State baru","Push"],rows:[["q₀","a","Z","q₀","AZ"],["q₀","a","A","q₀","AA"],["q₀","b","A","q₁","ε"],["q₁","b","A","q₁","ε"],["q₁","ε","Z","q₂","Z"]]},
 check:I("Mengapa PDA butuh stack, bukan hanya counter?"),
 answer:I("Counter cukup untuk aⁿbⁿ, tetapi struktur seperti palindrom atau tag HTML bersarang perlu mengingat urutan simbol, bukan hanya jumlahnya. Stack menyimpan urutan itu.")},
{key:"examples",icon:"list",formula:"S → (S)S | ε",time:6,lab:"cyk",
 name:I("Contoh-contoh"),title:I("Lima bahasa yang perlu dikenal"),
 lead:I("Contoh berikut menunjukkan variasi CFL, dari yang paling sederhana sampai pola yang dipakai bahasa pemrograman, ditambah dua contoh yang bukan CFL."),
 parts:[
  [I("aⁿbⁿ"),I("Grammar: S → aSb | ε. PDA: push per a, pop per b. Ini bahasa dasar untuk memahami penjodohan dua bagian."),"L = { aⁿbⁿ | n ≥ 0 }   ·   S → aSb | ε"],
  [I("Palindrom"),I("Grammar: S → aSa | bSb | a | b | ε. Setiap langkah menambah pasangan huruf yang sama di kedua ujung. PDA nondeterministik menebak titik tengah, lalu mencocokkan sisa string dengan isi stack secara terbalik."),"L = { w | w = wᴿ }   ·   S → aSa | bSb | a | b | ε"],
  [I("Tanda kurung seimbang"),I("Grammar: S → (S)S | ε. Setiap '(' dijodohkan dengan ')' yang menutup bagian dalamnya, lalu sisanya diurus S berikutnya. Bahasa ini disebut bahasa Dyck dan menjadi inti pemeriksaan kurung di editor kode."),"S → (S)S | ε"],
  [I("Ekspresi aritmetika"),I("Grammar: E → E+T | T, T → T*F | F, F → a | (E). Tiga tingkat nonterminal menjamin * mengikat lebih kuat daripada +, dan kurung membawa kembali ke E. Inilah bentuk dasar grammar ekspresi di hampir semua bahasa pemrograman."),"E → E+T | T ;  T → T*F | F ;  F → a | (E)"],
  [I("Yang bukan CFL"),I("aⁿbⁿcⁿ bukan CFL karena stack yang sudah dikosongkan untuk mencocokkan b dengan a tidak lagi bisa mencocokkan c. Bahasa ww (string diulang) juga bukan CFL, berbeda dengan wwᴿ. Pumping lemma untuk CFL dipakai untuk membuktikannya."),"aⁿbⁿcⁿ,  ww  ∉  CFL"]
 ],
 table:{head:["Bahasa","Grammar atau bukti","Pengenal"],rows:[["aⁿbⁿ","S → aSb | ε","DPDA"],["wwᴿ","S → aSa | bSb | ε","NPDA"],["Dyck (kurung seimbang)","S → (S)S | ε","DPDA"],["aⁿbⁿcⁿ","bukan CFL (pumping lemma)","LBA (CSL)"],["ww","bukan CFL (pumping lemma)","LBA (CSL)"]]},
 check:I("Mengapa wwᴿ adalah CFL tetapi ww bukan?"),
 answer:I("Pada wwᴿ paruh kedua dibaca terbalik, cocok dengan urutan pop stack (LIFO). Pada ww paruh kedua harus dibaca dalam urutan yang sama (FIFO), dan satu stack tidak bisa melakukannya.")}
],
questions:[
 qn(0,"Bentuk aturan produksi yang wajib pada grammar bebas-konteks adalah...",["Sisi kiri tepat satu nonterminal","Sisi kiri memuat minimal dua simbol","Sisi kanan harus berupa terminal","Sisi kanan tidak boleh kosong"],0,"Syarat bebas-konteks hanya pada sisi kiri: satu nonterminal A. Sisi kanan boleh berupa deret apa pun, termasuk ε."),
 qn(0,"Pada klasifikasi Chomsky, CFL berada di tingkat...",["Tipe 0","Tipe 1","Tipe 2","Tipe 3"],2,"Tipe 3 regular, Tipe 2 context-free, Tipe 1 context-sensitive, Tipe 0 unrestricted."),
 qn(0,"Pernyataan yang benar tentang hubungan regular dan CFL adalah...",["Setiap bahasa regular adalah CFL, tetapi tidak sebaliknya","Setiap CFL adalah regular","Keduanya tidak berhubungan","Regular dan CFL persis sama"],0,"REG ⊊ CFL. Misalnya aⁿbⁿ adalah CFL tetapi bukan regular."),
 qn(0,"Bahasa mana yang CFL tetapi bukan regular?",["(ab)*","a*b*","aⁿbⁿ, n ≥ 0","a⁺"],2,"aⁿbⁿ butuh mencocokkan jumlah a dan b, yang melampaui kemampuan finite automaton. Tiga pilihan lain regular."),
 qn(1,"Mengapa tanda kurung bersarang tidak bisa dicek oleh finite automaton?",["Karena alfabetnya terlalu besar","Karena kedalaman bersarang tak terbatas, sedangkan state hanya berhingga","Karena kurung bukan terminal","Karena finite automaton tidak bisa membaca ε"],1,"Kedalaman harus diingat. Dengan state berhingga, ada kedalaman yang melampaui jumlah state."),
 qn(1,"Komponen kompiler yang memakai CFG untuk membaca struktur program adalah...",["Lexer","Parser","Linker","Assembler"],1,"Lexer memakai pola regular untuk token. Parser memakai CFG untuk struktur bersarang."),
 qn(1,"Waktu algoritma CYK untuk memutuskan keanggotaan string sepanjang n adalah...",["O(n)","O(n log n)","O(n³)","O(2ⁿ)"],2,"CYK mengisi tabel substring dengan tiga perulangan bersarang (panjang, awal, titik potong): O(n³)."),
 qn(1,"Operasi yang menjaga hasilnya tetap CFL adalah...",["Gabungan dua CFL","Irisan dua CFL","Komplemen sebuah CFL","Irisan dan komplemen"],0,"CFL tertutup terhadap gabungan, konkatenasi, dan bintang. Irisan dan komplemen tidak menjamin hasil CFL."),
 qn(2,"Derivasi leftmost berarti...",["Selalu menulis ulang nonterminal paling kiri","Selalu menulis ulang nonterminal paling kanan","Memakai aturan terpendek lebih dulu","Hanya memakai aturan yang berujung terminal"],0,"Pada leftmost, tiap langkah memilih nonterminal paling kiri pada bentuk kalimat saat ini."),
 qn(2,"Dengan S → aSb | ab, berapa langkah derivasi untuk aaabbb?",["2","3","4","6"],1,"S ⇒ aSb ⇒ aaSbb ⇒ aaabbb: dua kali S → aSb lalu satu kali S → ab, jadi 3 langkah."),
 qn(2,"Grammar disebut ambigu jika...",["Memiliki lebih dari satu simbol awal","Ada string yang punya dua pohon penurunan berbeda","Memiliki aturan rekursif","Menghasilkan bahasa tak hingga"],1,"Ambiguitas adalah sifat grammar: satu string, lebih dari satu pohon penurunan."),
 qn(2,"Semua aturan pada bentuk normal Chomsky berbentuk...",["A → BC atau A → a","A → aB atau A → a","A → α dengan |α| ≥ 3","A → ε saja"],0,"CNF: sisi kanan dua nonterminal, atau satu terminal. Itu membuat pohon penurunan biner."),
 qn(3,"Memori tambahan yang dimiliki PDA dibanding finite automaton adalah...",["Pita dua arah","Stack","Antrian","Register acak"],1,"PDA adalah finite automaton ditambah satu stack."),
 qn(3,"Pada PDA untuk aⁿbⁿ, apa yang dilakukan ketika membaca b?",["Menambah satu A ke stack","Mengambil (pop) satu A dari stack","Mengosongkan seluruh stack","Tidak mengubah stack"],1,"Setiap b mencocokkan satu a yang sebelumnya disimpan sebagai A di stack."),
 qn(3,"String diterima PDA (penerimaan dengan state akhir) bila...",["Stack kosong di tengah masukan","Seluruh masukan terbaca dan PDA di state penerima","PDA berhenti di state mana pun","Stack berisi lebih dari satu simbol"],1,"Dua syarat: masukan habis dan state saat itu termasuk himpunan state penerima."),
 qn(3,"Mesin yang setara kekuatannya dengan CFG adalah...",["DFA","PDA nondeterministik","Linear bounded automaton","Mesin Turing"],1,"CFG dan NPDA mengenali kelas bahasa yang sama, yaitu CFL."),
 qn(4,"Grammar yang menghasilkan palindrom atas {a, b} adalah...",["S → aSb | ε","S → aS | bS | ε","S → aSa | bSb | a | b | ε","S → SS | ε"],2,"Setiap langkah menaruh huruf yang sama di kedua ujung, dengan a, b, atau ε sebagai pusat."),
 qn(4,"Bahasa mana yang bukan CFL?",["aⁿbⁿ","wwᴿ","Tanda kurung seimbang","aⁿbⁿcⁿ"],3,"aⁿbⁿcⁿ menuntut tiga bagian sama banyak. Satu stack hanya bisa mencocokkan dua."),
 qn(4,"Mana string yang dihasilkan S → (S)S | ε?",["(()","())(","(()())",")("],2,"(()()) = ( S ) S dengan S di dalam menghasilkan ()() dan S sisa ε. Pilihan lain tidak seimbang."),
 qn(4,"Pada E → E+T | T, T → T*F | F, F → a | (E), operator yang berprioritas lebih tinggi adalah...",["+, karena muncul lebih dulu","*, karena berada lebih dalam di pohon","Keduanya sama","Tergantung masukan"],1,"* dibentuk oleh T, yang lebih dekat ke daun, sehingga dikerjakan lebih dulu daripada +.")
],
labs:[]
};
