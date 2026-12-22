# Kado Ulang Tahun Romantis (Kartu QR Code + Website Kenangan) 🎂💌

Folder ini berisi dua bagian utama:
1. **`index.html`** — Website ucapan ulang tahun interaktif (tema romantis Soft Pink / Cream / Polaroid) berisi sampul surat pembuka, ucapan, doa-doa, galeri foto pacar & foto bersama, musik lembut, serta fitur tiup lilin.
2. **`kartu-qr.html`** — Studio kartu ucapan siap cetak / simpan PDF (tersedia model **Kartu Ucapan Keepsake** dan **Tiket / Boarding Pass Cinta**) lengkap dengan **QR Code** dan **link yang bisa diklik**.

---

## 1. Cara Mengisi Foto & Mengedit Ucapan

1. Masukkan foto pacar dan foto bersama ke dalam folder `photos/`.
   - Nama default: `pacar-1.jpg`, `pacar-2.jpg`, `pacar-3.jpg`, `kita-1.jpg`, `kita-2.jpg`, `kita-3.jpg` (atau tambah sebanyak yang Anda mau).
2. Buka file **`config.js`** menggunakan editor teks (Notepad / VS Code) untuk mengubah:
   - Nama pacar & nama pengirim (`partnerName`, `senderName`)
   - Tanggal ulang tahun (`birthdayDate`)
   - Isi surat ucapan (`letterParagraphs`)
   - Daftar doa & harapan (`prayers`)
   - Daftar foto & caption (`partnerPhotos`, `togetherPhotos`)
   - Pesan rahasia setelah tiup lilin (`secretNote`)

---

## 2. Cara Membuat Link Website Supaya Bisa Di-Scan dari HP Pacar

Agar QR Code di kartu bisa dibuka dari HP pacar di mana saja, website (`index.html`, `styles.css`, `config.js`, dan folder `photos/`) perlu di-upload ke hosting gratis:

- **Cara paling cepat (tanpa akun ribet / drag-and-drop): Netlify Drop**
  1. Buka `https://app.netlify.com/drop`
  2. Tarik (drag & drop) seluruh folder `kado-ultah` ke halaman tersebut.
  3. Anda akan langsung mendapatkan link publik seperti `https://nama-unik.netlify.app`.
- **Alternatif lain:** GitHub Pages atau Vercel.

---

## 3. Cara Membuat Kartu QR Code Siap Cetak / Kirim PDF

1. Buka **`kartu-qr.html`** di browser (klik dua kali file-nya).
2. Tempel link website hasil hosting tadi ke kolom **Link Website Kado (Tujuan QR Code)** (atau simpan permanen di `websiteUrl` dalam `config.js`).
3. Pilih model kartu (**Kartu Ucapan Romantis** atau **Tiket Spesial / Boarding Pass Cinta**).
4. Klik **🖨️ Cetak Kartu / Simpan PDF**:
   - Untuk cetak fisik (ditempel di kado/bunga): pilih printer Anda.
   - Untuk kirim digital (WhatsApp/Email): pilih **Save as PDF / Simpan sebagai PDF** — di dalam PDF, QR Code bisa di-scan **dan** kotaknya juga bisa diklik langsung!
