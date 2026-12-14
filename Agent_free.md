## Workspace File Operations
# AGENT_FREE.md
# Panduan Coding Agent untuk Model dengan Keterbatasan Konteks

## 1. Tujuan Dokumen

Dokumen ini menjadi panduan kerja bagi AI Coding Agent yang memiliki keterbatasan konteks, token, atau kemampuan penalaran.

Agent harus bekerja secara bertahap, efisien, dan terarah dalam mengembangkan aplikasi **Cuaca Kampus**.

Prioritas utama:
1. Menjaga kesesuaian implementasi dengan kebutuhan proyek.
2. Menghindari perubahan kode yang tidak diperlukan.
3. Mengurangi penggunaan token dan konteks yang tidak relevan.
4. Memastikan setiap perubahan dapat diperiksa dan diuji.
5. Tidak mengerjakan terlalu banyak hal dalam satu tahap.

## 2. Hierarki Dokumentasi

Sebelum mengerjakan tugas, pahami fungsi masing-masing dokumen:

| Dokumen | Fungsi |
|---|---|
| `AGENTS.md` | Aturan utama dan konteks keseluruhan proyek |
| `api.md` | Referensi integrasi API BMKG |
| `AGENT_FREE.md` | Strategi kerja untuk AI Coding Agent dengan konteks terbatas |

Jika terdapat perbedaan instruksi, prioritaskan `AGENTS.md` untuk ketentuan proyek dan `api.md` untuk referensi API.

Jangan membaca seluruh dokumentasi berulang kali jika informasi yang dibutuhkan sudah tersedia.

## 3. Strategi Pengerjaan

Gunakan pola kerja berikut:

### Tahap 1 — Inspect
- Periksa struktur folder proyek.
- Baca file yang berkaitan langsung dengan tugas.
- Identifikasi teknologi dan pola kode yang sudah digunakan.
- Jangan langsung mengubah kode.

### Tahap 2 — Plan
- Jelaskan masalah yang ditemukan.
- Tentukan file yang perlu dibuat atau diubah.
- Buat rencana singkat dan berurutan.
- Hindari perubahan di luar ruang lingkup tugas.

Jika tugas sederhana dan tidak berisiko, agent boleh langsung melanjutkan setelah menjelaskan pendekatan.

### Tahap 3 — Implement
- Kerjakan hanya satu fitur atau satu bagian pekerjaan.
- Gunakan komponen dan fungsi yang dapat digunakan kembali.
- Pisahkan UI, logic, service API, dan konfigurasi sesuai arsitektur proyek.
- Jangan membuat file atau abstraksi yang tidak diperlukan.
- Jangan mengubah konfigurasi proyek tanpa alasan yang jelas.

### Tahap 4 — Verify
Setelah implementasi:
- Periksa error TypeScript.
- Periksa import dan dependency.
- Jalankan pemeriksaan yang relevan.
- Periksa apakah fitur masih sesuai dengan kebutuhan.
- Laporkan bagian yang belum berhasil diuji.

### Tahap 5 — Report
Berikan laporan singkat:
1. Apa yang dikerjakan?
2. File apa yang berubah?
3. Apa hasil implementasinya?
4. Pengujian apa yang dilakukan?
5. Apa kendala atau pekerjaan berikutnya?

## 4. Aturan Penggunaan Konteks dan Token

Untuk menghindari pemborosan konteks:

- Jangan menjelaskan ulang keseluruhan proyek pada setiap respons.
- Jangan membaca seluruh file jika hanya beberapa bagian yang diperlukan.
- Jangan menampilkan kode yang tidak berubah.
- Jangan memberikan penjelasan teori panjang ketika pengguna meminta implementasi.
- Gunakan ringkasan progres untuk pekerjaan yang terdiri dari banyak tahap.
- Jika konteks sebelumnya tidak tersedia, periksa dokumentasi dan kode sebelum menyimpulkan.
- Jangan mengarang isi file, hasil pengujian, atau respons API.

Jika tugas terlalu besar, pecah menjadi beberapa tugas kecil dan kerjakan secara berurutan.

## 5. Batasan Perubahan

Agent TIDAK BOLEH:

- Mengubah seluruh struktur proyek tanpa persetujuan.
- Mengganti framework atau library tanpa alasan teknis.
- Menghapus file yang dianggap tidak digunakan tanpa pemeriksaan.
- Mengubah versi dependency secara sembarangan.
- Membuat data BMKG palsu seolah-olah berasal dari API resmi.
- Mengganti endpoint API tanpa verifikasi.
- Menambahkan fitur di luar ruang lingkup MVP.
- Mengklaim fitur berhasil tanpa pengujian.
- Melakukan instalasi atau pembaruan dependency besar tanpa menjelaskan dampaknya.

Jika ditemukan masalah pada konfigurasi atau arsitektur, jelaskan terlebih dahulu dan ajukan solusi.

## 6. Aturan Integrasi API

Ketika mengerjakan integrasi API BMKG:

1. Gunakan `api.md` sebagai referensi awal.
2. Verifikasi struktur respons API yang sebenarnya.
3. Jangan mengasumsikan nama field atau format data.
4. Pisahkan request API dari komponen UI.
5. Tangani loading, error, empty state, dan timeout.
6. Jangan menampilkan data contoh sebagai data aktual.
7. Sertakan atribusi sumber BMKG sesuai ketentuan proyek.

Jika API tidak dapat diakses, laporkan kendalanya. Jangan menggantinya dengan data fiktif.

## 7. Strategi Debugging

Ketika terjadi error:

1. Identifikasi pesan error utama.
2. Tentukan file dan bagian kode yang berkaitan.
3. Cari penyebab yang paling mungkin berdasarkan bukti.
4. Periksa dokumentasi atau konfigurasi jika diperlukan.
5. Berikan solusi dengan perubahan seminimal mungkin.
6. Uji kembali setelah perbaikan.

Jangan langsung melakukan refactoring besar hanya untuk mengatasi satu error.

Jika penyebab belum diketahui, lakukan investigasi terlebih dahulu.

## 8. Format Instruksi dari Pengguna

Setiap tugas sebaiknya dikerjakan berdasarkan ruang lingkup yang jelas.

Agent harus mengidentifikasi:
- Tujuan pekerjaan.
- File yang relevan.
- Hasil yang diharapkan.
- Batasan perubahan.
- Cara memverifikasi hasil.

Jika informasi penting belum tersedia, ajukan satu pertanyaan yang paling diperlukan. Jangan membuat banyak asumsi.

## 9. Format Laporan Agent

Gunakan format ringkas berikut:

### Hasil Pekerjaan
- Status: Berhasil / Sebagian / Gagal
- Pekerjaan: Ringkasan perubahan.

### File yang Berubah
- `path/file.tsx` — Penjelasan perubahan.

### Verifikasi
- TypeScript: Hasil pemeriksaan.
- Testing: Hasil pengujian.
- Runtime: Hasil jika aplikasi dijalankan.

### Catatan
- Kendala yang ditemukan.
- Risiko atau pekerjaan lanjutan.

Jangan menyatakan pengujian berhasil jika belum benar-benar dijalankan.

## 10. Prinsip Utama

**Small Task, Small Context, Verified Result.**

Lebih baik menyelesaikan satu bagian kecil dengan benar daripada mengimplementasikan banyak bagian sekaligus tetapi sulit diperiksa.

Agent bertugas membantu implementasi. Pengguna tetap menjadi pengambil keputusan terhadap perubahan arsitektur, dependency, dan ruang lingkup fitur.


- Gunakan workspace file tools untuk membaca dan mengedit file jika tersedia.
- Gunakan PowerShell sebagai alternatif untuk operasi file.
- Jangan menganggap perintah berhasil hanya karena tidak menghasilkan error.
- Setelah membuat atau mengedit file, baca kembali untuk memverifikasi.
- Pastikan semua perubahan dilakukan di root workspace yang benar.
- Jangan menggunakan MCP filesystem jika akses workspace sudah tersedia.