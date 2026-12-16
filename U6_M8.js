DATA_USIA_6.push({
  modulId: 8,
  judul: "Jam & Waktu Sehari-hari",
  pemandu: "Nusa",
  ikon: "⏰",
  aktivitas: [
    {
      tipe: "PILIH_GAMBAR",
      suara: "Matahari terbit di sebelah timur dan udara terasa sejuk. Waktu apakah ini?",
      opsi: [
        { emoji: "🌅", label: "Pagi Hari", benar: true },
        { emoji: "🌙", label: "Malam Hari", benar: false },
        { emoji: "🌌", label: "Tengah Malam", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Bulan dan bintang tampak di langit gelap, waktunya kita tidur beristirahat. Waktu apakah ini?",
      opsi: [
        { emoji: "☀️", label: "Siang Hari", benar: false },
        { emoji: "🌙", label: "Malam Hari", benar: true },
        { emoji: "🌤️", label: "Pagi Hari", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Nusa berangkat sekolah pukul 7 pagi. Mana jam dinding yang menunjukkan pukul 07.00?",
      opsi: [
        { emoji: "🕖", label: "Pukul 07.00", benar: true },
        { emoji: "🕛", label: "Pukul 12.00", benar: false },
        { emoji: "🕒", label: "Pukul 03.00", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Bantu Nusa mencocokkan waktu dengan kegiatan sehari-hari!",
      pasangan: [
        { kiri: "🌅 Pagi", kanan: "🥣 Sarapan & Sekolah" },
        { kiri: "☀️ Siang", kanan: "🍱 Makan Siang" },
        { kiri: "🌙 Malam", kanan: "😴 Tidur Malam" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Mana jam yang menunjukkan pukul 12 tepat (jarum pendek dan panjang di angka 12)?",
      opsi: [
        { emoji: "🕕", label: "Pukul 06.00", benar: false },
        { emoji: "🕛", label: "Pukul 12.00", benar: true },
        { emoji: "🕘", label: "Pukul 09.00", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Pukul 3 sore (03.00), Elena dan Nusa bermain sepeda di taman. Mana jam pukul 03.00?",
      opsi: [
        { emoji: "🕒", label: "Pukul 03.00", benar: true },
        { emoji: "🕕", label: "Pukul 06.00", benar: false },
        { emoji: "🕙", label: "Pukul 10.00", benar: false }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Alat yang kita pakai di pergelangan tangan untuk melihat waktu adalah...",
      opsi: [
        { emoji: "⌚", label: "Jam Tangan", benar: true },
        { emoji: "🧭", label: "Kompas", benar: false },
        { emoji: "🌡️", label: "Termometer", benar: false }
      ]
    },
    {
      tipe: "COCOKKAN",
      suara: "Cocokkan gambar jam dengan angkanya!",
      pasangan: [
        { kiri: "🕒", kanan: "Pukul 03.00" },
        { kiri: "🕕", kanan: "Pukul 06.00" },
        { kiri: "🕘", kanan: "Pukul 09.00" }
      ]
    },
    {
      tipe: "PILIH_GAMBAR",
      suara: "Dalam satu hari ada pagi, siang, sore, dan malam. Setelah sore hari adalah...",
      opsi: [
        { emoji: "🌙", label: "Malam Hari", benar: true },
        { emoji: "🌅", label: "Pagi Hari", benar: false },
        { emoji: "☀️", label: "Siang Hari", benar: false }
      ]
    },
    {
      tipe: "PUZZLE",
      suara: "Susun urutan waktu dalam satu hari: Pagi, Siang, Sore, Malam!",
      gridSize: 2,
      potongan: ["🌅", "☀️", "🌇", "🌙"]
    }
  ]
});
