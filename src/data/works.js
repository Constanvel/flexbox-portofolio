// Urutan proyek menentukan karya utama dan pilihan di Beranda.
export const works = [
  {
    id: 'smktelkom',
    code: 'WEB-01',
    name: 'SMK Telkom Purwokerto',
    type: 'Website sekolah',
    url: 'https://smktelkom-pwt.sch.id/',
    image: 'smktelkom',
    screen: 'beranda sekolah dan akses pendaftaran',
    summary:
      'Website utama sekolah vokasi teknologi: jurusan, prestasi, dan pendaftaran siswa baru dalam satu halaman yang mudah dijelajahi.',
    context:
      'Calon siswa dan orang tua perlu menemukan jurusan, fasilitas, prestasi, dan jalur pendaftaran SPMB tanpa berpindah-pindah halaman.',
    features: [
      'Hero bergilir dengan akses cepat ke SPMB, asisten NEXA AI, dan pencari jurusan NextTel',
      'Profil empat jurusan: RPL, Pengembangan Game, TKJ, dan TJAT',
      'Fasilitas, mitra industri, prestasi, dan hall of fame alumni',
      'FAQ jurusan dan pilihan bahasa',
    ],
    stack: ['Vite'],
    annotations: [
      'Di bagian atas halaman, pengunjung bisa mengganti bahasa atau membuka pendaftaran SPMB.',
      'Tombol di bawah judul mengajak calon siswa mendaftar atau menjelajahi jurusan.',
      'Kartu pintasan mengarah ke SPMB, asisten NEXA AI, dan pencari jurusan NextTel.',
    ],
  },
  {
    id: 'pijarumi',
    code: 'WEB-02',
    name: 'Pijarumi',
    type: 'Aplikasi belajar bahasa Inggris',
    url: 'https://pijarumi.flexbox.web.id/',
    image: 'pijarumi',
    screen: 'halaman masuk dan pilihan belajar',
    summary:
      'Belajar bahasa Inggris lewat pelajaran singkat, kuis, dan misi harian.',
    context:
      'Pemula bisa mulai dari sapaan sederhana dan berlatih percakapan sehari-hari sedikit demi sedikit.',
    features: [
      'Pelajaran singkat untuk pemula',
      'Kuis dan misi belajar',
      'Penyimpanan progres belajar melalui akun',
    ],
  },
  {
    id: 'sakupintar',
    code: 'WEB-03',
    name: 'SakuPintar',
    type: 'Aplikasi keuangan pelajar',
    url: 'https://sakupintar.flexbox.web.id/',
    image: 'sakupintar',
    screen: 'halaman masuk pengelola uang saku',
    summary:
      'Pelajar bisa mencatat uang saku, mengatur anggaran, dan memantau target tabungan.',
    context:
      'SakuPintar membantu pelajar melihat ke mana uang sakunya digunakan dan berapa yang tersisa untuk ditabung.',
    features: [
      'Catatan pemasukan dan pengeluaran',
      'Anggaran dan target tabungan',
      'Ekspor rekap keuangan ke Excel',
    ],
  },
  {
    id: 'ecocity',
    code: 'WEB-04',
    name: 'EcoCity',
    type: 'Edukasi lingkungan',
    url: 'https://eco-city-one.vercel.app/#/learn',
    image: 'ecocity',
    screen: 'Jalur Belajar tentang sampah',
    summary:
      'Pelajari cara memilah sampah, praktikkan 3R, dan temukan lokasi daur ulang.',
    context:
      'EcoCity menghubungkan materi tentang sampah dengan pilihan yang bisa dilakukan sehari-hari, dari mengurangi sampah hingga mencari bank sampah.',
    features: [
      'Jalur belajar tentang jenis sampah dan cara memilahnya',
      'Latihan mengurangi, menggunakan kembali, dan mendaur ulang sampah',
      'Pencarian lokasi bank sampah',
    ],
  },
  {
    id: 'mpk',
    code: 'WEB-05',
    name: 'Website MPK',
    type: 'Organisasi siswa',
    status: 'Sedang dijeda',
    summary: 'Website untuk mendukung proses reorganisasi MPK di sekolah.',
    context:
      'MPK menggunakan website ini untuk mendukung pergantian kepengurusan. Situs sedang tidak aktif.',
  },
  {
    id: 'absensiku',
    code: 'WEB-06',
    name: 'AbsensiPro',
    type: 'Absensi karyawan',
    url: 'https://absensiku-16669.web.app/',
    image: 'absensiku',
    screen: 'halaman masuk sistem absensi karyawan',
    summary:
      'Sistem absensi berbasis kode QR untuk mencatat kehadiran karyawan dan menyusun laporan.',
    context:
      'Karyawan mencatat kehadiran melalui kode QR. Pengelola dapat memantau kehadiran dan melihat laporan dalam satu aplikasi.',
    features: [
      'Akses terpisah untuk administrator dan karyawan',
      'Pencatatan kehadiran dengan kode QR',
      'Pemantauan kehadiran dan laporan absensi',
    ],
  },
];

export default works;
