DATA_USIA_5.push({
  modulId: 15,
  judul: "Pola Gambar & Warna",
  pemandu: "Nusa",
  ikon: "🧩",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Perhatikan pola Nusa: Apel, Pisang, Apel, Pisang. Gambar apa setelah Pisang?",
      opsi: [
        { emoji: "🍎", label: "Apel", benar: true },
        { emoji: "🍌", label: "Pisang", benar: false },
        { emoji: "🍇", label: "Anggur", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Lihat urutan warna: Merah, Biru, Merah, Biru. Warna apa berikutnya?",
      opsi: [
        { emoji: "🔴", label: "Merah", benar: true },
        { emoji: "🔵", label: "Biru", benar: false },
        { emoji: "🟡", label: "Kuning", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Perhatikan pola hewan: Kucing, Anjing, Kucing, Anjing. Hewan apa selanjutnya?",
      opsi: [
        { emoji: "🐶", label: "Anjing", benar: false },
        { emoji: "🐱", label: "Kucing", benar: true },
        { emoji: "🐰", label: "Kelinci", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan pasangan gambar yang kembar sama persis!",
      pasangan: [
        { kiri: "🌟 Bintang", kanan: "🌟 Bintang" },
        { kiri: "🌈 Pelangi", kanan: "🌈 Pelangi" },
        { kiri: "🎈 Balon", kanan: "🎈 Balon" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Lihat pola bentuk: Lingkaran, Segitiga, Lingkaran, Segitiga. Bentuk apa berikutnya?",
      opsi: [
        { emoji: "🔴", label: "Lingkaran", benar: true },
        { emoji: "🔺", label: "Segitiga", benar: false },
        { emoji: "🟦", label: "Persegi", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Pola bulan dan matahari: Matahari, Bulan, Matahari, Bulan. Benda apa selanjutnya?",
      opsi: [
        { emoji: "☀️", label: "Matahari", benar: true },
        { emoji: "🌙", label: "Bulan", benar: false },
        { emoji: "☁️", label: "Awan", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa segitiga merah pada pola Nusa!",
      objekEmoji: "🔺",
      jumlah: 6,
      opsi: [
        { emoji: "5️⃣", label: "Lima", benar: false },
        { emoji: "6️⃣", label: "Enam", benar: true },
        { emoji: "7️⃣", label: "Tujuh", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Pola angka berulang: 1, 2, 1, 2. Angka apa berikutnya?",
      opsi: [
        { emoji: "1️⃣", label: "Angka 1", benar: true },
        { emoji: "2️⃣", label: "Angka 2", benar: false },
        { emoji: "3️⃣", label: "Angka 3", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan awal pola dengan lanjutan polanya!",
      pasangan: [
        { kiri: "🍎 🍌 🍎 ...", kanan: "🍌 Pisang" },
        { kiri: "☀️ 🌙 ☀️ ...", kanan: "🌙 Bulan" },
        { kiri: "🔴 🔵 🔴 ...", kanan: "🔵 Biru" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat bentuk warna-warni bersama Nusa!",
      gridSize: 2,
      potongan: ["🔴", "🟡", "🟢", "🔵"]
    }
  ]
});
