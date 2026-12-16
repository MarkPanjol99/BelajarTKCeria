DATA_USIA_4.push({
  modulId: 7,
  judul: "Buah & Sayur Segar",
  pemandu: "elena",
  ikon: "🍓",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Elena suka buah yang rasanya manis dan warnanya kuning. Mana buah pisang?",
      opsi: [
        { emoji: "🍌", label: "Pisang", benar: true },
        { emoji: "🥦", label: "Brokoli", benar: false },
        { emoji: "🥕", label: "Wortel", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sayuran ini berwarna hijau dan bentuknya seperti pohon kecil. Mana brokoli?",
      opsi: [
        { emoji: "🍎", label: "Apel", benar: false },
        { emoji: "🥦", label: "Brokoli", benar: true },
        { emoji: "🍇", label: "Anggur", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Buah ini besar di luar hijau dan di dalam merah segar. Mana semangka?",
      opsi: [
        { emoji: "🍉", label: "Semangka", benar: true },
        { emoji: "🍋", label: "Lemon", benar: false },
        { emoji: "🌽", label: "Jagung", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Elena mengelompokkan nama buah dengan gambarnya!",
      pasangan: [
        { kiri: "Apel", kanan: "🍎" },
        { kiri: "Jeruk", kanan: "🍊" },
        { kiri: "Stroberi", kanan: "🍓" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sayuran ini berwarna oranye dan baik untuk kesehatan mata. Mana wortel?",
      opsi: [
        { emoji: "🍌", label: "Pisang", benar: false },
        { emoji: "🥕", label: "Wortel", benar: true },
        { emoji: "🍒", label: "Ceri", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sayuran berwarna kuning dengan biji-biji manis ini adalah jagung. Mana jagung?",
      opsi: [
        { emoji: "🌽", label: "Jagung", benar: true },
        { emoji: "🍐", label: "Pir", benar: false },
        { emoji: "🍉", label: "Semangka", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa buah stroberi segar di piring Elena!",
      objekEmoji: "🍓",
      jumlah: 4,
      opsi: [
        { emoji: "3️⃣", label: "Tiga", benar: false },
        { emoji: "4️⃣", label: "Empat", benar: true },
        { emoji: "5️⃣", label: "Lima", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan warna dengan buah atau sayur yang tepat!",
      pasangan: [
        { kiri: "🔴 Merah", kanan: "🍅 Tomat" },
        { kiri: "🟡 Kuning", kanan: "🌽 Jagung" },
        { kiri: "🟢 Hijau", kanan: "🥒 Timun" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Buah nanas punya mahkota daun di atasnya. Mana buah nanas?",
      opsi: [
        { emoji: "🍍", label: "Nanas", benar: true },
        { emoji: "🍆", label: "Terung", benar: false },
        { emoji: "🥔", label: "Kentang", benar: false }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun keranjang buah segar bersama Elena!",
      gridSize: 2,
      potongan: ["🍎", "🍌", "🍊", "🍇"]
    }
  ]
});
