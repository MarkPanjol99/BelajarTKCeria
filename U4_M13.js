DATA_USIA_4.push({
  modulId: 13,
  judul: "Cuaca & Benda Langit",
  pemandu: "nusa",
  ikon: "🌈",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa melihat langit cerah dan hangat di siang hari. Benda langit apa yang bersinar terang?",
      opsi: [
        { emoji: "☀️", label: "Matahari", benar: true },
        { emoji: "🌙", label: "Bulan Sabit", benar: false },
        { emoji: "⛄", label: "Boneka Salju", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Saat air turun dari awan mendung, benda apa yang kita pakai supaya tidak basah?",
      opsi: [
        { emoji: "☂️", label: "Payung", benar: true },
        { emoji: "🕶️", label: "Kacamata Hitam", benar: false },
        { emoji: "🪁", label: "Layangan", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Setelah hujan reda dan matahari muncul, lengkungan warna-warni indah di langit disebut...",
      opsi: [
        { emoji: "🌈", label: "Pelangi", benar: true },
        { emoji: "⚡", label: "Petir", benar: false },
        { emoji: "🌪️", label: "Angin Topan", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan cuaca dengan benda yang sesuai!",
      pasangan: [
        { kiri: "🌧️ Hujan", kanan: "☂️ Payung" },
        { kiri: "☀️ Panas Terik", kanan: "🧢 Topi" },
        { kiri: "🌙 Malam Hari", kanan: "⭐ Bintang" }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa awan putih melayang di langit!",
      objekEmoji: "☁️",
      jumlah: 5,
      opsi: [
        { emoji: "4️⃣", label: "Empat", benar: false },
        { emoji: "5️⃣", label: "Lima", benar: true },
        { emoji: "3️⃣", label: "Tiga", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Benda langit apa yang berkelap-kelip cantik di malam hari bersama bulan?",
      opsi: [
        { emoji: "⭐", label: "Bintang", benar: true },
        { emoji: "☀️", label: "Matahari", benar: false },
        { emoji: "🌈", label: "Pelangi", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung bintang kuning yang bersinar malam ini!",
      objekEmoji: "⭐",
      jumlah: 4,
      opsi: [
        { emoji: "4️⃣", label: "Empat", benar: true },
        { emoji: "3️⃣", label: "Tiga", benar: false },
        { emoji: "5️⃣", label: "Lima", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Awan berwarna abu-abu gelap tandanya sebentar lagi akan turun...",
      opsi: [
        { emoji: "🌧️", label: "Hujan", benar: true },
        { emoji: "☀️", label: "Panas Terik", benar: false },
        { emoji: "🌈", label: "Pelangi", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan gambar langit dengan namanya!",
      pasangan: [
        { kiri: "☀️", kanan: "Matahari" },
        { kiri: "🌙", kanan: "Bulan" },
        { kiri: "🌈", kanan: "Pelangi" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat benda langit indah bersama Nusa!",
      gridSize: 2,
      potongan: ["☀️", "🌙", "⭐", "🌈"]
    }
  ]
});
