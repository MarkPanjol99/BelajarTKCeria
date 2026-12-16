DATA_USIA_5.push({
  modulId: 14,
  judul: "Mengenal Rasa & Makanan Sehat",
  pemandu: "Nusa",
  ikon: "🍉",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa mencicipi madu dan buah semangka. Bagaimana rasa madu?",
      opsi: [
        { emoji: "🍯", label: "Manis", benar: true },
        { emoji: "🍋", label: "Asam", benar: false },
        { emoji: "🌶️", label: "Pedas", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Buah jeruk nipis dan lemon memiliki rasa yang...",
      opsi: [
        { emoji: "🍋", label: "Asam", benar: true },
        { emoji: "🍰", label: "Manis", benar: false },
        { emoji: "🧂", label: "Asin", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Garam dapur membuat masakan terasa...",
      opsi: [
        { emoji: "🧂", label: "Asin", benar: true },
        { emoji: "🍯", label: "Manis", benar: false },
        { emoji: "🍋", label: "Asam", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan makanan dengan rasanya!",
      pasangan: [
        { kiri: "🍯 Madu", kanan: "😊 Manis" },
        { kiri: "🍋 Lemon", kanan: "😖 Asam" },
        { kiri: "🌶️ Cabai", kanan: "🥵 Pedas" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Makanan sehat berisi nasi, sayur, lauk pauk, buah, dan susu disebut...",
      opsi: [
        { emoji: "🍱", label: "Makanan Bergizi", benar: true },
        { emoji: "🍭", label: "Permen Saja", benar: false },
        { emoji: "🧊", label: "Es Batu Saja", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa potong semangka segar di piring!",
      objekEmoji: "🍉",
      jumlah: 6,
      opsi: [
        { emoji: "5️⃣", label: "Lima", benar: false },
        { emoji: "6️⃣", label: "Enam", benar: true },
        { emoji: "7️⃣", label: "Tujuh", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Lauk pauk sumber protein yang berasal dari ayam adalah...",
      opsi: [
        { emoji: "🥚", label: "Telur & Daging Ayam", benar: true },
        { emoji: "🪨", label: "Batu", benar: false },
        { emoji: "🍃", label: "Daun Kering", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa butir telur ayam di keranjang!",
      objekEmoji: "🥚",
      jumlah: 7,
      opsi: [
        { emoji: "7️⃣", label: "Tujuh", benar: true },
        { emoji: "6️⃣", label: "Enam", benar: false },
        { emoji: "8️⃣", label: "Delapan", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan gambar makanan dengan kelompoknya!",
      pasangan: [
        { kiri: "🍌 Pisang", kanan: "🍎 Buah-buahan" },
        { kiri: "🥕 Wortel", kanan: "🥦 Sayuran" },
        { kiri: "🥛 Susu", kanan: "💧 Minuman Sehat" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat makanan sehat bergizi bersama Nusa!",
      gridSize: 2,
      potongan: ["🍚", "🥚", "🥦", "🍉"]
    }
  ]
});
