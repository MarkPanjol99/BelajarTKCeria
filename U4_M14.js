DATA_USIA_4.push({
  modulId: 14,
  judul: "Mengenal Sayuran Sehat",
  pemandu: "Nusa",
  ikon: "🥕",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Kelinci suka makan sayuran berwarna oranye yang baik untuk mata. Sayuran apa itu?",
      opsi: [
        { emoji: "🥕", label: "Wortel", benar: true },
        { emoji: "🍆", label: "Terong", benar: false },
        { emoji: "🌽", label: "Jagung", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sayuran berwarna kuning dengan biji manis yang enak dibakar adalah...",
      opsi: [
        { emoji: "🥦", label: "Brokoli", benar: false },
        { emoji: "🌽", label: "Jagung", benar: true },
        { emoji: "🍅", label: "Tomat", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sayuran hijau yang bentuknya mirip pohon kecil adalah...",
      opsi: [
        { emoji: "🥦", label: "Brokoli", benar: true },
        { emoji: "🥔", label: "Kentang", benar: false },
        { emoji: "🧅", label: "Bawang", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan sayuran dengan warnanya!",
      pasangan: [
        { kiri: "🥕 Wortel", kanan: "🟠 Oranye" },
        { kiri: "🌽 Jagung", kanan: "🟡 Kuning" },
        { kiri: "🥦 Brokoli", kanan: "🟢 Hijau" }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa wortel segar di keranjang Nusa!",
      objekEmoji: "🥕",
      jumlah: 4,
      opsi: [
        { emoji: "3️⃣", label: "Tiga", benar: false },
        { emoji: "4️⃣", label: "Empat", benar: true },
        { emoji: "5️⃣", label: "Lima", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sayuran bulat merah yang sering dibuat jus dan saus adalah...",
      opsi: [
        { emoji: "🍅", label: "Tomat", benar: true },
        { emoji: "🥒", label: "Timun", benar: false },
        { emoji: "🌽", label: "Jagung", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa jagung manis di piring!",
      objekEmoji: "🌽",
      jumlah: 2,
      opsi: [
        { emoji: "2️⃣", label: "Dua", benar: true },
        { emoji: "3️⃣", label: "Tiga", benar: false },
        { emoji: "4️⃣", label: "Empat", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sayuran berwarna ungu panjang yang lezat dimasak ibu adalah...",
      opsi: [
        { emoji: "🍆", label: "Terong Ungu", benar: true },
        { emoji: "🥕", label: "Wortel", benar: false },
        { emoji: "🥦", label: "Brokoli", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan gambar sayur dengan namanya!",
      pasangan: [
        { kiri: "🍅", kanan: "Tomat" },
        { kiri: "🍆", kanan: "Terong" },
        { kiri: "🥔", kanan: "Kentang" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat sayuran sehat bersama Nusa!",
      gridSize: 2,
      potongan: ["🥕", "🌽", "🥦", "🍅"]
    }
  ]
});
