---
title: OCR Scanner: Gambar ke Teks
name: OCRScanner
tagline: Pindai dokumen jadi teks yang bisa diedit. Cari, salin, bagikan sebagai PDF.
project: OCRScanner
package: io.github.varian1.ocrscanner
version: 1.2.8
updated: 2026-12-02
privacy: https://kitvarastudio.github.io/privacy/ocrscanner.html
---

## Fitur utama

OCRScanner memotret halaman kertas, meluruskannya, lalu membaca teksnya langsung di ponsel Anda. Anda bisa mengedit dan menyalin teks, mencari di semua hasil pindai, dan membagikan hasil pindai sebagai PDF yang bisa dicari, file teks, atau gambar.

- Pengenalan teks berjalan di perangkat Anda dan tidak butuh internet.
- Tanpa akun. Hasil pindai tetap di ponsel Anda dan tidak pernah diunggah.
- Impor PDF, atau bagikan gambar dari aplikasi lain.
- Gratis dengan iklan. Pembelian Premium sekali bayar menghapus iklan dan menambah alat untuk mengolah beberapa hasil pindai sekaligus.

## Mulai menggunakan

1. Buka OCRScanner. Daftar **Scans** masih kosong saat pertama kali dibuka.
2. Ketuk **Scan** untuk memakai kamera, atau **Import** untuk memilih foto yang sudah ada.
3. Izinkan kamera saat Android meminta. Fitur impor tidak memerlukan akses ke seluruh galeri foto Anda.

![Daftar Scans dengan tombol Scan dan Import](shots/01-home.png)

Agar lebih cepat, tekan lama ikon aplikasi lalu pilih **Scan** atau **Import PDF**. Jika **App lock** aktif, buka kunci aplikasi terlebih dahulu. Jika ada halaman yang belum disimpan, aplikasi akan bertanya dulu sebelum menggantinya.

## Pindai satu halaman

1. Ketuk **Scan** dan arahkan kamera ke halaman. Garis tepi menunjukkan tepi halaman yang dikenali aplikasi. Ketuk tombol rana untuk mengambil foto.
2. Di **Review**, tepi halaman dikenali otomatis. Seret sudut biru jika ada tepi yang meleset, atau ketuk **Full page** untuk memakai seluruh foto.
3. Pilih filter untuk membersihkan halaman: **Original**, **Magic**, **Gray**, atau **B&W**.
4. Ketuk **Rotate 90°** jika halaman miring ke samping, atau **Retake** untuk memotret ulang.
5. Ketuk **Recognize text**.

![Layar Review dengan sudut halaman, filter, dan tombol Recognize text](shots/02-review.png)

Untuk memindai beberapa halaman menjadi satu dokumen, buka hasil pindai nanti, ketuk **⋯**, lalu pilih **Add pages**. Halaman baru dibaca dalam bahasa teks milik hasil pindai tersebut.

## Impor PDF

OCRScanner membaca hingga 20 halaman dari satu PDF, atau 50 halaman dengan Premium. Setiap halaman dibaca sebagai gambar, jadi teks yang sudah ada di dalam PDF tidak dipakai.

1. Pilih satu PDF di pemilih file ponsel Anda. Izin penyimpanan tidak diperlukan.
2. Di **Review**, periksa halamannya. Jika PDF melebihi batas, Review memberi tahu berapa halaman yang tidak disertakan.
3. Ketuk **Recognize text**.

Jika Anda memilih beberapa PDF tanpa Premium, hanya yang pertama yang diimpor, dan Review memberi tahu Anda.

Dengan Premium, Anda bisa memilih hingga 10 PDF sekaligus. Setiap PDF menjadi hasil pindai tersendiri, diberi nama sesuai nama file-nya, dan dibaca tanpa langkah Review. PDF yang tidak bisa dibaca dilewati dan disebutkan namanya setelah impor selesai.

## Bagikan gambar dari aplikasi lain

Fitur ini tersedia di Android dan iPhone.

1. Di galeri atau aplikasi lain, pilih hingga 20 gambar lalu ketuk bagikan.
2. Pilih OCRScanner.
3. Di iPhone, gambar disimpan dan Anda diminta membuka OCRScanner. Gambar akan terbuka saat Anda membuka aplikasi berikutnya.
4. Buka kunci aplikasi jika **App lock** aktif. Gambar terbuka di **Review** sebagai hasil pindai baru.

Jika ada halaman yang belum disimpan, aplikasi akan bertanya dulu sebelum menggantinya.

## Baca, edit, dan salin teks

1. Setelah pengenalan selesai, **Result** menampilkan halaman di atas dan teksnya di bawah.
2. Ketuk satu baris teks untuk melihat posisinya di halaman. Ketuk satu kata di halaman untuk langsung ke barisnya.
3. Baris yang diragukan aplikasi ditandai, jadi Anda tahu bagian mana yang perlu dicek.
4. Ketuk **Edit** untuk memperbaiki teks, **Copy** untuk menyalinnya, atau **Share** untuk mengirimnya.
5. Ketuk **Save** untuk menyimpan hasil pindai di daftar Anda.

![Layar Result: halaman di atas, teks hasil pengenalan di bawah, dengan Edit, Copy, Share, dan Save](shots/03-result.png)

Untuk menyalin dan membagikan teks per paragraf, bukan per baris, aktifkan sakelar paragraf di Settings. Copy dan Share lalu menggabungkan baris-baris dalam setiap paragraf. File teks, PDF, dan teks tersimpan Anda tidak berubah.

## Cari hasil pindai lewat teksnya

1. Di **Scans**, ketuk **Search text in your scans**.
2. Ketik sebuah kata. Semua hasil pindai yang memuatnya akan ditampilkan, dengan kata yang cocok dicetak tebal.
3. Ketuk satu hasil untuk membuka hasil pindai tepat di bagian yang cocok.

![Mencari kata "lighting" menemukan hasil pindai yang memuatnya](shots/04-search.png)

Untuk melihat hanya hasil pindai dengan satu tag, ketuk tag itu di bawah kolom pencarian. Pencarian lalu hanya mencari di dalam hasil pindai tersebut. Ketuk tag itu lagi untuk melihat semua hasil pindai.

## Cari teks di dalam satu hasil pindai

1. Buka hasil pindai, ketuk **⋯**, lalu pilih **Find in scan**.
2. Ketik sebuah kata. Bilah pencarian menunjukkan jumlah yang cocok.
3. Gunakan tombol berikutnya dan sebelumnya untuk berpindah antar kecocokan di semua halaman. Setiap kecocokan disorot di halaman.
4. Tutup bilah pencarian jika sudah selesai.

![Find in scan: bilah pencarian dengan jumlah kecocokan dan satu kecocokan yang disorot di halaman](shots/07-find.png)

## Bagikan atau ekspor

1. Buka hasil pindai dan ketuk tombol bagikan.
2. Pilih format:
   - **PDF**: gambar halaman dengan teks yang bisa dicari di baliknya.
   - **Text file**: teks biasa (.txt).
   - **Page image**: simpan ke Foto atau kirim.
3. Pilih aplikasi tujuan pengiriman.

![Lembar bagikan atau ekspor dengan PDF, Text file, dan Page image](shots/05-share.png)

Anda juga bisa menambahkan tautan ke aplikasi saat membagikan. Ini bersifat opsional.

## Olah beberapa hasil pindai sekaligus

1. Di **Scans**, pilih hasil pindai yang Anda inginkan. Urutannya mengikuti urutan pilihan Anda.
2. Ketuk **Export** lalu pilih **PDF**, **Text file**, atau **Page images**. Dua hasil pindai atau lebih masuk ke satu PDF atau file teks.
3. Atau ketuk **⋯** lalu pilih **Combine into one scan**. Setelah itu pilih **Keep the originals** atau **Delete the originals**.
4. Atau ketuk **Recognize text again**, pilih satu bahasa teks, lalu konfirmasi. Teks yang sudah Anda edit akan diganti.

Dengan satu hasil pindai terpilih, tindakan ini gratis. Dengan dua atau lebih, diperlukan Premium.

## Ubah urutan atau hapus halaman

1. Buka hasil pindai, ketuk **⋯**, lalu pilih **Edit pages**.
2. Pindahkan halaman ke posisi lebih awal atau lebih akhir dalam daftar.
3. Ketuk **Delete** pada halaman untuk menghapusnya. Halaman terakhir tidak bisa dihapus; hapus hasil pindainya saja.
4. Ketuk **Save**. Jika Anda menghapus halaman, aplikasi bertanya sekali sebelum menyimpan.

Setiap halaman tetap menyimpan teksnya, jadi pencarian tetap bisa menemukannya.

![Edit pages: gambar mini halaman dengan tombol pindah dan Delete](shots/08-edit-pages.png)

## Ganti nama, beri tag, dan hapus

1. Buka hasil pindai dan ketuk **⋯**.
2. Pilih **Rename** untuk mengubah judul, atau **Edit tags** untuk menambah tag yang dipisahkan koma.
3. Pilih **Recognize text again** untuk membaca ulang halaman dalam bahasa teks lain. Teks yang sudah Anda edit akan diganti.
4. Pilih **Delete scan** untuk menghapusnya dari ponsel Anda.

## Cadangkan dan pulihkan hasil pindai

1. Di **Scans**, ketuk ikon pengaturan di pojok kanan atas.
2. Di bagian **Storage**, ketuk **Back up scans**. Semua hasil pindai Anda dikemas dalam satu file.
3. Pilih tempat menyimpan atau mengirim file. File ini tidak dienkripsi, jadi simpan di tempat yang aman.
4. Di ponsel baru, ketuk **Restore from backup** lalu pilih file tersebut. Aplikasi akan bertanya dulu sebelum mengganti semua hasil pindai di ponsel dengan yang ada di cadangan.

## Kunci aplikasi dan ubah pengaturan

1. Di **Scans**, ketuk ikon pengaturan di pojok kanan atas.
2. Aktifkan **App lock** agar sidik jari, wajah, atau kunci layar diminta sebelum hasil pindai terbuka.
3. Di **Text language (OCR)**, pilih aksara dokumen Anda. **Latin** mencakup bahasa Inggris, Spanyol, Prancis, Jerman, Indonesia, dan lainnya. Bahasa Mandarin, Jepang, dan Korea juga gratis, begitu pula Hindi dan teks Devanagari lainnya di Android. Aplikasi menyarankan pilihan yang sesuai dengan bahasa ponsel Anda.
4. Ketuk **App language** untuk memakai aplikasi dalam bahasa yang berbeda dari bahasa ponsel Anda.
5. Pilih **Image quality** (Balanced atau Full) dan **Theme** (System, Light, atau Dark).
6. Ketuk **How to use** untuk membuka panduan langkah demi langkah ini.
7. Ketuk **More apps from us** untuk melihat aplikasi lain dari pengembang yang sama.

![Pengaturan: Premium, App lock, Text language (OCR), dan Image quality](shots/06-settings.png)

## Premium

Premium adalah sekali bayar, bukan langganan. Buka **Settings** dan ketuk **See Premium**. Premium memberi Anda:

- Tanpa iklan.
- Menggabungkan beberapa hasil pindai menjadi satu PDF atau file teks.
- Menyatukan beberapa hasil pindai menjadi satu hasil pindai.
- Impor PDF yang lebih panjang: hingga 50 halaman, bukan 20.
- Impor hingga 10 PDF sekaligus.
- Mengirim gambar halaman dari beberapa hasil pindai sekaligus.
- Membaca ulang beberapa hasil pindai sekaligus dalam satu bahasa teks.

Jika Anda pernah membeli Premium, ketuk **Restore purchase** di layar Premium.

## Pertanyaan umum

**Apakah bisa dipakai tanpa internet?**
Bisa. Pemindaian, pengenalan teks, pencarian, dan ekspor semuanya berjalan di ponsel Anda.

**Di mana hasil pindai saya disimpan?**
Hanya di perangkat Anda. Jika aplikasi dihapus, hasil pindai ikut terhapus, jadi ketuk **Back up scans** di Settings terlebih dahulu untuk menyimpannya.

**Teksnya banyak yang salah. Apa yang bisa saya lakukan?**
Foto ulang di tempat yang terang dengan halaman terletak rata, coba filter **Magic** atau **B&W**, dan pastikan **Text language (OCR)** sesuai dengan dokumen. Anda juga bisa memperbaiki kata satu per satu dengan **Edit**.

**Apakah bisa membaca tulisan tangan?**
Aplikasi ini dibuat untuk teks cetak. Tulisan tangan sering terbaca salah.

**Bahasa apa saja yang bisa dibaca?**
Teks cetak dalam bahasa beraksara Latin, Mandarin, Jepang, dan Korea, serta Hindi dan teks Devanagari lainnya di Android. Semuanya gratis.

## Privasi

Dokumen Anda tidak pernah diunggah. Versi gratis menampilkan iklan dari Google AdMob. Baca selengkapnya di [kebijakan privasi](https://kitvarastudio.github.io/privacy/ocrscanner.html).
