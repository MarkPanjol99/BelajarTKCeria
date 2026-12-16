DATA_USIA_6.push({
  modulId: 3,
  judul: "Membaca Kata Benda Sekitar",
  pemandu: "Nusa",
  ikon: "🏷️",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Baca kata ini pelan-pelan: T - O - P - I. Benda mana yang bertuliskan TOPI?",
      opsi: [
        { emoji: "🧢", label: "TOPI", benar: true },
        { emoji: "👟", label: "SEPATU", benar: false },
        { emoji: "🎒", label: "TAS", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Hewan berkaki empat yang larinya kencang: K - U - D - A. Mana gambar KUDA?",
      opsi: [
        { emoji: "🐮", label: "SAPI", benar: false },
        { emoji: "🐴", label: "KUDA", benar: true },
        { emoji: "🐑", label: "DOMBA", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan gambar dengan tulisan namanya!",
      pasangan: [
        { kiri: "🧢", kanan: "TOPI" },
        { kiri: "🐴", kanan: "KUDA" },
        { kiri: "🐟", kanan: "IKAN" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Baca tulisan pada kartu yang benar untuk gambar G-I-G-I!",
      opsi: [
        { emoji: "🦷", label: "GIGI", benar: true },
        { emoji: "👃", label: "HIDUNG", benar: false },
        { emoji: "👂", label: "TELINGA", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Benda untuk menulis di kertas adalah P-E-N-A. Mana gambar PENA?",
      opsi: [
        { emoji: "✂️", label: "GUNTING", benar: false },
        { emoji: "🖊️", label: "PENA", benar: true },
        { emoji: "📏", label: "PENGGARIS", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan kata benda dengan gambarnya yang sesuai!",
      pasangan: [
        { kiri: "ROTI", kanan: "🍞" },
        { kiri: "SUSU", kanan: "🥛" },
        { kiri: "KOPI", kanan: "☕" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "R-O-D-A berbentuk bulat dan membuat mobil bisa berjalan. Mana gambar RODA?",
      opsi: [
        { emoji: "🛞", label: "RODA", benar: true },
        { emoji: "🪁", label: "LAYANGAN", benar: false },
        { emoji: "🎈", label: "BALON", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa membawa peta harta karun: P - E - T - A. Mana gambar PETA?",
      opsi: [
        { emoji: "⌚", label: "JAM", benar: false },
        { emoji: "🗺️", label: "PETA", benar: true },
        { emoji: "🔑", label: "KUNCI", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan huruf penyusun kata menjadi kata utuh!",
      pasangan: [
        { kiri: "N - U - S - A", kanan: "🐲 NUSA" },
        { kiri: "R - O - T - I", kanan: "🍞 ROTI" },
        { kiri: "G - I - G - I", kanan: "🦷 GIGI" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat huruf menjadi kata B - U - K - U bersama Nusa!",
      gridSize: 2,
      potongan: ["B", "U", "K", "U"]
    }
  ]
});
