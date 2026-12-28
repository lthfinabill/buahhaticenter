// Dibuat otomatis. Daftar teks yang bisa diedit di panel admin.
export const CONTENT_PAGES = [
 {
  "key": "home",
  "label": "Beranda",
  "path": "/",
  "sections": [
   {
    "title": "Hero",
    "fields": [
     {
      "key": "hero_badge",
      "label": "Label kecil di atas judul",
      "type": "text",
      "def": "Klinik fisioterapi anak · Banda Aceh"
     },
     {
      "key": "hero_title",
      "label": "Judul (baris 1)",
      "type": "text",
      "def": "Optimalkan tumbuh kembang anak"
     },
     {
      "key": "hero_accent",
      "label": "Judul (kata berwarna)",
      "type": "text",
      "def": "dengan terapi yang aman dan nyaman"
     },
     {
      "key": "hero_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Layanan fisioterapi khusus anak yang berfokus pada tumbuh kembang, kemampuan motorik, dan pemulihan fungsi gerak, serta menjaga kesehatan dan kenyamanan anak."
     },
     {
      "key": "hero_cta1_text",
      "label": "Tombol utama - teks",
      "type": "text",
      "def": "Booking konsultasi"
     },
     {
      "key": "hero_cta1_url",
      "label": "Tombol utama - tautan",
      "type": "url",
      "def": "/contact#booking"
     },
     {
      "key": "hero_cta2_text",
      "label": "Tombol kedua - teks",
      "type": "text",
      "def": "Lihat layanan"
     },
     {
      "key": "hero_cta2_url",
      "label": "Tombol kedua - tautan",
      "type": "url",
      "def": "/services"
     },
     {
      "key": "hero_image",
      "label": "Gambar utama",
      "type": "image",
      "def": ""
     },
     {
      "key": "hero_image2",
      "label": "Gambar kecil kiri",
      "type": "image",
      "def": ""
     },
     {
      "key": "hero_image3",
      "label": "Gambar kecil kanan",
      "type": "image",
      "def": ""
     },
     {
      "key": "hero_caption",
      "label": "Keterangan di bawah gambar utama",
      "type": "text",
      "def": "Terapi yang aman dan nyaman"
     },
     {
      "key": "stat1_num",
      "label": "Angka 1",
      "type": "text",
      "def": "2"
     },
     {
      "key": "stat1_label",
      "label": "Label angka 1",
      "type": "text",
      "def": "fisioterapis anak"
     },
     {
      "key": "stat2_num",
      "label": "Angka 2",
      "type": "text",
      "def": "7"
     },
     {
      "key": "stat2_label",
      "label": "Label angka 2",
      "type": "text",
      "def": "layanan terapi"
     },
     {
      "key": "stat3_num",
      "label": "Angka 3",
      "type": "text",
      "def": ""
     },
     {
      "key": "stat3_label",
      "label": "Label angka 3",
      "type": "text",
      "def": ""
     },
     {
      "key": "marquee",
      "label": "Teks berjalan (pisahkan dengan koma)",
      "type": "text",
      "def": "Motorik, Tumbuh kembang, Postur, Kelainan bawaan, Makan & menelan, Massage bayi, Batuk pilek, Fungsi gerak"
     }
    ]
   },
   {
    "title": "About the Therapist",
    "fields": [
     {
      "key": "about_eyebrow",
      "label": "Label kecil",
      "type": "text",
      "def": "Tentang Buah Hati Center"
     },
     {
      "key": "about_title",
      "label": "Judul",
      "type": "text",
      "def": "Klinik fisioterapi yang fokus pada anak"
     },
     {
      "key": "about_text",
      "label": "Paragraf 1",
      "type": "area",
      "def": "Buah Hati Center memberikan layanan fisioterapi khusus anak yang berfokus pada optimalisasi tumbuh kembang, kemampuan motorik, pemulihan fungsi gerak, serta menjaga kesehatan dan kenyamanan anak melalui terapi yang aman dan nyaman."
     },
     {
      "key": "about_text2",
      "label": "Paragraf 2",
      "type": "area",
      "def": "Klinik kami dikelola oleh Ftr. Setiawati Pinem, SST.FT dan Raihan Putri Ramadhani, S.Tr.Kes., Ftr, dan berlokasi di Jeulingke, Banda Aceh."
     },
     {
      "key": "about_image",
      "label": "Gambar",
      "type": "image",
      "def": ""
     },
     {
      "key": "about_btn_text",
      "label": "Tombol - teks",
      "type": "text",
      "def": "Kenali tim kami"
     },
     {
      "key": "about_btn_url",
      "label": "Tombol - tautan",
      "type": "url",
      "def": "/about#therapists"
     }
    ]
   },
   {
    "title": "Our Services",
    "fields": [
     {
      "key": "services_eyebrow",
      "label": "Label kecil",
      "type": "text",
      "def": "Layanan kami"
     },
     {
      "key": "services_title",
      "label": "Judul",
      "type": "text",
      "def": "Melayani beragam kebutuhan tumbuh kembang anak"
     },
     {
      "key": "services_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Dari keterlambatan motorik hingga kelainan bawaan lahir, pilih layanan untuk mengetahui sasaran dan tujuannya."
     },
     {
      "key": "services_btn_text",
      "label": "Tombol - teks",
      "type": "text",
      "def": "Semua layanan"
     },
     {
      "key": "services_btn_url",
      "label": "Tombol - tautan",
      "type": "url",
      "def": "/services"
     }
    ]
   },
   {
    "title": "Why Choose Us",
    "fields": [
     {
      "key": "why_eyebrow",
      "label": "Label kecil",
      "type": "text",
      "def": "Mengapa Buah Hati Center"
     },
     {
      "key": "why_title",
      "label": "Judul",
      "type": "text",
      "def": "Terapi yang aman, nyaman, dan berfokus pada anak"
     },
     {
      "key": "why_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Kami percaya anak berkembang paling baik saat merasa aman, didengar, dan nyaman."
     },
     {
      "key": "why_image",
      "label": "Gambar",
      "type": "image",
      "def": ""
     },
     {
      "key": "why_quote",
      "label": "Kutipan besar",
      "type": "text",
      "def": "Setiap anak punya irama tumbuhnya sendiri. Tugas kami menemani, bukan memburu."
     }
    ]
   },
   {
    "title": "Parent Guide",
    "fields": [
     {
      "key": "guide_eyebrow",
      "label": "Label kecil",
      "type": "text",
      "def": "Parent Guide"
     },
     {
      "key": "guide_title",
      "label": "Judul",
      "type": "text",
      "def": "Bacaan singkat untuk orang tua"
     },
     {
      "key": "guide_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Panduan sederhana untuk orang tua seputar tumbuh kembang anak."
     },
     {
      "key": "guide_btn_text",
      "label": "Tombol - teks",
      "type": "text",
      "def": "Semua artikel"
     },
     {
      "key": "guide_btn_url",
      "label": "Tombol - tautan",
      "type": "url",
      "def": "/parent-guide"
     }
    ]
   },
   {
    "title": "Testimonials",
    "fields": [
     {
      "key": "testi_eyebrow",
      "label": "Label kecil",
      "type": "text",
      "def": ""
     },
     {
      "key": "testi_title",
      "label": "Judul",
      "type": "text",
      "def": ""
     }
    ]
   },
   {
    "title": "Call to Action",
    "fields": [
     {
      "key": "cta_title",
      "label": "Judul",
      "type": "text",
      "def": "Ada yang ingin ditanyakan tentang tumbuh kembang si kecil?"
     },
     {
      "key": "cta_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Hubungi kami untuk konsultasi dan informasi lebih lanjut. Kami siap membantu."
     },
     {
      "key": "cta_btn1_text",
      "label": "Tombol 1 - teks (WhatsApp)",
      "type": "text",
      "def": "Chat via WhatsApp"
     },
     {
      "key": "cta_btn2_text",
      "label": "Tombol 2 - teks",
      "type": "text",
      "def": "Booking konsultasi"
     },
     {
      "key": "cta_btn2_url",
      "label": "Tombol 2 - tautan",
      "type": "url",
      "def": "/contact#booking"
     }
    ]
   }
  ]
 },
 {
  "key": "about",
  "label": "Tentang",
  "path": "/about",
  "sections": [
   {
    "title": "About Our Practice",
    "fields": [
     {
      "key": "ab_eyebrow",
      "label": "Label kecil",
      "type": "text",
      "def": "Tentang klinik"
     },
     {
      "key": "ab_title",
      "label": "Judul halaman",
      "type": "text",
      "def": "Mendampingi anak tumbuh, bergerak, dan berkembang"
     },
     {
      "key": "ab_intro",
      "label": "Paragraf 1",
      "type": "area",
      "def": "Buah Hati Center adalah klinik fisioterapi khusus anak di Banda Aceh. Kami berfokus pada optimalisasi tumbuh kembang, kemampuan motorik, dan pemulihan fungsi gerak."
     },
     {
      "key": "ab_intro2",
      "label": "Paragraf 2",
      "type": "area",
      "def": "Kami membantu keluarga memahami kebutuhan anak melalui terapi yang aman dan nyaman."
     },
     {
      "key": "ab_image",
      "label": "Gambar",
      "type": "image",
      "def": ""
     },
     {
      "key": "vision_title",
      "label": "Judul visi",
      "type": "text",
      "def": "Visi"
     },
     {
      "key": "vision",
      "label": "Isi visi",
      "type": "area",
      "def": "Menjadi mitra tepercaya keluarga dalam mendukung tumbuh kembang dan kenyamanan anak."
     },
     {
      "key": "mission_title",
      "label": "Judul misi",
      "type": "text",
      "def": "Misi"
     },
     {
      "key": "approach_title",
      "label": "Judul pendekatan",
      "type": "text",
      "def": "Pendekatan kami"
     },
     {
      "key": "approach_text",
      "label": "Pengantar pendekatan",
      "type": "area",
      "def": "Empat prinsip yang kami pegang di setiap sesi."
     }
    ]
   },
   {
    "title": "Meet Our Therapists",
    "fields": [
     {
      "key": "th_title",
      "label": "Judul",
      "type": "text",
      "def": "Kenalan dengan para fisioterapis"
     },
     {
      "key": "th_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Klik kartu untuk melihat profil singkat."
     }
    ]
   },
   {
    "title": "Our Credentials",
    "fields": [
     {
      "key": "cr_title",
      "label": "Judul",
      "type": "text",
      "def": "Kredensial & pengembangan profesional"
     },
     {
      "key": "cr_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Kami terus belajar agar pendampingan yang diberikan mengikuti perkembangan ilmu terbaru."
     }
    ]
   }
  ]
 },
 {
  "key": "services",
  "label": "Layanan",
  "path": "/services",
  "sections": [
   {
    "title": "Halaman Layanan",
    "fields": [
     {
      "key": "sv_eyebrow",
      "label": "Label kecil",
      "type": "text",
      "def": "Layanan"
     },
     {
      "key": "sv_title",
      "label": "Judul",
      "type": "text",
      "def": "Layanan fisioterapi anak"
     },
     {
      "key": "sv_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Pilih layanan di bawah untuk memahami sasaran dan tujuan terapinya."
     },
     {
      "key": "sv_note_title",
      "label": "Judul kotak bawah",
      "type": "text",
      "def": "Kondisi anak Anda belum tercantum?"
     },
     {
      "key": "sv_note_text",
      "label": "Teks kotak bawah",
      "type": "area",
      "def": "Kami juga melayani kondisi dan gangguan lainnya yang disertai disfungsi gerakan dan masalah perkembangan motorik lainnya. Hubungi kami untuk konsultasi."
     }
    ]
   }
  ]
 },
 {
  "key": "guide",
  "label": "Parent Guide",
  "path": "/parent-guide",
  "sections": [
   {
    "title": "Halaman Parent Guide",
    "fields": [
     {
      "key": "pg_eyebrow",
      "label": "Label kecil",
      "type": "text",
      "def": "Parent Guide"
     },
     {
      "key": "pg_title",
      "label": "Judul",
      "type": "text",
      "def": "Panduan untuk orang tua"
     },
     {
      "key": "pg_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Artikel seputar tumbuh kembang, motorik, dan fisioterapi anak, ditulis sederhana dan bisa langsung diterapkan di rumah."
     },
     {
      "key": "pg_disclaimer",
      "label": "Catatan di akhir artikel",
      "type": "area",
      "def": "Artikel ini bersifat edukatif dan tidak menggantikan pemeriksaan langsung. Jika Anda khawatir dengan perkembangan anak, konsultasikan dengan tenaga kesehatan."
     }
    ]
   }
  ]
 },
 {
  "key": "contact",
  "label": "Kontak",
  "path": "/contact",
  "sections": [
   {
    "title": "Halaman Kontak",
    "fields": [
     {
      "key": "ct_eyebrow",
      "label": "Label kecil",
      "type": "text",
      "def": "Kontak"
     },
     {
      "key": "ct_title",
      "label": "Judul",
      "type": "text",
      "def": "Hubungi Buah Hati Center"
     },
     {
      "key": "ct_text",
      "label": "Deskripsi",
      "type": "area",
      "def": "Hubungi kami lewat WhatsApp untuk konsultasi dan info lebih lanjut, atau isi formulir booking dan kami akan menghubungi Anda."
     },
     {
      "key": "bk_title",
      "label": "Judul formulir",
      "type": "text",
      "def": "Booking / konsultasi"
     },
     {
      "key": "bk_text",
      "label": "Deskripsi formulir",
      "type": "area",
      "def": "Isi data singkat di bawah. Setelah terkirim, Anda bisa melanjutkan ke WhatsApp untuk konfirmasi jadwal."
     }
    ]
   }
  ]
 },
 {
  "key": "footer",
  "label": "Footer",
  "path": "/",
  "sections": [
   {
    "title": "Footer",
    "fields": [
     {
      "key": "footer_text",
      "label": "Teks footer",
      "type": "area",
      "def": "Layanan fisioterapi khusus anak di Banda Aceh, dengan terapi yang aman dan nyaman."
     },
     {
      "key": "footer_big",
      "label": "Tulisan besar footer",
      "type": "text",
      "def": "Buah Hati Center"
     },
     {
      "key": "footer_copy",
      "label": "Hak cipta",
      "type": "text",
      "def": "Seluruh hak cipta dilindungi."
     }
    ]
   }
  ]
 }
];
export const ITEM_KINDS = {
 "why": {
  "label": "Keunggulan",
  "hint": "Tampil di bagian Why Choose Us (Beranda).",
  "fields": [
   {
    "col": "title",
    "label": "Judul",
    "type": "text"
   },
   {
    "col": "body",
    "label": "Deskripsi",
    "type": "area"
   },
   {
    "col": "extra",
    "label": "Ikon",
    "type": "icon"
   }
  ],
  "tfields": [
   {
    "col": "title",
    "label": "Judul",
    "type": "text"
   },
   {
    "col": "body",
    "label": "Deskripsi",
    "type": "area"
   }
  ]
 },
 "approach": {
  "label": "Pendekatan",
  "hint": "Prinsip pelayanan di halaman Tentang.",
  "fields": [
   {
    "col": "title",
    "label": "Judul",
    "type": "text"
   },
   {
    "col": "body",
    "label": "Deskripsi",
    "type": "area"
   }
  ],
  "tfields": [
   {
    "col": "title",
    "label": "Judul",
    "type": "text"
   },
   {
    "col": "body",
    "label": "Deskripsi",
    "type": "area"
   }
  ]
 },
 "mission": {
  "label": "Misi",
  "hint": "Poin misi di halaman Tentang.",
  "fields": [
   {
    "col": "title",
    "label": "Poin misi",
    "type": "area"
   }
  ],
  "tfields": [
   {
    "col": "title",
    "label": "Poin misi",
    "type": "area"
   }
  ]
 },
 "credential": {
  "label": "Kredensial",
  "hint": "Sertifikasi, pelatihan, dan pencapaian praktik (halaman Tentang).",
  "fields": [
   {
    "col": "extra",
    "label": "Kategori",
    "type": "cat"
   },
   {
    "col": "title",
    "label": "Judul",
    "type": "text"
   },
   {
    "col": "body",
    "label": "Lembaga / tahun",
    "type": "text"
   }
  ],
  "tfields": [
   {
    "col": "title",
    "label": "Judul",
    "type": "text"
   },
   {
    "col": "body",
    "label": "Lembaga / tahun",
    "type": "text"
   }
  ]
 },
 "testimonial": {
  "label": "Testimoni",
  "hint": "Ulasan orang tua (Beranda). Gunakan testimoni asli dengan izin pemberi ulasan.",
  "fields": [
   {
    "col": "title",
    "label": "Nama",
    "type": "text"
   },
   {
    "col": "extra",
    "label": "Keterangan (mis. Ibu dari Naya, 3 th)",
    "type": "text"
   },
   {
    "col": "body",
    "label": "Isi ulasan",
    "type": "area"
   },
   {
    "col": "num",
    "label": "Bintang",
    "type": "rating"
   }
  ],
  "tfields": [
   {
    "col": "extra",
    "label": "Keterangan",
    "type": "text"
   },
   {
    "col": "body",
    "label": "Isi ulasan",
    "type": "area"
   }
  ]
 }
};
export const ICON_NAMES = ["heart", "shield", "home", "chat", "star", "puzzle", "sparkles", "users", "clock", "check"];
export const CRED_CATEGORIES = ["Sertifikasi", "Pelatihan & Workshop", "Pencapaian"];
export const SETTINGS_DEFAULTS = {
 "site_name": "Buah Hati Center",
 "site_tagline": "Klinik Fisioterapi Anak",
 "meta_description": "Buah Hati Center: klinik fisioterapi khusus anak di Jeulingke, Banda Aceh. Optimalisasi tumbuh kembang, kemampuan motorik, dan pemulihan fungsi gerak dengan terapi yang aman dan nyaman.",
 "wa_number": "6285261816409",
 "wa_message": "Halo Buah Hati Center, saya ingin bertanya tentang layanan fisioterapi anak.",
 "email": "",
 "phone": "0852-6181-6409",
 "address": "Gg. Rahmani, No. 9A, Jeulingke, Banda Aceh (Klinik Fisioterapi Buah Hati Center)",
 "maps_query": "Klinik Fisioterapi Buah Hati Center, Gg. Rahmani No. 9A, Jeulingke, Banda Aceh",
 "hours": "Jadwal praktik|Hubungi kami via WhatsApp",
 "instagram": "",
 "facebook": "",
 "tiktok": "",
 "youtube": "",
 "site_url": "",
 "og_image": "",
 "seo_noindex": "",
 "seo_home_title": "",
 "seo_home_desc": "",
 "seo_about_title": "",
 "seo_about_desc": "",
 "seo_services_title": "",
 "seo_services_desc": "",
 "seo_guide_title": "",
 "seo_guide_desc": "",
 "seo_contact_title": "",
 "seo_contact_desc": "",

 "phone2": "0821-8753-1270"
};
export const CONTENT_DEFAULTS = {
 "hero_badge": "Klinik fisioterapi anak · Banda Aceh",
 "hero_title": "Optimalkan tumbuh kembang anak",
 "hero_accent": "dengan terapi yang aman dan nyaman",
 "hero_text": "Layanan fisioterapi khusus anak yang berfokus pada tumbuh kembang, kemampuan motorik, dan pemulihan fungsi gerak, serta menjaga kesehatan dan kenyamanan anak.",
 "hero_cta1_text": "Booking konsultasi",
 "hero_cta1_url": "/contact#booking",
 "hero_cta2_text": "Lihat layanan",
 "hero_cta2_url": "/services",
 "hero_image": "",
 "hero_image2": "",
 "hero_image3": "",
 "hero_caption": "Terapi yang aman dan nyaman",
 "stat1_num": "2",
 "stat1_label": "fisioterapis anak",
 "stat2_num": "7",
 "stat2_label": "layanan terapi",
 "stat3_num": "",
 "stat3_label": "",
 "marquee": "Motorik, Tumbuh kembang, Postur, Kelainan bawaan, Makan & menelan, Massage bayi, Batuk pilek, Fungsi gerak",
 "about_eyebrow": "Tentang Buah Hati Center",
 "about_title": "Klinik fisioterapi yang fokus pada anak",
 "about_text": "Buah Hati Center memberikan layanan fisioterapi khusus anak yang berfokus pada optimalisasi tumbuh kembang, kemampuan motorik, pemulihan fungsi gerak, serta menjaga kesehatan dan kenyamanan anak melalui terapi yang aman dan nyaman.",
 "about_text2": "Klinik kami dikelola oleh Ftr. Setiawati Pinem, SST.FT dan Raihan Putri Ramadhani, S.Tr.Kes., Ftr, dan berlokasi di Jeulingke, Banda Aceh.",
 "about_image": "",
 "about_btn_text": "Kenali tim kami",
 "about_btn_url": "/about#therapists",
 "services_eyebrow": "Layanan kami",
 "services_title": "Melayani beragam kebutuhan tumbuh kembang anak",
 "services_text": "Dari keterlambatan motorik hingga kelainan bawaan lahir, pilih layanan untuk mengetahui sasaran dan tujuannya.",
 "services_btn_text": "Semua layanan",
 "services_btn_url": "/services",
 "why_eyebrow": "Mengapa Buah Hati Center",
 "why_title": "Terapi yang aman, nyaman, dan berfokus pada anak",
 "why_text": "Kami percaya anak berkembang paling baik saat merasa aman, didengar, dan nyaman.",
 "why_image": "",
 "why_quote": "Setiap anak punya irama tumbuhnya sendiri. Tugas kami menemani, bukan memburu.",
 "guide_eyebrow": "Panduan Orangtua",
 "guide_title": "Bacaan singkat untuk orang tua",
 "guide_text": "Panduan sederhana untuk orang tua seputar tumbuh kembang anak.",
 "guide_btn_text": "Semua artikel",
 "guide_btn_url": "/parent-guide",
 "testi_eyebrow": "",
 "testi_title": "",
 "cta_title": "Ada yang ingin ditanyakan tentang tumbuh kembang si kecil?",
 "cta_text": "Hubungi kami untuk konsultasi dan informasi lebih lanjut. Kami siap membantu.",
 "cta_btn1_text": "Chat via WhatsApp",
 "cta_btn2_text": "Booking konsultasi",
 "cta_btn2_url": "/contact#booking",
 "ab_eyebrow": "Tentang klinik",
 "ab_title": "Mendampingi anak tumbuh, bergerak, dan berkembang",
 "ab_intro": "Buah Hati Center adalah klinik fisioterapi khusus anak di Banda Aceh. Kami berfokus pada optimalisasi tumbuh kembang, kemampuan motorik, dan pemulihan fungsi gerak.",
 "ab_intro2": "Kami membantu keluarga memahami kebutuhan anak melalui terapi yang aman dan nyaman.",
 "ab_image": "",
 "vision_title": "Visi",
 "vision": "Menjadi mitra tepercaya keluarga dalam mendukung tumbuh kembang dan kenyamanan anak.",
 "mission_title": "Misi",
 "approach_title": "Pendekatan kami",
 "approach_text": "Empat prinsip yang kami pegang di setiap sesi.",
 "th_title": "Kenalan dengan para fisioterapis",
 "th_text": "Klik kartu untuk melihat profil singkat.",
 "cr_title": "Kredensial & pengembangan profesional",
 "cr_text": "Kami terus belajar agar pendampingan yang diberikan mengikuti perkembangan ilmu terbaru.",
 "sv_eyebrow": "Layanan",
 "sv_title": "Layanan fisioterapi anak",
 "sv_text": "Pilih layanan di bawah untuk memahami sasaran dan tujuan terapinya.",
 "sv_note_title": "Kondisi anak Anda belum tercantum?",
 "sv_note_text": "Kami juga melayani kondisi dan gangguan lainnya yang disertai disfungsi gerakan dan masalah perkembangan motorik lainnya. Hubungi kami untuk konsultasi.",
 "pg_eyebrow": "Panduan Orangtua",
 "pg_title": "Panduan untuk orang tua",
 "pg_text": "Artikel seputar tumbuh kembang, motorik, dan fisioterapi anak, ditulis sederhana dan bisa langsung diterapkan di rumah.",
 "pg_disclaimer": "Artikel ini bersifat edukatif dan tidak menggantikan pemeriksaan langsung. Jika Anda khawatir dengan perkembangan anak, konsultasikan dengan tenaga kesehatan.",
 "ct_eyebrow": "Kontak",
 "ct_title": "Hubungi Buah Hati Center",
 "ct_text": "Hubungi kami lewat WhatsApp untuk konsultasi dan info lebih lanjut, atau isi formulir booking dan kami akan menghubungi Anda.",
 "bk_title": "Booking / konsultasi",
 "bk_text": "Isi data singkat di bawah. Setelah terkirim, Anda bisa melanjutkan ke WhatsApp untuk konfirmasi jadwal.",
 "footer_text": "Layanan fisioterapi khusus anak di Banda Aceh, dengan terapi yang aman dan nyaman.",
 "footer_big": "Buah Hati Center",
 "footer_copy": "Seluruh hak cipta dilindungi."
};
export const SETTINGS_TR_KEYS = ["site_tagline", "meta_description", "hours"];
export const TRANSLATABLE = {"therapist": ["title", "specialty", "bio"], "service": ["name", "short", "goal", "suitable", "age_range", "duration"], "article": ["title", "summary", "body"], "category": ["name"]};
export const FIELD_LABEL = {"title": "Gelar / jabatan", "specialty": "Spesialisasi", "bio": "Deskripsi singkat", "name": "Nama", "short": "Deskripsi singkat", "goal": "Tujuan layanan", "suitable": "Cocok untuk (satu per baris)", "age_range": "Usia", "duration": "Durasi", "summary": "Ringkasan", "body": "Isi artikel"};
export const AREA_FIELDS = ["bio", "body", "goal", "short", "suitable", "summary"];
export const COLORS = ["mint", "peach", "lav", "butter", "sky", "rose"];
