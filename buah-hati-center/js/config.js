// =====================================================================
//  PENGATURAN SUPABASE  — hanya 2 baris ini yang perlu Anda isi.
//  Ambil di Supabase: Project Settings > API
//    - Project URL      -> SUPABASE_URL
//    - anon public key  -> SUPABASE_ANON_KEY   (aman ditaruh di sini; BUKAN service_role!)
// =====================================================================
export const SUPABASE_URL = "https://cmqkzdakiffdaaikwdac.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_LjNQxgN4giSBfs7fAAXHDQ_TNXn-Lbv";

// =====================================================================
//  TAMPILAN & KONTAK (opsional, bisa diubah kapan saja)
// =====================================================================
// Logo: taruh file logo di folder /asset pada repo GitHub (mis. asset/logo.png).
// Jika nama/format file berbeda, ganti alamat di bawah. Jika file tidak ditemukan,
// situs otomatis memakai logo bawaan (tidak error).
export const LOGO_URL = "/assets/img/logo-mark.svg";
// true = tampilkan nama + tagline di samping logo. Pakai false bila logo Anda sudah memuat tulisan nama klinik.
export const LOGO_SHOW_TEXT = true;

// Google Maps — pilih salah satu cara agar PIN lokasi muncul (urutan prioritas dari atas):
// 1) MAPS_EMBED_URL : Google Maps > cari klinik > Bagikan > "Sematkan peta" > salin isi src="..." saja.
// 2) MAPS_LATLNG    : koordinat, mis. "5.5700,95.3600" (klik-tahan titik di Google Maps, angka muncul di atas).
// 3) kosong semua   : situs mencari "Klinik Fisioterapi Buah Hati Center, Banda Aceh" di Google Maps.
export const MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d385.44550982740924!2d95.34588378334033!3d5.578017090006612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x304037a68d831179%3A0x4ec853bf175ae644!2sKlinik%20Fisioterapi%20Buah%20Hati%20Center!5e1!3m2!1sen!2sid!4v1796469163346!5m2!1sen!2sid";
export const MAPS_LATLNG = "5.578000, 95.345941";
// Tombol "Buka di Google Maps" membuka tautan ini (link yang Anda bagikan).
export const MAPS_SHARE_URL = "https://share.google/eZMXNlfb1K9QzE9wT";
