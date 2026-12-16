DATA_USIA_4.push({
  modulId: 16,
  judul: "Benda-Benda di Rumahku",
  pemandu: "nusa",
  ikon: "🏠",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Saat malam hari waktu tidur tiba, Nusa berbaring nyaman di atas...",
      opsi: [
        { emoji: "🛏️", label: "Tempat Tidur", benar: true },
        { emoji: "🚽", label: "Toilet", benar: false },
        { emoji: "🪴", label: "Pot Bunga", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Benda apa yang dinyalakan agar ruangan gelap menjadi terang benderang?",
      opsi: [
        { emoji: "💡", label: "Lampu", benar: true },
        { emoji: "🧹", label: "Sapu", benar: false },
        { emoji: "🪑", label: "Kursi", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Alat apa yang dipakai untuk membersihkan lantai rumah yang berdebu?",
      opsi: [
        { emoji: "🧹", label: "Sapu", benar: true },
        { emoji: "🥄", label: "Sendok", benar: false },
        { emoji: "📺", label: "Televisi", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan benda di rumah dengan kegunaannya!",
      pasangan: [
        { kiri: "🪑 Kursi", kanan: "🧘 Untuk Duduk" },
        { kiri: "🛏️ Kasur", kanan: "😴 Untuk Tidur" },
        { kiri: "🧹 Sapu", kanan: "✨ Membersihkan Lantai" }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa kursi kayu di ruang makan!",
      objekEmoji: "🪑",
      jumlah: 4,
      opsi: [
        { emoji: "4️⃣", label: "Empat", benar: true },
        { emoji: "3️⃣", label: "Tiga", benar: false },
        { emoji: "5️⃣", label: "Lima", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Jika ingin masuk atau keluar rumah, kita membuka dan menutup...",
      opsi: [
        { emoji: "🚪", label: "Pintu", benar: true },
        { emoji: "🖼️", label: "Lukisan", benar: false },
        { emoji: "🕰️", label: "Jam Dinding", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Benda di dapur untuk memasak nasi dan lauk bersama ibu adalah...",
      opsi: [
        { emoji: "🍳", label: "Wajan & Kompor", benar: true },
        { emoji: "🛁", label: "Bak Mandi", benar: false },
        { emoji: "🛋️", label: "Sofa", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa tanaman hias di teras rumah!",
      objekEmoji: "🪴",
      jumlah: 3,
      opsi: [
        { emoji: "2️⃣", label: "Dua", benar: false },
        { emoji: "3️⃣", label: "Tiga", benar: true },
        { emoji: "4️⃣", label: "Empat", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan benda dengan ruangannya!",
      pasangan: [
        { kiri: "🍳 Wajan", kanan: "🍽️ Dapur" },
        { kiri: "🛏️ Bantal", kanan: "🛌 Kamar Tidur" },
        { kiri: "🧼 Sabun", kanan: "🚿 Kamar Mandi" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat benda di rumah bersama Nusa!",
      gridSize: 2,
      potongan: ["🏠", "🚪", "🪑", "🛏️"]
    }
  ]
});
