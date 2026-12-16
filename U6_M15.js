DATA_USIA_6.push({
  modulId: 15,
  judul: "Nama Hari & Bulan",
  pemandu: "Nusa",
  ikon: "📅",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Dalam satu minggu ada 7 hari. Hari pertama kita masuk sekolah setelah Minggu adalah hari...",
      opsi: [
        { emoji: "1️⃣", label: "Hari Senin", benar: true },
        { emoji: "5️⃣", label: "Hari Jumat", benar: false },
        { emoji: "7️⃣", label: "Hari Minggu", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Setelah hari Senin, hari apa yang datang berikutnya?",
      opsi: [
        { emoji: "2️⃣", label: "Hari Selasa", benar: true },
        { emoji: "4️⃣", label: "Hari Kamis", benar: false },
        { emoji: "6️⃣", label: "Hari Sabtu", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Hari libur akhir pekan di mana kita beristirahat bersama keluarga di rumah adalah hari...",
      opsi: [
        { emoji: "🏖️", label: "Hari Minggu", benar: true },
        { emoji: "📚", label: "Hari Rabu", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan urutan nama hari!",
      pasangan: [
        { kiri: "Setelah Senin", kanan: "Selasa" },
        { kiri: "Setelah Rabu", kanan: "Kamis" },
        { kiri: "Setelah Sabtu", kanan: "Minggu" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Ada berapa jumlah hari dalam satu minggu?",
      opsi: [
        { emoji: "7️⃣", label: "7 Hari", benar: true },
        { emoji: "5️⃣", label: "5 Hari", benar: false },
        { emoji: "1️⃣0️⃣", label: "10 Hari", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Bulan pertama di awal tahun baru adalah bulan...",
      opsi: [
        { emoji: "🎆", label: "Januari", benar: true },
        { emoji: "🇮🇩", label: "Agustus", benar: false },
        { emoji: "🎄", label: "Desember", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Bulan Kemerdekaan Indonesia (tanggal 17) adalah bulan...",
      opsi: [
        { emoji: "🇮🇩", label: "Agustus", benar: true },
        { emoji: "🌱", label: "April", benar: false },
        { emoji: "🌧️", label: "November", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan hari ini dengan hari besoknya!",
      pasangan: [
        { kiri: "Hari Ini: Selasa", kanan: "Besok: Rabu" },
        { kiri: "Hari Ini: Kamis", kanan: "Besok: Jumat" },
        { kiri: "Hari Ini: Jumat", kanan: "Besok: Sabtu" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Alat di dinding rumah yang menunjukkan tanggal, hari, dan bulan adalah...",
      opsi: [
        { emoji: "📅", label: "Kalender", benar: true },
        { emoji: "⏰", label: "Jam Weker", benar: false },
        { emoji: "🗺️", label: "Peta Dunia", benar: false }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun urutan 4 hari sekolah: Senin, Selasa, Rabu, Kamis!",
      gridSize: 2,
      potongan: ["SENIN", "SELASA", "RABU", "KAMIS"]
    }
  ]
});
