new Vue({
    el: '#app',
    data: {
        db: dummyDatabase,
        stokList: [...dummyDatabase.stok],
        filter: {
            upbjj: '',
            kategori: '',
            sortBy: 'judul',
            reorderOnly: false
        },
        isFormOpen: false,
        isEditMode: false,
        form: { id: null, kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: '' }
    },
    computed: {
        // Menerapkan filter dan sort tanpa recompute database utama
        processedStok() {
            let result = this.stokList;

            if (this.filter.upbjj) {
                result = result.filter(item => item.upbjj === this.filter.upbjj);
            }
            if (this.filter.kategori && this.filter.upbjj) {
                result = result.filter(item => item.kategori === this.filter.kategori);
            }
            if (this.filter.reorderOnly) {
                result = result.filter(item => item.qty < item.safety);
            }

            // Sorting
            result = result.sort((a, b) => {
                if (this.filter.sortBy === 'judul') return a.judul.localeCompare(b.judul);
                if (this.filter.sortBy === 'stok') return a.qty - b.qty;
                if (this.filter.sortBy === 'harga') return a.harga - b.harga;
            });

            return result;
        }
    },
    watch: {
        // Watcher 1: Dependent filter - Reset kategori saat UPBJJ berubah
        'filter.upbjj': function(newVal, oldVal) {
            this.filter.kategori = ''; 
        },
        // Watcher 2: Validasi input form stok secara real-time
        'form.qty': function(newVal) {
            if (newVal < 0) {
                alert("Stok tidak boleh minus!");
                this.form.qty = 0;
            }
        }
    },
    methods: {
        resetFilter() {
            this.filter = { upbjj: '', kategori: '', sortBy: 'judul', reorderOnly: false };
        },
        openForm() {
            this.isEditMode = false;
            this.form = { id: Date.now(), kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: '<em>Data Baru</em>' };
            this.isFormOpen = true;
        },
        editData(item) {
            this.isEditMode = true;
            this.form = { ...item }; // Copy data
            this.isFormOpen = true;
        },
        saveData() {
            if (!this.form.kode || !this.form.judul) {
                alert("Kode dan Judul harus diisi!");
                return;
            }
            if (this.isEditMode) {
                const index = this.stokList.findIndex(i => i.id === this.form.id);
                if (index !== -1) Vue.set(this.stokList, index, this.form);
            } else {
                this.stokList.push(this.form);
            }
            this.isFormOpen = false;
        }
    }
});