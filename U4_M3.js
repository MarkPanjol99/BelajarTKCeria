DATA_USIA_4.push({
  modulId: 3,
  judul: "Bentuk di Rumahku",
  pemandu: "syihab",
  ikon: "🔺",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Syihab mencari bentuk lingkaran yang bulat seperti roda. Mana bentuk lingkaran?",
      opsi: [
        { emoji: "🔴", label: "Lingkaran", benar: true },
        { emoji: "🟥", label: "Persegi", benar: false },
        { emoji: "🔺", label: "Segitiga", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Bentuk segitiga punya tiga sudut runcing seperti atap rumah. Mana segitiga?",
      opsi: [
        { emoji: "🔵", label: "Lingkaran", benar: false },
        { emoji: "🔺", label: "Segitiga", benar: true },
        { emoji: "🟧", label: "Kotak", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Mana bentuk persegi atau kotak yang keempat sisinya sama?",
      opsi: [
        { emoji: "🟩", label: "Persegi", benar: true },
        { emoji: "⭐", label: "Bintang", benar: false },
        { emoji: "❤️", label: "Hati", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Benda mana di rumah yang bentuknya bulat seperti lingkaran?",
      opsi: [
        { emoji: "⚽", label: "Bola", benar: true },
        { emoji: "📕", label: "Buku", benar: false },
        { emoji: "🍕", label: "Potongan Pizza", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Syihab mencocokkan bentuk dengan benda yang mirip!",
      pasangan: [
        { kiri: "🔴 Lingkaran", kanan: "⚽ Bola" },
        { kiri: "🔺 Segitiga", kanan: "🍕 Pizza" },
        { kiri: "🟥 Persegi", kanan: "🎁 Kotak Kado" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Di langit malam ada bentuk bintang berkilau. Mana bentuk bintang?",
      opsi: [
        { emoji: "⭐", label: "Bintang", benar: true },
        { emoji: "🟨", label: "Kotak", benar: false },
        { emoji: "🟣", label: "Bulat", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Tanda kasih sayang berbentuk hati. Mana bentuk hati?",
      opsi: [
        { emoji: "🔺", label: "Segitiga", benar: false },
        { emoji: "❤️", label: "Hati", benar: true },
        { emoji: "🟦", label: "Persegi", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Roda sepeda adik berbentuk apa ya?",
      opsi: [
        { emoji: "⭕", label: "Lingkaran", benar: true },
        { emoji: "🔺", label: "Segitiga", benar: false },
        { emoji: "🟪", label: "Kotak", benar: false }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat bentuk geometri dasar bersama Syihab!",
      gridSize: 2,
      potongan: ["🔴", "🔺", "🟥", "⭐"]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan bentuk dengan warnanya yang sama!",
      pasangan: [
        { kiri: "🔺 Segitiga Merah", kanan: "🟥 Kotak Merah" },
        { kiri: "🔵 Bulat Biru", kanan: "🟦 Kotak Biru" },
        { kiri: "🟢 Bulat Hijau", kanan: "🟩 Kotak Hijau" }
      ]
    }
  ]
});
