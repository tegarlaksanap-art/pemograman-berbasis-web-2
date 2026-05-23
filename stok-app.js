// ============================================================
// stok-app.js — Vue 3 Logic untuk Halaman Stok Bahan Ajar
// ============================================================

const { createApp, ref, computed, watch } = Vue;

createApp({
  setup() {
    // ── DATA REAKTIF ──────────────────────────────────────────
    const daftarStok     = ref(stokData.map(s => ({ ...s })));
    const filterUPBJJ    = ref("");
    const filterKategori = ref("");
    const filterMenipis  = ref(false);
    const filterKosong   = ref(false);
    const sortBy         = ref("");
    const sortAsc        = ref(true);
    const showForm       = ref(false);
    const editIndex      = ref(null);
    const editData       = ref({});
    const errors         = ref({});
    const toast          = ref({ show: false, msg: "", type: "success" });
    const searchQuery    = ref("");

    const formBaru = ref({
      kode: "", judul: "", kategori: "", upbjj: "",
      lokasiRak: "", qty: 0, safety: 0, harga: 0, catatanHTML: ""
    });
    const formErrors = ref({});

    // Reset filter kategori jika UPBJJ di-clear
    watch(filterUPBJJ, (val) => {
      if (!val) filterKategori.value = "";
    });

    // ── COMPUTED: filteredStok ────────────────────────────────
    // Vue cache-kan ini; hanya recompute jika dependency berubah
    const filteredStok = computed(() => {
      let hasil = daftarStok.value;

      // Search global
      if (searchQuery.value.trim()) {
        const q = searchQuery.value.toLowerCase();
        hasil = hasil.filter(s =>
          s.kode.toLowerCase().includes(q) ||
          s.judul.toLowerCase().includes(q)
        );
      }

      // Filter UPBJJ
      if (filterUPBJJ.value) {
        hasil = hasil.filter(s => s.upbjj === filterUPBJJ.value);
      }

      // Filter Kategori (dependent: hanya aktif jika UPBJJ sudah dipilih)
      if (filterUPBJJ.value && filterKategori.value) {
        hasil = hasil.filter(s => s.kategori === filterKategori.value);
      }

      // Filter Menipis (qty > 0 tapi < safety)
      if (filterMenipis.value) {
        hasil = hasil.filter(s => s.qty > 0 && s.qty < s.safety);
      }

      // Filter Kosong (qty = 0)
      if (filterKosong.value) {
        hasil = hasil.filter(s => s.qty === 0);
      }

      // Sort
      if (sortBy.value) {
        hasil = [...hasil].sort((a, b) => {
          let valA = a[sortBy.value];
          let valB = b[sortBy.value];
          if (typeof valA === "string") valA = valA.toLowerCase();
          if (typeof valB === "string") valB = valB.toLowerCase();
          if (valA < valB) return sortAsc.value ? -1 : 1;
          if (valA > valB) return sortAsc.value ? 1 : -1;
          return 0;
        });
      }

      return hasil;
    });

    // ── STATISTIK RINGKASAN ───────────────────────────────────
    const statAman    = computed(() => daftarStok.value.filter(s => s.qty >= s.safety).length);
    const statMenipis = computed(() => daftarStok.value.filter(s => s.qty > 0 && s.qty < s.safety).length);
    const statKosong  = computed(() => daftarStok.value.filter(s => s.qty === 0).length);

    // ── METHODS ───────────────────────────────────────────────
    function statusLabel(item) {
      if (item.qty === 0)         return "Kosong";
      if (item.qty < item.safety) return "Menipis";
      return "Aman";
    }

    function statusClass(item) {
      if (item.qty === 0)         return "badge-kosong";
      if (item.qty < item.safety) return "badge-menipis";
      return "badge-aman";
    }

    function statusIcon(item) {
      if (item.qty === 0)         return "⛔";
      if (item.qty < item.safety) return "⚠️";
      return "✅";
    }

    function toggleSort(field) {
      if (sortBy.value === field) {
        sortAsc.value = !sortAsc.value;
      } else {
        sortBy.value = field;
        sortAsc.value = true;
      }
    }

    function sortIcon(field) {
      if (sortBy.value !== field) return "↕";
      return sortAsc.value ? "↑" : "↓";
    }

    function resetFilter() {
      filterUPBJJ.value    = "";
      filterKategori.value = "";
      filterMenipis.value  = false;
      filterKosong.value   = false;
      sortBy.value         = "";
      sortAsc.value        = true;
      searchQuery.value    = "";
    }

    function mulaiEdit(item) {
      editIndex.value = item.kode;
      editData.value  = { ...item };
    }

    function simpanEdit() {
      const idx = daftarStok.value.findIndex(s => s.kode === editIndex.value);
      if (idx !== -1) {
        daftarStok.value[idx] = { ...editData.value };
        tampilToast("Data berhasil diperbarui!", "success");
      }
      editIndex.value = null;
    }

    function batalEdit() {
      editIndex.value = null;
    }

    function hapusData(kode) {
      if (!confirm("Yakin ingin menghapus data ini?")) return;
      daftarStok.value = daftarStok.value.filter(s => s.kode !== kode);
      tampilToast("Data berhasil dihapus.", "error");
    }

    function validasiForm() {
      formErrors.value = {};
      if (!formBaru.value.kode.trim())  formErrors.value.kode  = "Kode MK wajib diisi.";
      if (!formBaru.value.judul.trim()) formErrors.value.judul = "Nama MK wajib diisi.";
      if (!formBaru.value.upbjj)        formErrors.value.upbjj = "Pilih UT-Daerah.";
      if (!formBaru.value.kategori)     formErrors.value.kategori = "Pilih Kategori.";
      if (formBaru.value.qty < 0)       formErrors.value.qty   = "Stok tidak boleh negatif.";
      if (formBaru.value.safety < 0)    formErrors.value.safety = "Safety tidak boleh negatif.";
      if (formBaru.value.harga <= 0)    formErrors.value.harga = "Harga harus lebih dari 0.";
      // Cek duplikat kode
      if (daftarStok.value.find(s => s.kode === formBaru.value.kode.trim())) {
        formErrors.value.kode = "Kode MK sudah ada.";
      }
      return Object.keys(formErrors.value).length === 0;
    }

    function tambahData() {
      if (!validasiForm()) return;
      daftarStok.value.unshift({ ...formBaru.value, kode: formBaru.value.kode.trim(), judul: formBaru.value.judul.trim() });
      formBaru.value = { kode: "", judul: "", kategori: "", upbjj: "", lokasiRak: "", qty: 0, safety: 0, harga: 0, catatanHTML: "" };
      formErrors.value = {};
      showForm.value = false;
      tampilToast("Bahan ajar baru berhasil ditambahkan!", "success");
    }

    function tampilToast(msg, type = "success") {
      toast.value = { show: true, msg, type };
      setTimeout(() => { toast.value.show = false; }, 3000);
    }

    function formatRupiah(angka) {
      return "Rp " + Number(angka).toLocaleString("id-ID");
    }

    return {
      upbjjList, kategoriList,
      daftarStok, filteredStok,
      filterUPBJJ, filterKategori,
      filterMenipis, filterKosong,
      sortBy, sortAsc, searchQuery,
      showForm, formBaru, formErrors,
      editIndex, editData, errors,
      toast,
      statAman, statMenipis, statKosong,
      statusLabel, statusClass, statusIcon,
      toggleSort, sortIcon,
      resetFilter, mulaiEdit, simpanEdit, batalEdit,
      tambahData, hapusData, formatRupiah,
    };
  }
}).mount("#app");
