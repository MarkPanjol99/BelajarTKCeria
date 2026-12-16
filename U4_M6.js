DATA_USIA_4.push({
  modulId: 6,
  judul: "Keluargaku Tersayang",
  pemandu: "nusa",
  ikon: "👨‍👩‍👧‍👦",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa ingin menyapa Ayah. Mana gambar Ayah yang sedang tersenyum?",
      opsi: [
        { emoji: "👨", label: "Ayah", benar: true },
        { emoji: "👶", label: "Adik Bayi", benar: false },
        { emoji: "👵", label: "Nenek", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Mana gambar Ibu yang selalu menyayangi dan merawat kita?",
      opsi: [
        { emoji: "👴", label: "Kakek", benar: false },
        { emoji: "👩", label: "Ibu", benar: true },
        { emoji: "👦", label: "Kakak Laki-laki", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Adik bayi masih kecil dan suka minum susu. Mana gambar adik bayi?",
      opsi: [
        { emoji: "👶", label: "Adik Bayi", benar: true },
        { emoji: "👨", label: "Ayah", benar: false },
        { emoji: "👧", label: "Kakak Perempuan", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan anggota keluarga dengan barang miliknya!",
      pasangan: [
        { kiri: "👶 Adik Bayi", kanan: "🍼 Botol Susu" },
        { kiri: "👴 Kakek", kanan: "🦯 Tongkat Jalan" },
        { kiri: "👩 Ibu", kanan: "👜 Tas Ibu" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Mana gambar Kakek yang bijaksana?",
      opsi: [
        { emoji: "👦", label: "Anak Laki-laki", benar: false },
        { emoji: "👴", label: "Kakek", benar: true },
        { emoji: "👩", label: "Ibu", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Saat Ibu memberi pelukan hangat, perasaan kita menjadi senang dan aman. Mana simbol kasih sayang?",
      opsi: [
        { emoji: "❤️", label: "Kasih Sayang", benar: true },
        { emoji: "⚡", label: "Petir", benar: false },
        { emoji: "❄️", label: "Dingin", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Ayo hitung ada berapa anggota keluarga di gambar ini!",
      objekEmoji: "🧍",
      jumlah: 4,
      opsi: [
        { emoji: "3️⃣", label: "Tiga", benar: false },
        { emoji: "4️⃣", label: "Empat", benar: true },
        { emoji: "5️⃣", label: "Lima", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Tempat tinggal yang nyaman untuk berkumpul bersama keluarga adalah...",
      opsi: [
        { emoji: "🏡", label: "Rumah", benar: true },
        { emoji: "⛵", label: "Perahu", benar: false },
        { emoji: "⛺", label: "Tenda", benar: false }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun foto keluarga bahagia bersama Nusa!",
      gridSize: 2,
      potongan: ["👨", "👩", "👧", "👦"]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan panggilan anggota keluarga dengan gambarnya!",
      pasangan: [
        { kiri: "Ayah", kanan: "👨" },
        { kiri: "Ibu", kanan: "👩" },
        { kiri: "Nenek", kanan: "👵" }
      ]
    }
  ]
});
