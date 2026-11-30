# 📸 Panduan Lengkap: Memasukkan Gambar, CV & Desain 3D Portfolio

Panduan ini dibuat agar Anda (**Arsyad Grant Saputro**) dapat dengan sangat mudah memasukkan foto, screenshot proyek, sertifikat, dan mengelola tampilan 3D / karakter animasi di website portofolio Anda.

---

## 🚀 Fitur Baru: Pengelola Foto & Live Preview Langsung di Web!

Anda sekarang memiliki **Asset Manager & Live Preview Tester** langsung di halaman web:
1. Buka website di browser.
2. Di kartu Hero (bawah avatar/foto), klik tombol **`[ 🖼️ Ganti/Pasang Foto ]`**.
3. Klik **`Uji Live Preview`** pada slot mana pun, lalu pilih file foto dari komputer Anda.
4. Foto akan **langsung tampil di website secara real-time** tanpa perlu reload halaman!
5. Setelah Anda cocok dengan hasilnya, cukup simpan/pindahkan file foto tersebut ke folder proyek dengan nama file yang sesuai (lihat tabel di bawah).

---

## 📂 Daftar Slot Gambar & Lokasi Folder

Semua gambar disimpan di dalam folder `assets/images/`.

| No | Bagian Website | Lokasi File di Komputer | Rasio & Ukuran Rekomendasi | Status Saat Ini |
|---|---|---|---|---|
| **1** | **Proyek (Semua Bagian)** | *Tanpa Gambar* | Format Studi Arsitektur Sistem | ✅ **Bebas Gambar (Fokus Spesifikasi & Kode)** |
| **2** | **Magang: Klinik Kalisari** | `assets/images/experience/kalisari.jpg` | **4:3** (800 × 600 px) | 🎨 **Mockup SVG Aktif** (Siap diganti foto asli) |
| **3** | **Magang: Perikanan Jepara** | `assets/images/experience/jepara.jpg` | **4:3** (800 × 600 px) | 🎨 **Mockup SVG Aktif** (Siap diganti foto asli) |
| **4** | **Organisasi: HMIF Undip** | `assets/images/experience/hmif.jpg` | **4:3** (800 × 600 px) | 🎨 **Mockup SVG Aktif** (Siap diganti foto asli) |
| **5** | **Sertifikat: Alibaba Cloud** | `assets/images/certs/alibaba-cloud-aca.jpg` | Dokumen Asli | ✅ **Sudah Ada** |
| **6** | **Sertifikat: Oracle SQL** | `assets/images/certs/oracle-database-sql.png` | Dokumen Asli | ✅ **Sudah Ada** |
| **7** | **Sertifikat: Oracle Design** | `assets/images/certs/oracle-database-design.png` | Dokumen Asli | ✅ **Sudah Ada** |
| **8** | **Dokumen CV / Resume** | `assets/docs/CV-Arsyad-Grant-Saputro.pdf` | File Dokumen PDF | ✅ **Starter PDF Siap** (Tinggal replace CV resmi) |

> 💡 **Sistem Pintar Anti-Broken:**  
> Untuk bagian yang belum Anda masukkan gambarnya (seperti Kalisari, Jepara, dan HMIF), website sekarang otomatis menampilkan **Mockup UI Estetik bertema Warm Sunset Obsidian** (bukan kotak kosong atau ikon rusak). Ketika Anda menaruh file `.jpg` ke dalam folder tersebut, foto asli Anda akan langsung otomatis menggantikan mockup tersebut!

---

## 🌟 3 Mode Showcase Estetik di Hero (Solusi Anti "Kotak AI")

Desain 3D sebelumnya yang terlihat seperti "kotak doang" telah digantikan dengan **3 Mode Interaktif Kelas Atas**:

### 1. Mode 💻 **3D Dev Desk (Isometric Workstation Diorama)** — *Default Pilihan Anda*
- **Miniatur Meja Kerja Developer 3D Melayang**: Meja kayu walnut obsidian dengan monitor lengkung ultrawide, laptop mini sekunder, mechanical keyboard berlampu RGB amber, mousepad felt berjahit glowing, dan pot tanaman sukulen.
- **Layar Monitor Interaktif (Live Animated Code)**: Monitor menampilkan baris kode riil (algoritma WSM/SAW skripsi AquaLife & ledger RWPay) yang berjalan secara live. **Klik monitor** untuk mengganti topik cuplikan kodenya!
- **Lampu Meja Arsitek Nyata**: Lampu sorot kuningan yang memancarkan cahaya hangat asli ke atas meja. Terdapat **tombol saklar lampu di pojok atas** untuk menyalakan/mematikan lampu meja secara interaktif.
- **Cangkir Kopi dengan Uap Asap 3D**: Cangkir keramik dengan partikel uap kopi yang mengepul naik ke udara secara terus-menerus.
- **Hologram Chip Melayang**: Badge `<Laravel />`, `{ Next.js }`, dan `⚡ PostgreSQL` mengambang di atas meja.

### 2. Mode 🌟 **Avatar Animasi (Versi Animated Arsyad)**
- **Karakter Developer Stylized Arsyad**: Menampilkan karakter developer modern dengan kacamata tipis beraksen amber dan hoodie teknologi.
- **Interaksi Gaze Tracking (Tatapan Mata)**: Mata dan kepala avatar bergerak mengikuti arah kursor mouse Anda secara halus dan natural.
- **Klik untuk Interaksi**: Klik pada avatar untuk memunculkan pesan sapaan interaktif (*"Halo! Senang bertemu Anda. Saya siap berkolaborasi 🚀"*) dan animasi bounce.

### 3. Mode 💎 **Foto 3D Holo (Kartu Kaca Hologram)**
- Didesain sebagai **plakat kaca akrilik ultra-tipis (*slim floating glass card*)** dengan tepi berkilau (*chamfer glowing edge*).
- **Parallax Kedalaman Berlapis**: Badge nama `ARSYAD GRANT SAPUTRO` dan chip status melayang di depan foto dengan efek 3D nyata.
- **Tombol Balik (Flip 180°)**: Klik tombol putar di pojok atas untuk membalik kartu dan melihat **Tech ID Badge** di sisi belakang.

---

## 🤖 Ingin Menggunakan Model 3D Sendiri (Avatar 3D / Spline)?

Jika di kemudian hari Anda ingin menggunakan model 3D avatar tubuh penuh (misalnya dibuat dari **Ready Player Me**, **Blender**, atau **Spline 3D**):

1. **Format GLTF / GLB**:
   - Ekspor model 3D Anda dalam format `.glb`.
   - Simpan file di: `assets/models/avatar.glb`.
   - Di `js/main.js`, Anda cukup menambahkan GLTFLoader bawaan Three.js untuk memuatnya ke dalam `scene`.

2. **Spline 3D (Sangat Populer di Portofolio Modern)**:
   - Buat adegan karakter di [spline.design](https://spline.design).
   - Ekspor sebagai *Web Component* atau `<spline-viewer>`.
   - Pasang langsung di dalam elemen `#photo3dStage`.

---

## 🛠️ Checklist Rangkuman Peningkatan

- [x] **Tidak ada gambar rusak:** Mockup bespoke SVG berkualitas tinggi aktif untuk semua proyek & pengalaman yang belum diisi foto.
- [x] **Hero Showcase tidak lagi kotak kaku:** Tersedia 3 opsi estetik (Avatar Animasi, Kartu Kaca Holo 3D, dan 3D Tech Core).
- [x] **Fitur Live Preview Gambar:** Modal pengelola slot gambar untuk mencoba foto langsung di browser.
- [x] **Resume PDF Aktif:** File `assets/docs/CV-Arsyad-Grant-Saputro.pdf` sudah siap dan bisa diunduh tanpa error 404.
- [x] **Bilingual Lengkap:** Seluruh label baru mendukung Bahasa Indonesia (ID) & English (EN).
- [x] **Performa Optimal:** Render loop 3D ringan, responsif di HP/desktop, dan hemat baterai.

