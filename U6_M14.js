DATA_USIA_6.push({
  modulId: 14,
  judul: "Mengenal Uang & Berbelanja",
  pemandu: "Nusa",
  ikon: "🪙",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa ingin membeli penghapus di koperasi sekolah. Alat pembayaran yang sah kita gunakan adalah...",
      opsi: [
        { emoji: "💵", label: "Uang Rupiah", benar: true },
        { emoji: "🍂", label: "Daun Kering", benar: false },
        { emoji: "🪨", label: "Batu Kerikil", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Uang yang berbentuk bulat dari logam disebut uang...",
      opsi: [
        { emoji: "🪙", label: "Uang Koin / Logam", benar: true },
        { emoji: "💵", label: "Uang Kertas", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Jika memiliki sisa uang saku setelah jajan, kebiasaan baik yang harus dilakukan adalah...",
      opsi: [
        { emoji: "🐷", label: "Menabung di Celengan", benar: true },
        { emoji: "🗑️", label: "Membuang Uangnya", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan jenis uang dan tempat menyimpannya!",
      pasangan: [
        { kiri: "🪙 Uang Logam", kanan: "⭕ Bentuk Bulat Keras" },
        { kiri: "💵 Uang Kertas", kanan: "📄 Bentuk Persegi Panjang" },
        { kiri: "🐷 Celengan", kanan: "💰 Tempat Menabung" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Harga 1 pensil adalah 2 koin, dan harga 1 penghapus adalah 1 koin. Berapa total koin yang harus dibayar?",
      opsi: [
        { emoji: "3️⃣", label: "3 Koin", benar: true },
        { emoji: "2️⃣", label: "2 Koin", benar: false },
        { emoji: "4️⃣", label: "4 Koin", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Elena membawa 5 koin, lalu membeli roti seharga 3 koin. Berapa sisa koin kembalian Elena?",
      opsi: [
        { emoji: "2️⃣", label: "2 Koin", benar: true },
        { emoji: "3️⃣", label: "3 Koin", benar: false },
        { emoji: "5️⃣", label: "5 Koin", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa koin emas tabungan di celengan Nusa!",
      objekEmoji: "🪙",
      jumlah: 10,
      opsi: [
        { emoji: "🔟", label: "10 Koin", benar: true },
        { emoji: "8️⃣", label: "8 Koin", benar: false },
        { emoji: "1️⃣2️⃣", label: "12 Koin", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sebelum membeli mainan baru, sebaiknya kita bertanya dulu apakah benda itu...",
      opsi: [
        { emoji: "✅", label: "Benar-benar Dibutuhkan", benar: true },
        { emoji: "❌", label: "Hanya Ikut-ikutan Teman", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan hitung-hitungan belanja berikut!",
      pasangan: [
        { kiri: "2 Koin + 2 Koin", kanan: "4️⃣ Koin" },
        { kiri: "5 Koin - 2 Koin", kanan: "3️⃣ Koin" },
        { kiri: "4 Koin + 1 Koin", kanan: "5️⃣ Koin" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat benda kegiatan menabung bersama Nusa!",
      gridSize: 2,
      potongan: ["🪙", "💵", "👛", "🐷"]
    }
  ]
});
