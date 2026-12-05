const scenes = [
  {
    "at": 0,
    "name": {
      "id": "Pesan dari mesin tiket",
      "en": "A message from the ticket machine"
    },
    "body": [
      {
        "id": "Rani punya dua tiket. Yang satu diterima, yang satu gagal.",
        "en": "Rani has two tickets. One passes and the other fails."
      },
      {
        "id": "Coba cari bedanya. Tiket kedua kehilangan satu c. Tapi bagaimana mesin menyadarinya?",
        "en": "Look closely. The second ticket is missing a c. How does the machine notice?"
      },
      {
        "id": "Kita akan membuat tiket dengan aturan grammar, lalu membacanya dengan mesin Turing.",
        "en": "We will print tickets with grammar rules, then read them with a Turing machine."
      }
    ]
  },
  {
    "at": 20,
    "name": {
      "id": "Empat kotak Chomsky",
      "en": "Four Chomsky boxes"
    },
    "body": [
      {
        "id": "Bayangkan empat kotak bahasa yang muat satu di dalam yang lain.",
        "en": "Imagine four boxes of languages nested inside one another."
      },
      {
        "id": "Dari yang paling dalam, ada reguler, bebas konteks, lalu peka konteks.",
        "en": "From the inside out: regular, context-free and context-sensitive."
      },
      {
        "id": "Kotak terluarnya Tipe nol. Semua bahasa di tiga kotak tadi ikut termuat.",
        "en": "Type 0 is the outer box. It includes the languages in all three inner boxes."
      }
    ]
  },
  {
    "at": 38,
    "name": {
      "id": "Empat bagian sebuah grammar",
      "en": "Four parts of a grammar"
    },
    "body": [
      {
        "id": "Grammar punya empat komponen. V berisi nonterminal, T berisi terminal, P berisi aturan.",
        "en": "A grammar has four components. V holds nonterminals, T holds terminals and P holds rules."
      },
      {
        "id": "Komponen terakhir adalah S. Dari satu simbol inilah kita mulai mencetak tiket.",
        "en": "The last component is S, the symbol from which we begin printing."
      },
      {
        "id": "Ruas kiri aturan Tipe nol harus memuat nonterminal. Ruas kanannya boleh kosong.",
        "en": "In our convention, a Type 0 rule needs a nonterminal on the left. Its right side may be empty."
      }
    ]
  },
  {
    "at": 58,
    "name": {
      "id": "Apa yang berubah dari Tipe 3 ke 0?",
      "en": "What changes from Type 3 to 0?"
    },
    "body": [
      {
        "id": "Tipe tiga memakai aturan linear, misalnya linear kanan. Pengenalnya automata berhingga.",
        "en": "Type 3 uses linear rules, such as right-linear rules. A finite automaton recognizes its languages."
      },
      {
        "id": "Di Tipe dua, ruas kirinya satu nonterminal. Pengenalnya bisa memakai tumpukan.",
        "en": "Type 2 has one nonterminal on the left. Its recognizer can use a stack."
      },
      {
        "id": "Tipe satu memakai aturan tak memendek, dengan pengecualian khusus untuk epsilon. Ruang pitanya terbatas linear.",
        "en": "Type 1 uses noncontracting rules with a special exception for epsilon. Its machine uses linear tape space."
      },
      {
        "id": "Tipe nol mengizinkan aturan yang memendek. Untuk mengenalinya, kita punya mesin Turing.",
        "en": "Type 0 allows shrinking rules. Its language recognizer is a Turing machine."
      }
    ]
  },
  {
    "at": 84,
    "name": {
      "id": "Resep tiket tiga warna",
      "en": "A recipe for three blocks"
    },
    "body": [
      {
        "id": "Tiket kita berisi blok a, lalu b, lalu c, dengan jumlah sama.",
        "en": "Our ticket has equal numbers of a, b and c, in that order."
      },
      {
        "id": "Setiap kali S dikembangkan, muncul satu a dan sepasang penanda B dan C.",
        "en": "Each expansion of S adds an a and a pair of markers B and C."
      },
      {
        "id": "Untuk berhenti, ubah S menjadi D. Pasangan a dan D menyusut menjadi a.",
        "en": "To stop, turn S into D. The adjacent a and D shrink to a."
      }
    ]
  },
  {
    "at": 100,
    "name": {
      "id": "Cetak dua putaran",
      "en": "Print two rounds"
    },
    "body": [
      {
        "id": "Cetak sekali. S menjadi a kecil, S, B, dan C.",
        "en": "Print once: S becomes a, S, B and C."
      },
      {
        "id": "Cetak lagi di posisi S. Kini ada dua a dan empat penanda.",
        "en": "Expand S again. There are now two a symbols and four markers."
      },
      {
        "id": "Ganti S dengan D, lalu hapus D menggunakan tetangga a di sebelah kirinya.",
        "en": "Replace S with D, then erase D using the a to its left."
      },
      {
        "id": "Tukar C dan B yang bersisian di tengah. Kini kedua B mendahului kedua C.",
        "en": "Swap the adjacent C and B in the middle. Both Bs now precede both Cs."
      }
    ]
  },
  {
    "at": 124,
    "name": {
      "id": "Selesaikan tiket",
      "en": "Finish the ticket"
    },
    "body": [
      {
        "id": "Di batas blok, a kecil membantu mengubah B pertama menjadi b kecil.",
        "en": "At the block boundary, a changes the first B into b."
      },
      {
        "id": "Huruf b yang baru itu membantu mengubah B berikutnya.",
        "en": "That new b helps convert the next B."
      },
      {
        "id": "Sekarang b membantu mengubah C pertama, lalu c membantu mengubah C terakhir.",
        "en": "Now b converts the first C, and c converts the final C."
      },
      {
        "id": "Tiketnya jadi. Dua a, dua b, dua c. Semua simbol sudah terminal.",
        "en": "The ticket is ready: two a symbols, two b symbols and two c symbols. All are terminals."
      }
    ]
  },
  {
    "at": 146,
    "name": {
      "id": "Dari membuat ke memeriksa",
      "en": "From printing to checking"
    },
    "body": [
      {
        "id": "Tadi kita membuat kata. Sekarang kita ingin memeriksa kata yang sudah tersedia.",
        "en": "We have generated a word. Now we want to check an existing word."
      },
      {
        "id": "Mesin Turing punya pita, kepala baca- tulis, dan keadaan yang menyimpan tugas saat ini.",
        "en": "A Turing machine has a tape, a read/write head and a state that records its current task."
      },
      {
        "id": "Saat mencari b dan menemukan b, misalnya, tulis Y, bergerak ke kanan, lalu cari c.",
        "en": "When looking for b and reading b, write Y, move right and start looking for c."
      }
    ]
  },
  {
    "at": 165,
    "name": {
      "id": "Mesin memeriksa tiket pertama",
      "en": "Checking the first ticket"
    },
    "body": [
      {
        "id": "Periksa dulu apakah ada tiga blok berurutan. Kalau benar, kembali ke kiri.",
        "en": "First check that there are three ordered blocks. If so, return left."
      },
      {
        "id": "Tandai satu a dengan X. Kepala bergerak mencari b pertama yang belum ditandai.",
        "en": "Mark an a with X. Move the head to the first unmarked b."
      },
      {
        "id": "Tulis Y di atas b itu. Cari c pertama dan ganti dengan Z.",
        "en": "Write Y over b. Find the first unmarked c and replace it with Z."
      },
      {
        "id": "Satu set selesai. Cocokkan isi pita dengan gambar, lalu kembali ke tepi kiri.",
        "en": "One set is complete. Compare the tape with the picture and return to the left edge."
      }
    ]
  },
  {
    "at": 189,
    "name": {
      "id": "Tiket lolos dan tiket gagal",
      "en": "One passes, one fails"
    },
    "body": [
      {
        "id": "Ulangi. Kepala melewati tanda lama dan menemukan pasangan untuk a kedua.",
        "en": "Repeat. The head skips old marks to find partners for the second a."
      },
      {
        "id": "Yang tersisa hanya tanda. Mesin menerima tiket pertama.",
        "en": "Only marks remain. The machine accepts the first ticket."
      },
      {
        "id": "Untuk tiket kedua, putaran pertama masih berjalan lancar. Bagaimana nasib putaran berikutnya?",
        "en": "The first round also succeeds on the second ticket. What happens next?"
      },
      {
        "id": "Saat mencari c kedua, kepala mencapai sel kosong. Di sini mesin menolak.",
        "en": "While seeking a second c, the head meets a blank. The machine rejects."
      }
    ]
  },
  {
    "at": 213,
    "name": {
      "id": "Mengenali dan memutuskan",
      "en": "Recognizing and deciding"
    },
    "body": [
      {
        "id": "Bahasa yang dihasilkan grammar Tipe nol persis bahasa yang dikenali mesin Turing. Namanya recursively enumerable.",
        "en": "Type 0 grammars generate exactly the languages Turing machines recognize: the recursively enumerable languages."
      },
      {
        "id": "Pengenal menerima setiap kata anggota. Untuk kata di luarnya, ia boleh menolak atau terus berjalan.",
        "en": "A recognizer accepts each member. For nonmembers it may reject or keep running."
      },
      {
        "id": "Pemutus selalu berhenti memberi keputusan. Kalau sebuah mesin berjalan lama, kapan kita bisa yakin ia tak akan berhenti?",
        "en": "A decider always halts with an answer. Can we tell that a long-running machine will never halt?"
      },
      {
        "id": "Itulah masalah berhenti. Tidak ada algoritma yang selalu selesai dan menjawab benar untuk semua pasangan mesin dan masukan.",
        "en": "This is the halting problem. No algorithm always halts and answers correctly for every machine–input pair."
      }
    ]
  },
  {
    "at": 246,
    "name": {
      "id": "Tebak tiket terakhir",
      "en": "Predict the last ticket"
    },
    "body": [
      {
        "id": "Coba tiket dengan tiga a, tiga b, dan dua c. Pada putaran berapa masalahnya muncul?",
        "en": "Try three a symbols, three b symbols and two c symbols. In which round does the check fail?"
      },
      {
        "id": "Putaran ketiga. Urutannya benar, tetapi pasangan c terakhir tidak ada.",
        "en": "The third. The blocks are in order but the final c is missing."
      },
      {
        "id": "Grammar menghasilkan kata. Mesin mengenali anggotanya. Begitulah aturan sederhana memberi makna pada selembar tiket.",
        "en": "A grammar generates words. A machine recognizes members. That is how rules give a ticket its meaning."
      }
    ]
  }
];
const captions = [[0.08, 5.809, {"id": "Rani punya dua tiket. Yang satu diterima, yang satu gagal.", "en": "Rani has two tickets. One passes and the other fails."}], [5.989, 12.627, {"id": "Coba cari bedanya. Tiket kedua kehilangan satu c. Tapi bagaimana mesin menyadarinya?", "en": "Look closely. The second ticket is missing a c. How does the machine notice?"}], [12.807, 19.9, {"id": "Kita akan membuat tiket dengan aturan grammar, lalu membacanya dengan mesin Turing.", "en": "We will print tickets with grammar rules, then read them with a Turing machine."}], [20.08, 25.9, {"id": "Bayangkan empat kotak bahasa yang muat satu di dalam yang lain.", "en": "Imagine four boxes of languages nested inside one another."}], [26.08, 31.9, {"id": "Dari yang paling dalam, ada reguler, bebas konteks, lalu peka konteks.", "en": "From the inside out: regular, context-free and context-sensitive."}], [32.08, 37.9, {"id": "Kotak terluarnya Tipe nol. Semua bahasa di tiga kotak tadi ikut termuat.", "en": "Type 0 is the outer box. It includes the languages in all three inner boxes."}], [38.08, 44.567, {"id": "Grammar punya empat komponen. V berisi nonterminal, T berisi terminal, P berisi aturan.", "en": "A grammar has four components. V holds nonterminals, T holds terminals and P holds rules."}], [44.747, 51.233, {"id": "Komponen terakhir adalah S. Dari satu simbol inilah kita mulai mencetak tiket.", "en": "The last component is S, the symbol from which we begin printing."}], [51.413, 57.9, {"id": "Ruas kiri aturan Tipe nol harus memuat nonterminal. Ruas kanannya boleh kosong.", "en": "In our convention, a Type 0 rule needs a nonterminal on the left. Its right side may be empty."}], [58.08, 64.176, {"id": "Tipe tiga memakai aturan linear, misalnya linear kanan. Pengenalnya automata berhingga.", "en": "Type 3 uses linear rules, such as right-linear rules. A finite automaton recognizes its languages."}], [64.356, 70.452, {"id": "Di Tipe dua, ruas kirinya satu nonterminal. Pengenalnya bisa memakai tumpukan.", "en": "Type 2 has one nonterminal on the left. Its recognizer can use a stack."}], [70.632, 77.176, {"id": "Tipe satu memakai aturan tak memendek, dengan pengecualian khusus untuk epsilon. Ruang pitanya terbatas linear.", "en": "Type 1 uses noncontracting rules with a special exception for epsilon. Its machine uses linear tape space."}], [77.356, 83.9, {"id": "Tipe nol mengizinkan aturan yang memendek. Untuk mengenalinya, kita punya mesin Turing.", "en": "Type 0 allows shrinking rules. Its language recognizer is a Turing machine."}], [84.08, 89.006, {"id": "Tiket kita berisi blok a, lalu b, lalu c, dengan jumlah sama.", "en": "Our ticket has equal numbers of a, b and c, in that order."}], [89.186, 94.453, {"id": "Setiap kali S dikembangkan, muncul satu a dan sepasang penanda B dan C.", "en": "Each expansion of S adds an a and a pair of markers B and C."}], [94.633, 99.9, {"id": "Untuk berhenti, ubah S menjadi D. Pasangan a dan D menyusut menjadi a.", "en": "To stop, turn S into D. The adjacent a and D shrink to a."}], [100.08, 105.693, {"id": "Cetak sekali. S menjadi a kecil, S, B, dan C.", "en": "Print once: S becomes a, S, B and C."}], [105.873, 111.9, {"id": "Cetak lagi di posisi S. Kini ada dua a dan empat penanda.", "en": "Expand S again. There are now two a symbols and four markers."}], [112.08, 117.693, {"id": "Ganti S dengan D, lalu hapus D menggunakan tetangga a di sebelah kirinya.", "en": "Replace S with D, then erase D using the a to its left."}], [117.873, 123.9, {"id": "Tukar C dan B yang bersisian di tengah. Kini kedua B mendahului kedua C.", "en": "Swap the adjacent C and B in the middle. Both Bs now precede both Cs."}], [124.08, 129.4, {"id": "Di batas blok, a kecil membantu mengubah B pertama menjadi b kecil.", "en": "At the block boundary, a changes the first B into b."}], [129.58, 134.9, {"id": "Huruf b yang baru itu membantu mengubah B berikutnya.", "en": "That new b helps convert the next B."}], [135.08, 140.4, {"id": "Sekarang b membantu mengubah C pertama, lalu c membantu mengubah C terakhir.", "en": "Now b converts the first C, and c converts the final C."}], [140.58, 145.9, {"id": "Tiketnya jadi. Dua a, dua b, dua c. Semua simbol sudah terminal.", "en": "The ticket is ready: two a symbols, two b symbols and two c symbols. All are terminals."}], [146.08, 152.086, {"id": "Tadi kita membuat kata. Sekarang kita ingin memeriksa kata yang sudah tersedia.", "en": "We have generated a word. Now we want to check an existing word."}], [152.266, 158.272, {"id": "Mesin Turing punya pita, kepala baca- tulis, dan keadaan yang menyimpan tugas saat ini.", "en": "A Turing machine has a tape, a read/write head and a state that records its current task."}], [158.452, 164.9, {"id": "Saat mencari b dan menemukan b, misalnya, tulis Y, bergerak ke kanan, lalu cari c.", "en": "When looking for b and reading b, write Y, move right and start looking for c."}], [165.08, 171.122, {"id": "Periksa dulu apakah ada tiga blok berurutan. Kalau benar, kembali ke kiri.", "en": "First check that there are three ordered blocks. If so, return left."}], [171.302, 176.9, {"id": "Tandai satu a dengan X. Kepala bergerak mencari b pertama yang belum ditandai.", "en": "Mark an a with X. Move the head to the first unmarked b."}], [177.08, 183.122, {"id": "Tulis Y di atas b itu. Cari c pertama dan ganti dengan Z.", "en": "Write Y over b. Find the first unmarked c and replace it with Z."}], [183.302, 188.9, {"id": "Satu set selesai. Cocokkan isi pita dengan gambar, lalu kembali ke tepi kiri.", "en": "One set is complete. Compare the tape with the picture and return to the left edge."}], [189.08, 194.995, {"id": "Ulangi. Kepala melewati tanda lama dan menemukan pasangan untuk a kedua.", "en": "Repeat. The head skips old marks to find partners for the second a."}], [195.175, 200.71, {"id": "Yang tersisa hanya tanda. Mesin menerima tiket pertama.", "en": "Only marks remain. The machine accepts the first ticket."}], [200.89, 206.805, {"id": "Untuk tiket kedua, putaran pertama masih berjalan lancar. Bagaimana nasib putaran berikutnya?", "en": "The first round also succeeds on the second ticket. What happens next?"}], [206.985, 212.9, {"id": "Saat mencari c kedua, kepala mencapai sel kosong. Di sini mesin menolak.", "en": "While seeking a second c, the head meets a blank. The machine rejects."}], [213.08, 221.015, {"id": "Bahasa yang dihasilkan grammar Tipe nol persis bahasa yang dikenali mesin Turing. Namanya recursively enumerable.", "en": "Type 0 grammars generate exactly the languages Turing machines recognize: the recursively enumerable languages."}], [221.195, 229.67, {"id": "Pengenal menerima setiap kata anggota. Untuk kata di luarnya, ia boleh menolak atau terus berjalan.", "en": "A recognizer accepts each member. For nonmembers it may reject or keep running."}], [229.85, 237.785, {"id": "Pemutus selalu berhenti memberi keputusan. Kalau sebuah mesin berjalan lama, kapan kita bisa yakin ia tak akan berhenti?", "en": "A decider always halts with an answer. Can we tell that a long-running machine will never halt?"}], [237.965, 245.9, {"id": "Itulah masalah berhenti. Tidak ada algoritma yang selalu selesai dan menjawab benar untuk semua pasangan mesin dan masukan.", "en": "This is the halting problem. No algorithm always halts and answers correctly for every machine–input pair."}], [246.08, 252.161, {"id": "Coba tiket dengan tiga a, tiga b, dan dua c. Pada putaran berapa masalahnya muncul?", "en": "Try three a symbols, three b symbols and two c symbols. In which round does the check fail?"}], [252.341, 258.03, {"id": "Putaran ketiga. Urutannya benar, tetapi pasangan c terakhir tidak ada.", "en": "The third. The blocks are in order but the final c is missing."}], [258.21, 263.9, {"id": "Grammar menghasilkan kata. Mesin mengenali anggotanya. Begitulah aturan sederhana memberi makna pada selembar tiket.", "en": "A grammar generates words. A machine recognizes members. That is how rules give a ticket its meaning."}]];
