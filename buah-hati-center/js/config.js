// =====================================================================
//  PENGATURAN SUPABASE  — hanya 2 baris ini yang perlu Anda isi.
//  Ambil di Supabase: Project Settings > API
//    - Project URL      -> SUPABASE_URL
//    - anon public key  -> SUPABASE_ANON_KEY   (aman ditaruh di sini; BUKAN service_role!)
// =====================================================================
export const SUPABASE_URL = "https://GANTI-DENGAN-PROJECT-ANDA.supabase.co";
export const SUPABASE_ANON_KEY = "GANTI-DENGAN-ANON-PUBLIC-KEY";

// =====================================================================
//  TAMPILAN & KONTAK (opsional, bisa diubah kapan saja)
// =====================================================================
// Logo: taruh file logo di folder /asset pada repo GitHub (mis. asset/logo.png).
// Jika nama/format file berbeda, ganti alamat di bawah. Jika file tidak ditemukan,
// situs otomatis memakai logo bawaan (tidak error).
export const LOGO_URL = "/asset/logo.png";
// true = tampilkan nama + tagline di samping logo. Pakai false bila logo Anda sudah memuat tulisan nama klinik.
export const LOGO_SHOW_TEXT = false;

// Google Maps — pilih salah satu cara agar PIN lokasi muncul (urutan prioritas dari atas):
// 1) MAPS_EMBED_URL : Google Maps > cari klinik > Bagikan > "Sematkan peta" > salin isi src="..." saja.
// 2) MAPS_LATLNG    : koordinat, mis. "5.5700,95.3600" (klik-tahan titik di Google Maps, angka muncul di atas).
// 3) kosong semua   : situs mencari "Klinik Fisioterapi Buah Hati Center, Banda Aceh" di Google Maps.
export const MAPS_EMBED_URL = "";
export const MAPS_LATLNG = "";
// Tombol "Buka di Google Maps" membuka tautan ini (link yang Anda bagikan).
export const MAPS_SHARE_URL = "https://share.google/eZMXNlfb1K9QzE9wT";
