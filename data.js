// ============================================================
// data.js — Dummy Data Sistem Bahan Ajar Universitas Terbuka
// ============================================================

const upbjjList = [
  { kode: "UPBJJ-01", nama: "Jakarta" },
  { kode: "UPBJJ-02", nama: "Bogor" },
  { kode: "UPBJJ-03", nama: "Bandung" },
  { kode: "UPBJJ-04", nama: "Surabaya" },
  { kode: "UPBJJ-05", nama: "Yogyakarta" },
  { kode: "UPBJJ-06", nama: "Semarang" },
  { kode: "UPBJJ-07", nama: "Medan" },
  { kode: "UPBJJ-08", nama: "Makassar" },
];

const kategoriList = ["Eksakta", "Sosial", "Hukum", "Ekonomi", "Pendidikan", "Teknologi"];

const stokData = [
  { kode: "EKMA4111", judul: "Pengantar Bisnis", kategori: "Ekonomi", upbjj: "Jakarta", lokasiRak: "A-01-03", qty: 85, safety: 20, harga: 75000, catatanHTML: "Edisi revisi 2023" },
  { kode: "MKWU4108", judul: "Bahasa Indonesia", kategori: "Pendidikan", upbjj: "Surabaya", lokasiRak: "B-02-01", qty: 8, safety: 20, harga: 60000, catatanHTML: "" },
  { kode: "HKUM4201", judul: "Hukum Perdata", kategori: "Hukum", upbjj: "Bogor", lokasiRak: "C-01-05", qty: 0, safety: 15, harga: 80000, catatanHTML: "Sedang dipesan ulang" },
  { kode: "EKMA4315", judul: "Akuntansi Biaya", kategori: "Ekonomi", upbjj: "Bandung", lokasiRak: "A-03-02", qty: 42, safety: 25, harga: 90000, catatanHTML: "" },
  { kode: "ISIP4130", judul: "Pengantar Ilmu Hukum", kategori: "Hukum", upbjj: "Jakarta", lokasiRak: "C-02-01", qty: 3, safety: 10, harga: 70000, catatanHTML: "Stok hampir habis!" },
  { kode: "MIPA4110", judul: "Matematika I", kategori: "Eksakta", upbjj: "Yogyakarta", lokasiRak: "D-01-01", qty: 60, safety: 30, harga: 65000, catatanHTML: "" },
  { kode: "SKOM4101", judul: "Sistem Komputer", kategori: "Teknologi", upbjj: "Semarang", lokasiRak: "E-02-03", qty: 0, safety: 20, harga: 85000, catatanHTML: "Menunggu kiriman dari pusat" },
  { kode: "SOSI4101", judul: "Pengantar Sosiologi", kategori: "Sosial", upbjj: "Medan", lokasiRak: "B-01-04", qty: 35, safety: 15, harga: 55000, catatanHTML: "" },
  { kode: "EKMA4214", judul: "Manajemen SDM", kategori: "Ekonomi", upbjj: "Makassar", lokasiRak: "A-04-01", qty: 12, safety: 20, harga: 95000, catatanHTML: "" },
  { kode: "PDGK4101", judul: "Keterampilan Dasar Mengajar", kategori: "Pendidikan", upbjj: "Surabaya", lokasiRak: "B-03-02", qty: 50, safety: 25, harga: 72000, catatanHTML: "Cetakan terbaru 2024" },
  { kode: "HKUM4302", judul: "Hukum Pidana", kategori: "Hukum", upbjj: "Jakarta", lokasiRak: "C-03-01", qty: 5, safety: 15, harga: 88000, catatanHTML: "" },
  { kode: "MIPA4205", judul: "Statistika", kategori: "Eksakta", upbjj: "Bandung", lokasiRak: "D-02-02", qty: 28, safety: 20, harga: 78000, catatanHTML: "" },
];

const paketData = [
  {
    kodePaket: "PKT-EKO-01",
    namaPaket: "Paket Semester 1 Ekonomi",
    harga: 350000,
    isi: [
      { kode: "EKMA4111", judul: "Pengantar Bisnis" },
      { kode: "MKWU4108", judul: "Bahasa Indonesia" },
      { kode: "EKMA4315", judul: "Akuntansi Biaya" },
    ]
  },
  {
    kodePaket: "PKT-HKM-01",
    namaPaket: "Paket Semester 1 Hukum",
    harga: 420000,
    isi: [
      { kode: "HKUM4201", judul: "Hukum Perdata" },
      { kode: "ISIP4130", judul: "Pengantar Ilmu Hukum" },
      { kode: "MKWU4108", judul: "Bahasa Indonesia" },
    ]
  },
  {
    kodePaket: "PKT-TKN-01",
    namaPaket: "Paket Semester 1 Teknologi",
    harga: 380000,
    isi: [
      { kode: "SKOM4101", judul: "Sistem Komputer" },
      { kode: "MIPA4110", judul: "Matematika I" },
      { kode: "MIPA4205", judul: "Statistika" },
    ]
  },
  {
    kodePaket: "PKT-PDK-01",
    namaPaket: "Paket Semester 1 Pendidikan",
    harga: 310000,
    isi: [
      { kode: "PDGK4101", judul: "Keterampilan Dasar Mengajar" },
      { kode: "MKWU4108", judul: "Bahasa Indonesia" },
      { kode: "SOSI4101", judul: "Pengantar Sosiologi" },
    ]
  },
];

const trackingData = [
  {
    nomorDO: "DO2025-001",
    nim: "044123456",
    nama: "Budi Santoso",
    ekspedisi: "JNE Regular",
    kodePaket: "PKT-EKO-01",
    namaPaket: "Paket Semester 1 Ekonomi",
    tanggalKirim: "2025-03-10",
    totalHarga: 350000,
    status: "Terkirim"
  },
  {
    nomorDO: "DO2025-002",
    nim: "044234567",
    nama: "Siti Rahayu",
    ekspedisi: "JNE Express",
    kodePaket: "PKT-HKM-01",
    namaPaket: "Paket Semester 1 Hukum",
    tanggalKirim: "2025-03-15",
    totalHarga: 420000,
    status: "Dalam Pengiriman"
  },
  {
    nomorDO: "DO2025-003",
    nim: "044345678",
    nama: "Ahmad Fauzi",
    ekspedisi: "JNE Regular",
    kodePaket: "PKT-TKN-01",
    namaPaket: "Paket Semester 1 Teknologi",
    tanggalKirim: "2025-04-02",
    totalHarga: 380000,
    status: "Diproses"
  },
];
