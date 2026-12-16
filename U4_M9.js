DATA_USIA_4.push({
  modulId: 9,
  judul: "Kebiasaan Pagi Nusa",
  pemandu: "nusa",
  ikon: "🪥",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Matahari terbit di pagi hari! Nusa bangun tidur dengan semangat. Mana gambar matahari pagi?",
      opsi: [
        { emoji: "🌅", label: "Pagi Hari", benar: true },
        { emoji: "🌙", label: "Malam Hari", benar: false },
        { emoji: "🌧️", label: "Hujan", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Setelah bangun tidur, Nusa mandi agar badan bersih dan segar. Mana perlengkapan mandi?",
      opsi: [
        { emoji: "⚽", label: "Bola", benar: false },
        { emoji: "🧼", label: "Sabun Mandi", benar: true },
        { emoji: "📚", label: "Buku", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Supaya gigi Nusa bersih dan tidak sakit, alat apa yang dipakai untuk menggosok gigi?",
      opsi: [
        { emoji: "🪥", label: "Sikat Gigi", benar: true },
        { emoji: "🥄", label: "Sendok", benar: false },
        { emoji: "🖍️", label: "Krayon", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan kegiatan pagi dengan alat yang dipakai!",
      pasangan: [
        { kiri: "🦷 Gosok Gigi", kanan: "🪥 Sikat Gigi" },
        { kiri: "💇 Sisir Rambut", kanan: "🪮 Sisir" },
        { kiri: "🥣 Sarapan", kanan: "🥄 Sendok" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sebelum berangkat ke sekolah, Nusa memakai baju yang rapi. Mana gambar baju?",
      opsi: [
        { emoji: "👕", label: "Baju Rapi", benar: true },
        { emoji: "🧸", label: "Boneka", benar: false },
        { emoji: "🎈", label: "Balon", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa minum segelas susu hangat saat sarapan agar kuat belajar. Mana gambar susu?",
      opsi: [
        { emoji: "🌶️", label: "Cabai Pedas", benar: false },
        { emoji: "🥛", label: "Susu Segar", benar: true },
        { emoji: "🍬", label: "Permen", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sebelum memakai sepatu, Nusa memakai kaus kaki dulu. Mana gambar sepatu?",
      opsi: [
        { emoji: "👟", label: "Sepatu", benar: true },
        { emoji: "🧢", label: "Topi", benar: false },
        { emoji: "🧤", label: "Sarung Tangan", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa membawa tas ransel berisi botol minum ke sekolah TK. Mana tas sekolah?",
      opsi: [
        { emoji: "🛏️", label: "Kasur", benar: false },
        { emoji: "🎒", label: "Tas Sekolah", benar: true },
        { emoji: "🪣", label: "Ember", benar: false }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun urutan kebiasaan pagi Nusa: bangun tidur, mandi, sarapan, berangkat sekolah!",
      gridSize: 2,
      potongan: ["🌅", "🧼", "🥛", "🎒"]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan bagian tubuh dengan cara merawatnya!",
      pasangan: [
        { kiri: "🦷 Gigi", kanan: "🪥 Sikat Gigi" },
        { kiri: "✋ Tangan", kanan: "🧼 Cuci Tangan" },
        { kiri: "🦶 Kaki", kanan: "👟 Pakai Sepatu" }
      ]
    }
  ]
});
