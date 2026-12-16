DATA_USIA_4.push({
  modulId: 15,
  judul: "Pakaian & Perlengkapan Diri",
  pemandu: "Nusa",
  ikon: "👕",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sebelum berangkat ke sekolah TK, Nusa memakai alas kaki di kedua kakinya. Benda apa itu?",
      opsi: [
        { emoji: "👟", label: "Sepatu", benar: true },
        { emoji: "🧤", label: "Sarung Tangan", benar: false },
        { emoji: "🧣", label: "Syal Leher", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Saat udara dingin di pegunungan, pakaian tebal apa yang menghangatkan tubuh?",
      opsi: [
        { emoji: "🧥", label: "Jaket Hangat", benar: true },
        { emoji: "🩳", label: "Celana Pendek", benar: false },
        { emoji: "🩴", label: "Sandal Jepit", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Benda apa yang dipakai di kepala untuk melindungi dari panas matahari?",
      opsi: [
        { emoji: "🧢", label: "Topi", benar: true },
        { emoji: "🧦", label: "Kaus Kaki", benar: false },
        { emoji: "👖", label: "Celana", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan pakaian dengan bagian tubuh!",
      pasangan: [
        { kiri: "🧢 Topi", kanan: "👦 Kepala" },
        { kiri: "👕 Baju", kanan: "🧍 Badan" },
        { kiri: "👟 Sepatu", kanan: "🦶 Kaki" }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa kaus kaki warna-warni di lemari!",
      objekEmoji: "🧦",
      jumlah: 4,
      opsi: [
        { emoji: "4️⃣", label: "Empat", benar: true },
        { emoji: "2️⃣", label: "Dua", benar: false },
        { emoji: "3️⃣", label: "Tiga", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Sebelum memakai sepatu, kita memakai kain lembut di kaki yaitu...",
      opsi: [
        { emoji: "🧦", label: "Kaus Kaki", benar: true },
        { emoji: "🧣", label: "Syal", benar: false },
        { emoji: "👑", label: "Mahkota", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Tas sekolah dipakai di punggung untuk membawa buku dan bekal. Mana gambar tas?",
      opsi: [
        { emoji: "🎒", label: "Tas Ransel", benar: true },
        { emoji: "🪣", label: "Ember", benar: false },
        { emoji: "🧺", label: "Keranjang", benar: false }
      ]
    },
    {
      tipe: "HITUNG",
      suara: "Hitung ada berapa topi biru milik teman-teman!",
      objekEmoji: "🧢",
      jumlah: 3,
      opsi: [
        { emoji: "2️⃣", label: "Dua", benar: false },
        { emoji: "3️⃣", label: "Tiga", benar: true },
        { emoji: "5️⃣", label: "Lima", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan gambar pakaian dengan namanya!",
      pasangan: [
        { kiri: "👕", kanan: "Kaos" },
        { kiri: "👖", kanan: "Celana" },
        { kiri: "👗", kanan: "Gaun" }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun empat perlengkapan sekolah bersama Nusa!",
      gridSize: 2,
      potongan: ["👕", "👖", "🧦", "👟"]
    }
  ]
});
