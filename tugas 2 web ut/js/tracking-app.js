new Vue({
    el: '#app',
    data: {
        db: dummyDatabase,
        sequenceNumber: 1, // Simulasi urutan dari database
        form: {
            nim: '',
            nama: '',
            ekspedisi: '',
            paketKode: '',
            tanggal: new Date().toISOString().substr(0, 10),
            totalHarga: 0
        }
    },
    computed: {
        // Auto-generate DO2026-001 [cite: 170-175]
        generatedDO() {
            const year = new Date().getFullYear();
            const seq = String(this.sequenceNumber).padStart(3, '0');
            return `DO${year}-${seq}`;
        },
        // Menampilkan detail secara dinamis saat paket dipilih [cite: 181]
        selectedPaketDetail() {
            if (!this.form.paketKode) return null;
            return this.db.paket.find(p => p.kode === this.form.paketKode);
        }
    },
    watch: {
        // Watcher 3: Memperbarui total harga otomatis saat paket berubah [cite: 183]
        'form.paketKode': function(newVal) {
            const paket = this.db.paket.find(p => p.kode === newVal);
            this.form.totalHarga = paket ? paket.harga : 0;
        }
    },
    methods: {
        submitDO() {
            if (!this.form.nim || !this.form.nama || !this.form.paketKode) {
                alert("Harap lengkapi NIM, Nama, dan Paket terlebih dahulu!");
                return;
            }
            alert(`Berhasil membuat DO: ${this.generatedDO}\nAtas nama: ${this.form.nama}\nTotal: Rp ${this.form.totalHarga}`);
            
            // Increment sequence untuk data berikutnya
            this.sequenceNumber++;
            this.form.nim = '';
            this.form.nama = '';
            this.form.paketKode = '';
        }
    }
});