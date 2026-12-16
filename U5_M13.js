DATA_USIA_5.push({
  modulId: 13,
  judul: "Mengenal Bagian Tubuh & Panca Indra",
  pemandu: "nusa",
  ikon: "👀",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa ingin melihat keindahan pelangi. Bagian tubuh mana yang dipakai untuk melihat?",
      opsi: [
        { emoji: "👀", label: "Mata", benar: true },
        { emoji: "👂", label: "Telinga", benar: false },
        { emoji: "👃", label: "Hidung", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Bagian tubuh mana yang kita gunakan untuk mendengarkan musik dan suara ibu guru?",
      opsi: [
        { emoji: "👂", label: "Telinga", benar: true },
        { emoji: "👄", label: "Mulut", benar: false },
        { emoji: "✋", label: "Tangan", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Bagian tubuh mana yang dipakai untuk mencium harumnya bunga mawar?",
      opsi: [
        { emoji: "👃", label: "Hidung", benar: true },
        { emoji: "👀", label: "Mata", benar: false },
        { emoji: "🦶", label: "Kaki", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan panca indra dengan kegunaannya!",
      pasangan: [
        { kiri: "👀 Mata", kanan: "📖 Melihat Buku" },
        { kiri: "👂 Telinga", kanan: "🎵 Mendengar Lagu" },
        { kiri: "👃 Hidung", kanan: "🌸 Mencium Wangi" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Bagian tubuh yang digunakan untuk merasakan manisnya buah semangka adalah...",
      opsi: [
        { emoji: "👅", label: "Lidah", benar: true },
        { emoji: "👂", label: "Telinga", benar: false },
        { emoji: "👃", label: "Hidung", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa jari pada satu telapak tangan!",
      objekEmoji: "☝️",
      jumlah: 5,
      opsi: [
        { emoji: "5️⃣", label: "Lima Jari", benar: true },
        { emoji: "3️⃣", label: "Tiga Jari", benar: false },
        { emoji: "4️⃣", label: "Empat Jari", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Kita melangkah, berlari, dan melompat menggunakan...",
      opsi: [
        { emoji: "🦶", label: "Kaki", benar: true },
        { emoji: "👂", label: "Telinga", benar: false },
        { emoji: "👃", label: "Hidung", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Kita memegang pensil, menggambar, dan bersalaman menggunakan...",
      opsi: [
        { emoji: "✋", label: "Tangan", benar: true },
        { emoji: "🦶", label: "Kaki", benar: false },
        { emoji: "👀", label: "Mata", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan gambar bagian tubuh dengan namanya!",
      pasangan: [
        { kiri: "👀", kanan: "Mata" },
        { kiri: "✋", kanan: "Tangan" },
        { kiri: "🦶", kanan: "Kaki" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat gambar panca indra bersama Nusa!",
      gridSize: 2,
      potongan: ["👀", "👂", "👃", "👅"]
    }
  ]
});
