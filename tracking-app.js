// ============================================================
// tracking-app.js — Vue 3 Logic untuk Halaman Tracking DO
// ============================================================

const { createApp, ref, computed, watch } = Vue;

createApp({
  setup() {
    // ── DATA REAKTIF ──────────────────────────────────────────
    const daftarDO   = ref(trackingData.map(d => ({ ...d })));
    const showForm   = ref(false);
    const toast      = ref({ show: false, msg: "", type: "success" });
    const searchDO   = ref("");
    const filterStatus = ref("");

    const formDO = ref({
      nim: "", nama: "", ekspedisi: "",
      kodePaket: "", namaPaket: "", tanggalKirim: "", totalHarga: 0
    });
    const formErrors = ref({});

    // ── AUTO-GENERATE NOMOR DO ────────────────────────────────
    // Format: DO{TAHUN}-{3 digit sequence}
    const nomorDOBaru = computed(() => {
      const tahun = new Date().getFullYear();
      const doTahunIni = daftarDO.value.filter(d =>
        d.nomorDO.startsWith(`DO${tahun}-`)
      );
      const seq = String(doTahunIni.length + 1).padStart(3, "0");
      return `DO${tahun}-${seq}`;
    });

    // ── PAKET DIPILIH (untuk tampilkan detail isi) ────────────
    const paketDipilih = computed(() => {
      if (!formDO.value.kodePaket) return null;
      return paketData.find(p => p.kodePaket === formDO.value.kodePaket) || null;
    });

    // Update total harga & nama paket otomatis saat paket berubah
    watch(paketDipilih, (paket) => {
      formDO.value.totalHarga = paket ? paket.harga : 0;
      formDO.value.namaPaket  = paket ? paket.namaPaket : "";
    });

    // ── FILTERED DO ───────────────────────────────────────────
    const filteredDO = computed(() => {
      let hasil = daftarDO.value;
      if (searchDO.value.trim()) {
        const q = searchDO.value.toLowerCase();
        hasil = hasil.filter(d =>
          d.nomorDO.toLowerCase().includes(q) ||
          d.nama.toLowerCase().includes(q) ||
          d.nim.toLowerCase().includes(q)
        );
      }
      if (filterStatus.value) {
        hasil = hasil.filter(d => d.status === filterStatus.value);
      }
      return hasil;
    });

    // ── STATISTIK ─────────────────────────────────────────────
    const statTotal     = computed(() => daftarDO.value.length);
    const statDiproses  = computed(() => daftarDO.value.filter(d => d.status === "Diproses").length);
    const statPengiriman= computed(() => daftarDO.value.filter(d => d.status === "Dalam Pengiriman").length);
    const statTerkirim  = computed(() => daftarDO.value.filter(d => d.status === "Terkirim").length);

    // ── METHODS ───────────────────────────────────────────────
    function isiTanggalHariIni() {
      formDO.value.tanggalKirim = new Date().toISOString().split("T")[0];
    }

    function validasiFormDO() {
      formErrors.value = {};
      if (!formDO.value.nim.trim())         formErrors.value.nim = "NIM wajib diisi.";
      if (!formDO.value.nama.trim())        formErrors.value.nama = "Nama wajib diisi.";
      if (!formDO.value.ekspedisi)          formErrors.value.ekspedisi = "Pilih ekspedisi.";
      if (!formDO.value.kodePaket)          formErrors.value.kodePaket = "Pilih paket bahan ajar.";
      if (!formDO.value.tanggalKirim)       formErrors.value.tanggalKirim = "Tanggal kirim wajib diisi.";
      return Object.keys(formErrors.value).length === 0;
    }

    function simpanDO() {
      if (!validasiFormDO()) return;
      daftarDO.value.unshift({
        nomorDO:      nomorDOBaru.value,
        nim:          formDO.value.nim.trim(),
        nama:         formDO.value.nama.trim(),
        ekspedisi:    formDO.value.ekspedisi,
        kodePaket:    formDO.value.kodePaket,
        namaPaket:    formDO.value.namaPaket,
        tanggalKirim: formDO.value.tanggalKirim,
        totalHarga:   formDO.value.totalHarga,
        status:       "Diproses"
      });
      formDO.value = { nim: "", nama: "", ekspedisi: "", kodePaket: "", namaPaket: "", tanggalKirim: "", totalHarga: 0 };
      formErrors.value = {};
      showForm.value = false;
      tampilToast("Delivery Order berhasil dibuat!", "success");
    }

    function updateStatus(nomorDO, statusBaru) {
      const idx = daftarDO.value.findIndex(d => d.nomorDO === nomorDO);
      if (idx !== -1) daftarDO.value[idx].status = statusBaru;
      tampilToast(`Status DO diperbarui: ${statusBaru}`, "success");
    }

    function statusBadgeClass(status) {
      if (status === "Terkirim")          return "badge-aman";
      if (status === "Dalam Pengiriman")  return "badge-menipis";
      return "badge-info";
    }

    function statusDOIcon(status) {
      if (status === "Terkirim")          return "✅";
      if (status === "Dalam Pengiriman")  return "🚚";
      return "⏳";
    }

    function tampilToast(msg, type = "success") {
      toast.value = { show: true, msg, type };
      setTimeout(() => { toast.value.show = false; }, 3000);
    }

    function formatRupiah(angka) {
      return "Rp " + Number(angka).toLocaleString("id-ID");
    }

    function resetSearchDO() {
      searchDO.value   = "";
      filterStatus.value = "";
    }

    return {
      paketData,
      daftarDO, filteredDO,
      showForm, formDO, formErrors,
      nomorDOBaru, paketDipilih,
      toast, searchDO, filterStatus,
      statTotal, statDiproses, statPengiriman, statTerkirim,
      isiTanggalHariIni, simpanDO, updateStatus,
      statusBadgeClass, statusDOIcon,
      tampilToast, formatRupiah, resetSearchDO,
    };
  }
}).mount("#app");
