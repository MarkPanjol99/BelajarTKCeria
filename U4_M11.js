DATA_USIA_4.push({
  modulId: 11,
  judul: "Alat Transportasi Darat, Laut & Udara",
  pemandu: "Nusa",
  ikon: "🚌",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa ingin berangkat ke sekolah naik kendaraan beroda empat di jalan raya. Mana gambar mobil?",
      opsi: [
        { emoji: "🚗", label: "Mobil", benar: true },
        { emoji: "✈️", label: "Pesawat", benar: false },
        { emoji: "🚢", label: "Kapal Laut", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Kendaraan mana yang terbang tinggi di atas awan?",
      opsi: [
        { emoji: "🚂", label: "Kereta Api", benar: false },
        { emoji: "✈️", label: "Pesawat Terbang", benar: true },
        { emoji: "🚲", label: "Sepeda", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Kendaraan besar apa yang berlayar di atas air laut?",
      opsi: [
        { emoji: "🚢", label: "Kapal Laut", benar: true },
        { emoji: "🚌", label: "Bus Kota", benar: false },
        { emoji: "🛵", label: "Motor", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Ayo hitung ada berapa sepeda roda dua di taman!",
      objekEmoji: "🚲",
      jumlah: 3,
      opsi: [
        { emoji: "2️⃣", label: "Dua", benar: false },
        { emoji: "3️⃣", label: "Tiga", benar: true },
        { emoji: "4️⃣", label: "Empat", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan kendaraan dengan jalannya!",
      pasangan: [
        { kiri: "✈️ Pesawat", kanan: "☁️ Udara" },
        { kiri: "🚢 Kapal", kanan: "🌊 Laut" },
        { kiri: "🚂 Kereta", kanan: "🛤️ Rel" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Kendaraan panjang yang berjalan di atas rel dan berbunyi tut-tut-tut adalah...",
      opsi: [
        { emoji: "🚂", label: "Kereta Api", benar: true },
        { emoji: "🚁", label: "Helikopter", benar: false },
        { emoji: "⛵", label: "Perahu Layar", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa mobil merah yang parkir rapi!",
      objekEmoji: "🚗",
      jumlah: 4,
      opsi: [
        { emoji: "4️⃣", label: "Empat", benar: true },
        { emoji: "2️⃣", label: "Dua", benar: false },
        { emoji: "5️⃣", label: "Lima", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Saat naik motor bersama ayah, benda apa yang wajib dipakai di kepala?",
      opsi: [
        { emoji: "🪖", label: "Helm", benar: true },
        { emoji: "👑", label: "Mahkota", benar: false },
        { emoji: "☂️", label: "Payung", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan gambar kendaraan dengan namanya!",
      pasangan: [
        { kiri: "🚌", kanan: "Bus Sekolah" },
        { kiri: "🚲", kanan: "Sepeda" },
        { kiri: "🚁", kanan: "Helikopter" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat gambar kendaraan bersama Nusa!",
      gridSize: 2,
      potongan: ["🚗", "🚌", "✈️", "🚢"]
    }
  ]
});
