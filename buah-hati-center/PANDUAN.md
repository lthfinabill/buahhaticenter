# Panduan Buah Hati Center — dari nol sampai online

Website ini berisi **HTML, CSS, dan JavaScript biasa** (tanpa Python, tanpa proses *build*).
Data (teks, artikel, foto, booking) disimpan di **Supabase**, dan website diterbitkan lewat **GitHub → Vercel**.
Anda mengelola isinya lewat halaman **`/admin`** di website Anda sendiri. Tidak perlu mengedit kode lagi setelah setup.

Total waktu setup sekitar 30–45 menit. Semua layanan di bawah punya paket gratis yang cukup untuk praktik kecil.

---

## Ringkasan alur

1. Buat proyek di **Supabase** → jalankan satu file SQL → buat akun admin.
2. Isi 2 baris di `js/config.js`.
3. Upload folder ini ke **GitHub**.
4. **Import** repositori itu di **Vercel**. Selesai.

---

## Langkah 1 — Siapkan Supabase

1. Daftar di <https://supabase.com> → **New project**. Beri nama bebas, buat *database password* (simpan), pilih region terdekat (mis. *Southeast Asia – Singapore*).
2. Tunggu proyek siap (± 2 menit).
3. Buka menu **SQL Editor** → **New query**.
4. Buka file `supabase/setup.sql` dengan Notepad. **Sebelum menyalin**, cari tulisan `GANTI-DENGAN-EMAIL-ADMIN@contoh.com` (baris ke-11) lalu ganti dengan **email yang akan Anda pakai untuk login admin**.
5. Salin **seluruh isi** file → tempel di SQL Editor → klik **Run**. Hasil yang benar: *Success. No rows returned*.
   Lalu buat **New query** baru, tempel seluruh isi `supabase/data-contoh.sql` (data contoh: teks, layanan, artikel), klik **Run**.
   Keduanya aman dijalankan ulang, data tidak akan ganda. Jika ada pesan error, catat tulisan **LINE** dan potongan SQL di bawahnya, lalu kirimkan ke pembuat website.
6. Buka **Authentication → Users → Add user → Create new user**.
   Isi **email yang sama persis** dengan langkah 4, buat password, dan centang **Auto Confirm User**.
7. (Disarankan) **Authentication → Sign In / Providers** (atau *Settings*) → matikan **Allow new users to sign up**, agar tidak ada orang asing yang bisa mendaftar.
8. Buka **Project Settings → API** (atau *API Keys*). Catat dua hal:
   - **Project URL** — bentuknya `https://xxxx.supabase.co`
   - **Anon / publishable key** — kunci panjang berawalan `eyJ...` atau `sb_publishable_...`
   > Jangan pernah memakai kunci **service_role** / **secret**. Kunci anon/publishable aman dipasang di website karena akses dibatasi aturan keamanan (RLS) dari `setup.sql`.

## Langkah 2 — Isi `js/config.js`

Buka `js/config.js` dan ganti dua baris:

```js
export const SUPABASE_URL = "https://xxxx.supabase.co";
export const SUPABASE_ANON_KEY = "eyJ... atau sb_publishable_...";
```

## Langkah 3 — Upload ke GitHub

1. Daftar/login di <https://github.com> → **New repository** (boleh *Private*) → beri nama, mis. `langkah-kecil`.
2. Klik **uploading an existing file**, lalu seret **seluruh isi folder ini** (bukan folder induknya; `index.html`, `vercel.json`, `css`, `js`, dst. harus ada di tingkat paling atas) → **Commit changes**.

## Langkah 4 — Terbitkan di Vercel

1. Daftar di <https://vercel.com> dengan akun GitHub → **Add New… → Project** → pilih repositori tadi → **Import**.
2. Pengaturan biarkan bawaan (*Framework Preset: Other*, tanpa Build Command, tanpa Output Directory) → **Deploy**.
3. Setelah selesai, Anda mendapat alamat seperti `https://langkah-kecil.vercel.app`.
   - Website: alamat itu
   - Admin: alamat itu + `/admin`
4. Setiap kali Anda mengubah file di GitHub (mis. `js/config.js`), Vercel otomatis menerbitkan ulang.

> Opsional: di Vercel → **Settings → Functions → Region** tidak diperlukan; situs ini statis sehingga cepat di mana saja.

---

## Memakai panel admin (`/admin`)

Masuk dengan email + password dari langkah 6. Menu:

| Menu | Fungsinya |
|---|---|
| **Overview** | Ringkasan, daftar **booking masuk** (ubah status, hubungi via WhatsApp), aksi cepat |
| **Website Content** | Edit semua teks & gambar per halaman (Beranda, Tentang, Layanan, Parent Guide, Kontak, Footer) dengan pratinjau langsung; tab *Keunggulan, Pendekatan, Misi, Kredensial, Testimoni* untuk daftar berulang |
| **Therapists** | Tambah/ubah/hapus profil terapis, foto, urutan, tampil/sembunyi |
| **Services** | Kelola layanan, warna kartu, layanan unggulan, urutan |
| **Parent Guide / Articles** | Tulis artikel (draft/published, tanggal terjadwal), kategori, SEO ringkasan, pratinjau |
| **Media Library** | Unggah/ganti/hapus gambar (otomatis dikecilkan ke ≤1600px WebP) |
| **Website Settings** | Nama praktik, nomor WhatsApp, alamat, jam buka, media sosial, deskripsi SEO, ganti password |

**Bahasa.** Website berbahasa Indonesia; pengunjung bisa memilih **EN** atau **ACE** dari menu bahasa. Di panel admin, pilih tab bahasa (Indonesia / English / Basa Acèh) untuk menulis terjemahannya. Kolom terjemahan yang kosong otomatis memakai teks Indonesia.

---

## Isi website yang sudah diambil dari poster

Nama, alamat (Gg. Rahmani No. 9A, Jeulingke, Banda Aceh), dua nomor telepon (WhatsApp memakai 0852-6181-6409), nama kedua fisioterapis, deskripsi klinik, dan ketujuh layanan sudah dimasukkan dari poster Buah Hati Center.
Belum ada di poster, jadi dikosongkan atau diberi teks netral: **jam praktik, email, media sosial, foto asli fisioterapis, foto klinik, testimoni, dan sertifikasi**. Isi lewat panel admin kapan saja; bagian yang kosong (testimoni, kredensial, email, media sosial) otomatis tidak ditampilkan.

## Yang WAJIB dilakukan sebelum dipublikasikan

- **Periksa semua teks.** Teks "Pendekatan kami", "Misi", dan artikel Parent Guide adalah contoh umum, bukan berasal dari poster. Sesuaikan dengan klinik Anda. Karena ini website layanan kesehatan, informasi harus akurat dan testimoni (bila ditambahkan) harus asli.
- **Ganti ilustrasi** fisioterapis dan foto lain dengan foto asli lewat Media Library.
- **Terjemahan Basa Acèh adalah draf.** Mohon ditinjau penutur asli sebelum dipakai resmi.
- **Artikel Parent Guide** hanya informasi umum; pastikan isinya ditinjau oleh fisioterapis Anda.
- Buka `sitemap.xml` dan `robots.txt`, ganti `GANTI-DOMAIN-ANDA.vercel.app` dengan alamat website Anda. Isi juga **Alamat website** di *Website Settings*.
- Logo saat ini berupa ikon sederhana buatan sendiri (hati di dalam lingkaran). Untuk memakai logo asli klinik, ganti `assets/img/favicon.svg` dan ikon di `js/core.js` (fungsi `mark`).

## Penyelesaian masalah

| Gejala | Penyebab & solusi |
|---|---|
| Website menampilkan "belum terhubung ke Supabase" | `js/config.js` belum diisi / salah salin. Periksa URL dan kunci. |
| "Data belum bisa dimuat" | `setup.sql` belum dijalankan, atau URL/kunci salah. |
| Login admin: "Email atau password salah" | Pastikan user dibuat di **Authentication → Users** dan *Auto Confirm* dicentang. |
| Login berhasil tapi "belum terdaftar sebagai admin" | Email di tabel `admins` berbeda dengan email login. Di **Table Editor → admins** perbaiki emailnya. |
| Unggah gambar gagal | Pastikan bagian *storage* di `setup.sql` ikut dijalankan (bucket `media`). Jalankan ulang file SQL, aman. |
| Mengganti gambar tidak langsung terlihat | Cache browser (maks. 1 jam). Muat ulang dengan Ctrl+F5. |

## Catatan teknis (untuk yang penasaran)

- Halaman digambar oleh JavaScript di browser dari data Supabase. Google bisa membaca ini, tetapi pratinjau tautan di WhatsApp/media sosial memakai judul dasar website, bukan judul artikel tertentu. Jika kelak SEO per-artikel sangat penting, bisa ditingkatkan ke pembuatan halaman statis.
- Keamanan: kunci di `config.js` hanya bisa **membaca konten tampil** dan **mengirim booking**. Mengubah data memerlukan login dengan email yang terdaftar di tabel `admins` (aturan RLS di `setup.sql`).
- Struktur: `index.html` dst. = kerangka halaman; `js/public.js` = tampilan publik; `js/admin.js` = panel admin; `js/db.js` = penghubung Supabase; `css/` = tampilan; `assets/seed/` = ilustrasi contoh; `supabase/setup.sql` = database.

---

## Logo, peta, dan booking WhatsApp (pembaruan)

- **Logo**: taruh di folder `asset/` (mis. `asset/logo.png`). Nama lain? ubah `LOGO_URL` di `js/config.js`. Bila logo sudah memuat tulisan nama klinik, biarkan `LOGO_SHOW_TEXT = false`.
- **Pin Google Maps**: isi salah satu `MAPS_EMBED_URL` (dari Bagikan → Sematkan peta → salin isi `src`) atau `MAPS_LATLNG` (koordinat) di `js/config.js`.
- **Booking**: form di halaman Kontak kini hanya menyusun pesan lalu membuka WhatsApp ke nomor klinik (`wa_number` di Admin → Pengaturan). Pesan tidak disimpan ke database.
