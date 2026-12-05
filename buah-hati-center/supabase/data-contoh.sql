-- =====================================================================
--  LANGKAH 2 dari 2 · DATA CONTOH Buah Hati Center
--  Jalankan SETELAH setup.sql berhasil. Supabase > SQL Editor > New query > tempel SELURUH isi file ini > Run.
--  Data hanya dimasukkan bila tabelnya masih kosong, jadi aman dijalankan ulang. Semua bisa diubah lewat panel /admin.
-- =====================================================================

do $$ begin
  if not exists (select 1 from settings) then
    insert into settings (key, value, tr) values
  ('site_name', 'Buah Hati Center', '{}'::jsonb),
  ('site_tagline', 'Klinik Fisioterapi Anak', '{"en": "Pediatric Physiotherapy Clinic", "ace": "Klinik Fisioterapi Aneuk"}'::jsonb),
  ('meta_description', 'Buah Hati Center: klinik fisioterapi khusus anak di Jeulingke, Banda Aceh. Optimalisasi tumbuh kembang, kemampuan motorik, dan pemulihan fungsi gerak dengan terapi yang aman dan nyaman.', '{"en": "Buah Hati Center: a pediatric physiotherapy clinic in Jeulingke, Banda Aceh. Supporting child development, motor skills, and recovery of movement through safe, comfortable therapy.", "ace": "Buah Hati Center: klinik fisioterapi aneuk di Jeulingke, Banda Aceh. Peuoptimal tumbôh kembang, kemampuan motorik, ngon pulèh fungsi jak ngon terapi nyang aman ngon nyaman."}'::jsonb),
  ('wa_number', '6285261816409', '{}'::jsonb),
  ('wa_message', 'Halo Buah Hati Center, saya ingin bertanya tentang layanan fisioterapi anak.', '{}'::jsonb),
  ('email', '', '{}'::jsonb),
  ('phone', '0852-6181-6409', '{}'::jsonb),
  ('address', 'Gg. Rahmani, No. 9A, Jeulingke, Banda Aceh (Klinik Fisioterapi Buah Hati Center)', '{}'::jsonb),
  ('maps_query', 'Klinik Fisioterapi Buah Hati Center, Gg. Rahmani No. 9A, Jeulingke, Banda Aceh', '{}'::jsonb),
  ('hours', 'Jadwal praktik|Hubungi kami via WhatsApp', '{"en": "Practice schedule|Contact us via WhatsApp", "ace": "Jadwai praktek|Hubungi kamoe lewat WhatsApp"}'::jsonb),
  ('instagram', '', '{}'::jsonb),
  ('facebook', '', '{}'::jsonb),
  ('tiktok', '', '{}'::jsonb),
  ('youtube', '', '{}'::jsonb),
  ('site_url', '', '{}'::jsonb),
  ('phone2', '0821-8753-1270', '{}'::jsonb);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from content) then
    insert into content (key, value, tr) values
  ('hero_badge', 'Klinik fisioterapi anak · Banda Aceh', '{"en": "Pediatric physiotherapy clinic · Banda Aceh", "ace": "Klinik fisioterapi aneuk · Banda Aceh"}'::jsonb),
  ('hero_title', 'Optimalkan tumbuh kembang anak', '{"en": "Support your child''s development", "ace": "Peuoptimal tumbôh kembang aneuk"}'::jsonb),
  ('hero_accent', 'dengan terapi yang aman dan nyaman', '{"en": "with safe and comfortable therapy", "ace": "ngon terapi nyang aman ngon nyaman"}'::jsonb),
  ('hero_text', 'Layanan fisioterapi khusus anak yang berfokus pada tumbuh kembang, kemampuan motorik, dan pemulihan fungsi gerak, serta menjaga kesehatan dan kenyamanan anak.', '{"en": "Physiotherapy dedicated to children, focusing on development, motor skills, and recovery of movement, while keeping your child healthy and comfortable.", "ace": "Layanan fisioterapi khusus aneuk nyang fokus bak tumbôh kembang, kemampuan motorik, ngon pulèh fungsi jak, seubab jaga kesehatan ngon kenyamanan aneuk."}'::jsonb),
  ('hero_cta1_text', 'Booking konsultasi', '{"en": "Book a consultation", "ace": "Booking konsultasi"}'::jsonb),
  ('hero_cta1_url', '/contact#booking', '{}'::jsonb),
  ('hero_cta2_text', 'Lihat layanan', '{"en": "See services", "ace": "Kalon layanan"}'::jsonb),
  ('hero_cta2_url', '/services', '{}'::jsonb),
  ('hero_image', 'seed/hero-main.svg', '{}'::jsonb),
  ('hero_image2', 'seed/hero-left.svg', '{}'::jsonb),
  ('hero_image3', 'seed/hero-right.svg', '{}'::jsonb),
  ('hero_caption', 'Terapi yang aman dan nyaman', '{"en": "Safe and comfortable therapy", "ace": "Terapi nyang aman ngon nyaman"}'::jsonb),
  ('stat1_num', '2', '{}'::jsonb),
  ('stat1_label', 'fisioterapis anak', '{"en": "pediatric physiotherapists", "ace": "fisioterapis aneuk"}'::jsonb),
  ('stat2_num', '7', '{}'::jsonb),
  ('stat2_label', 'layanan terapi', '{"en": "therapy services", "ace": "layanan terapi"}'::jsonb),
  ('stat3_num', '', '{}'::jsonb),
  ('stat3_label', '', '{}'::jsonb),
  ('marquee', 'Motorik, Tumbuh kembang, Postur, Kelainan bawaan, Makan & menelan, Massage bayi, Batuk pilek, Fungsi gerak', '{"en": "Motor skills, Development, Posture, Congenital conditions, Feeding & swallowing, Baby massage, Cough & cold, Movement function", "ace": "Motorik, Tumbôh kembang, Postur, Kelainan bawaan, Makan & menelan, Massage bayi, Batok pilek, Fungsi jak"}'::jsonb),
  ('about_eyebrow', 'Tentang Buah Hati Center', '{"en": "About Buah Hati Center", "ace": "Peukara Buah Hati Center"}'::jsonb),
  ('about_title', 'Klinik fisioterapi yang fokus pada anak', '{"en": "A physiotherapy clinic that focuses on children", "ace": "Klinik fisioterapi nyang fokus bak aneuk"}'::jsonb),
  ('about_text', 'Buah Hati Center memberikan layanan fisioterapi khusus anak yang berfokus pada optimalisasi tumbuh kembang, kemampuan motorik, pemulihan fungsi gerak, serta menjaga kesehatan dan kenyamanan anak melalui terapi yang aman dan nyaman.', '{"en": "Buah Hati Center provides physiotherapy dedicated to children, focusing on optimising development and motor skills, recovering movement function, and keeping children healthy and comfortable through safe and comfortable therapy.", "ace": "Buah Hati Center bri layanan fisioterapi khusus aneuk nyang fokus bak peuoptimal tumbôh kembang, kemampuan motorik, pulèh fungsi jak, ngon jaga kesehatan ngon kenyamanan aneuk lewat terapi nyang aman ngon nyaman."}'::jsonb),
  ('about_text2', 'Klinik kami dikelola oleh Ftr. Setiawati Pinem, SST.FT dan Raihan Putri Ramadhani, S.Tr.Kes., Ftr, dan berlokasi di Jeulingke, Banda Aceh.', '{"en": "Our clinic is run by Ftr. Setiawati Pinem, SST.FT and Raihan Putri Ramadhani, S.Tr.Kes., Ftr, and is located in Jeulingke, Banda Aceh.", "ace": "Klinik kamoe geupeuurôh le Ftr. Setiawati Pinem, SST.FT ngon Raihan Putri Ramadhani, S.Tr.Kes., Ftr, ngon na di Jeulingke, Banda Aceh."}'::jsonb),
  ('about_image', 'seed/about-practice.svg', '{}'::jsonb),
  ('about_btn_text', 'Kenali tim kami', '{"en": "Meet our team", "ace": "Kenai tim kamoe"}'::jsonb),
  ('about_btn_url', '/about#therapists', '{}'::jsonb),
  ('services_eyebrow', 'Layanan kami', '{"en": "Our services", "ace": "Layanan kamoe"}'::jsonb),
  ('services_title', 'Melayani beragam kebutuhan tumbuh kembang anak', '{"en": "Caring for a wide range of child development needs", "ace": "Layani meuseubeulah keuneubah tumbôh kembang aneuk"}'::jsonb),
  ('services_text', 'Dari keterlambatan motorik hingga kelainan bawaan lahir, pilih layanan untuk mengetahui sasaran dan tujuannya.', '{"en": "From motor delays to congenital conditions, explore each service to see who it is for and what it aims to do.", "ace": "Dari teulambat motorik sampoe kelainan bawaan lahe, pileh layanan keu teupeu sasaran ngon tujuan jih."}'::jsonb),
  ('services_btn_text', 'Semua layanan', '{"en": "All services", "ace": "Mandum layanan"}'::jsonb),
  ('services_btn_url', '/services', '{}'::jsonb),
  ('why_eyebrow', 'Mengapa Buah Hati Center', '{"en": "Why Buah Hati Center", "ace": "Pakon Buah Hati Center"}'::jsonb),
  ('why_title', 'Terapi yang aman, nyaman, dan berfokus pada anak', '{"en": "Therapy that is safe, comfortable, and child-focused", "ace": "Terapi nyang aman, nyaman, ngon fokus bak aneuk"}'::jsonb),
  ('why_text', 'Kami percaya anak berkembang paling baik saat merasa aman, didengar, dan nyaman.', '{"en": "We believe children grow best when they feel safe, heard, and comfortable.", "ace": "Kamoe yakin aneuk berkembang paléng got intan geurasa aman, geudeungo, ngon nyaman."}'::jsonb),
  ('why_image', 'seed/why-us.svg', '{}'::jsonb),
  ('why_quote', 'Setiap anak punya irama tumbuhnya sendiri. Tugas kami menemani, bukan memburu.', '{"en": "Every child grows at their own rhythm. Our job is to walk beside them, not to rush them.", "ace": "Tiep aneuk na irama tumbôh droe teuh. Tugas kamoe nakeuh jak meusajan, bukon peugot ji cépat-cépat."}'::jsonb),
  ('guide_eyebrow', 'Parent Guide', '{"en": "Parent Guide", "ace": "Panduan Ureuëng Tuha"}'::jsonb),
  ('guide_title', 'Bacaan singkat untuk orang tua', '{"en": "Short reads for parents", "ace": "Bacaan paneuk keu ureuëng tuha"}'::jsonb),
  ('guide_text', 'Panduan sederhana untuk orang tua seputar tumbuh kembang anak.', '{"en": "Simple guides for parents about child development.", "ace": "Panduan sederhana keu ureuëng tuha seuputa tumbôh kembang aneuk."}'::jsonb),
  ('guide_btn_text', 'Semua artikel', '{"en": "All articles", "ace": "Mandum artikel"}'::jsonb),
  ('guide_btn_url', '/parent-guide', '{}'::jsonb),
  ('testi_eyebrow', '', '{}'::jsonb),
  ('testi_title', '', '{}'::jsonb),
  ('cta_title', 'Ada yang ingin ditanyakan tentang tumbuh kembang si kecil?', '{"en": "Have a question about your little one''s development?", "ace": "Na nyang geutanyong peukara tumbôh kembang aneuk?"}'::jsonb),
  ('cta_text', 'Hubungi kami untuk konsultasi dan informasi lebih lanjut. Kami siap membantu.', '{"en": "Contact us for a consultation and more information. We are happy to help.", "ace": "Hubong kamoe keu konsultasi ngon informasi leubèh lanjut. Kamoe sedia tulông."}'::jsonb),
  ('cta_btn1_text', 'Chat via WhatsApp', '{"en": "Chat on WhatsApp", "ace": "Chat meulalui WhatsApp"}'::jsonb),
  ('cta_btn2_text', 'Booking konsultasi', '{"en": "Book a consultation", "ace": "Booking konsultasi"}'::jsonb),
  ('cta_btn2_url', '/contact#booking', '{}'::jsonb),
  ('ab_eyebrow', 'Tentang klinik', '{"en": "About the clinic", "ace": "Peukara klinik"}'::jsonb),
  ('ab_title', 'Mendampingi anak tumbuh, bergerak, dan berkembang', '{"en": "Supporting children to grow, move, and thrive", "ace": "Dampeng aneuk tumbôh, jak, ngon berkembang"}'::jsonb),
  ('ab_intro', 'Buah Hati Center adalah klinik fisioterapi khusus anak di Banda Aceh. Kami berfokus pada optimalisasi tumbuh kembang, kemampuan motorik, dan pemulihan fungsi gerak.', '{"en": "Buah Hati Center is a pediatric physiotherapy clinic in Banda Aceh. We focus on optimising development, motor skills, and recovery of movement function.", "ace": "Buah Hati Center nakeuh klinik fisioterapi khusus aneuk di Banda Aceh. Kamoe fokus bak peuoptimal tumbôh kembang, kemampuan motorik, ngon pulèh fungsi jak."}'::jsonb),
  ('ab_intro2', 'Kami membantu keluarga memahami kebutuhan anak melalui terapi yang aman dan nyaman.', '{"en": "We help families understand their child''s needs through safe and comfortable therapy.", "ace": "Kamoe tulông keluarga teupeu keuneubah aneuk lewat terapi nyang aman ngon nyaman."}'::jsonb),
  ('ab_image', 'seed/about-practice.svg', '{}'::jsonb),
  ('vision_title', 'Visi', '{"en": "Vision", "ace": "Visi"}'::jsonb),
  ('vision', 'Menjadi mitra tepercaya keluarga dalam mendukung tumbuh kembang dan kenyamanan anak.', '{"en": "To be a trusted partner for families in supporting children''s development and comfort.", "ace": "Jeut keu mitra nyang dipateh keu keluarga bak dukong tumbôh kembang ngon kenyamanan aneuk."}'::jsonb),
  ('mission_title', 'Misi', '{"en": "Mission", "ace": "Misi"}'::jsonb),
  ('approach_title', 'Pendekatan kami', '{"en": "Our approach", "ace": "Pendekatan kamoe"}'::jsonb),
  ('approach_text', 'Empat prinsip yang kami pegang di setiap sesi.', '{"en": "Four principles we hold in every session.", "ace": "Peut prinsip nyang kamoe peugah bak tiep sesi."}'::jsonb),
  ('th_title', 'Kenalan dengan para fisioterapis', '{"en": "Meet the physiotherapists", "ace": "Kenai fisioterapis kamoe"}'::jsonb),
  ('th_text', 'Klik kartu untuk melihat profil singkat.', '{"en": "Click a card to see a short profile.", "ace": "Klik kartu keu ngieng profil singkat."}'::jsonb),
  ('cr_title', 'Kredensial & pengembangan profesional', '{"en": "Credentials & professional development", "ace": "Kredensial & peungeumbangan profesional"}'::jsonb),
  ('cr_text', 'Kami terus belajar agar pendampingan yang diberikan mengikuti perkembangan ilmu terbaru.', '{"en": "We keep learning so the care we give follows the latest developments in the field.", "ace": "Kamoe teuma beuet mangat pendampingan nyang kamoe bri meuikot perkembangan ilmu nyang paléng barô."}'::jsonb),
  ('sv_eyebrow', 'Layanan', '{"en": "Services", "ace": "Layanan"}'::jsonb),
  ('sv_title', 'Layanan fisioterapi anak', '{"en": "Pediatric physiotherapy services", "ace": "Layanan fisioterapi aneuk"}'::jsonb),
  ('sv_text', 'Pilih layanan di bawah untuk memahami sasaran dan tujuan terapinya.', '{"en": "Choose a service below to see who it is for and what it aims to do.", "ace": "Pileh layanan di ubah keu teupeu sasaran ngon tujuan terapi."}'::jsonb),
  ('sv_note_title', 'Kondisi anak Anda belum tercantum?', '{"en": "Your child''s condition is not listed?", "ace": "Kondisi aneuk gata goh na?"}'::jsonb),
  ('sv_note_text', 'Kami juga melayani kondisi dan gangguan lainnya yang disertai disfungsi gerakan dan masalah perkembangan motorik lainnya. Hubungi kami untuk konsultasi.', '{"en": "We also care for other conditions and disorders accompanied by movement dysfunction and other motor development problems. Contact us for a consultation.", "ace": "Kamoe jiteuk layani kondisi ngon gangguan laen nyang na disfungsi jak ngon masalah perkembangan motorik laen. Hubong kamoe keu konsultasi."}'::jsonb),
  ('pg_eyebrow', 'Parent Guide', '{"en": "Parent Guide", "ace": "Panduan Ureuëng Tuha"}'::jsonb),
  ('pg_title', 'Panduan untuk orang tua', '{"en": "A guide for parents", "ace": "Panduan keu ureuëng tuha"}'::jsonb),
  ('pg_text', 'Artikel seputar tumbuh kembang, motorik, dan fisioterapi anak, ditulis sederhana dan bisa langsung diterapkan di rumah.', '{"en": "Articles on growth, motor skills, and children''s physiotherapy, written simply and ready to apply at home.", "ace": "Artikel bab tumbôh kembang, motorik, ngon fisioterapi aneuk, geutuleh sederhana ngon jeut laju neucuba di rumoh."}'::jsonb),
  ('pg_disclaimer', 'Artikel ini bersifat edukatif dan tidak menggantikan pemeriksaan langsung. Jika Anda khawatir dengan perkembangan anak, konsultasikan dengan tenaga kesehatan.', '{"en": "This article is educational and does not replace an in-person examination. If you are concerned about your child''s development, please consult a health professional.", "ace": "Artikel nyoe bersifat edukatif ngon hana geuganto pemeriksaan langsung. meunyoe neupike bab perkembangan aneuk, neukonsultasi ngon tenaga kesehatan."}'::jsonb),
  ('ct_eyebrow', 'Kontak', '{"en": "Contact", "ace": "Hubông"}'::jsonb),
  ('ct_title', 'Hubungi Buah Hati Center', '{"en": "Contact Buah Hati Center", "ace": "Hubong Buah Hati Center"}'::jsonb),
  ('ct_text', 'Hubungi kami lewat WhatsApp untuk konsultasi dan info lebih lanjut, atau isi formulir booking dan kami akan menghubungi Anda.', '{"en": "Reach us on WhatsApp for consultation and more information, or fill in the booking form and we will contact you.", "ace": "Hubong kamoe lewat WhatsApp keu konsultasi ngon info leubèh lanjut, atawa isi formulir booking, kamoe teurimong gata."}'::jsonb),
  ('bk_title', 'Booking / konsultasi', '{"en": "Booking / consultation", "ace": "Booking / konsultasi"}'::jsonb),
  ('bk_text', 'Isi data singkat di bawah. Setelah terkirim, Anda bisa melanjutkan ke WhatsApp untuk konfirmasi jadwal.', '{"en": "Fill in a few details below. Once sent, you can continue to WhatsApp to confirm the schedule.", "ace": "Neu-isi data paneuk di toe. Lheuh geukirém, droeneuh jeut lanjut u WhatsApp keu konfirmasi jadwal."}'::jsonb),
  ('footer_text', 'Layanan fisioterapi khusus anak di Banda Aceh, dengan terapi yang aman dan nyaman.', '{"en": "Dedicated pediatric physiotherapy in Banda Aceh, with safe and comfortable therapy.", "ace": "Layanan fisioterapi khusus aneuk di Banda Aceh, ngon terapi nyang aman ngon nyaman."}'::jsonb),
  ('footer_big', 'Buah Hati Center', '{"en": "Buah Hati Center", "ace": "Buah Hati Center"}'::jsonb),
  ('footer_copy', 'Seluruh hak cipta dilindungi.', '{"en": "All rights reserved.", "ace": "Mandum hak geupeulindông."}'::jsonb);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from categories) then
    insert into categories (slug, name, tr) values
  ('tumbuh-kembang', 'Tumbuh Kembang', '{"en": {"name": "Growth & Development"}, "ace": {"name": "Tumbôh Kembang"}}'::jsonb),
  ('motorik', 'Motorik', '{"en": {"name": "Motor Skills"}, "ace": {"name": "Motorik"}}'::jsonb),
  ('tips-di-rumah', 'Tips di Rumah', '{"en": {"name": "Tips at Home"}, "ace": {"name": "Tips di Rumoh"}}'::jsonb),
  ('edukasi-fisioterapi', 'Edukasi Fisioterapi', '{"en": {"name": "Physiotherapy Education"}, "ace": {"name": "Edukasi Fisioterapi"}}'::jsonb);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from items) then
    insert into items (kind, title, body, extra, num, sort_order, tr) values
  ('why', 'Khusus anak', 'Seluruh layanan kami ditujukan untuk bayi dan anak.', 'sparkles', 5, 0, '{"en": {"title": "Child-focused", "body": "All our services are dedicated to babies and children."}, "ace": {"title": "Khusus aneuk", "body": "Mandum layanan kamoe keu bayi ngon aneuk."}}'::jsonb),
  ('why', 'Aman & nyaman', 'Terapi dilakukan dengan aman dan membuat anak merasa nyaman.', 'shield', 5, 1, '{"en": {"title": "Safe & comfortable", "body": "Therapy is delivered safely and keeps children comfortable."}, "ace": {"title": "Aman & nyaman", "body": "Terapi geupeuget ngon aman ngon peugot aneuk geurasa nyaman."}}'::jsonb),
  ('why', 'Beragam kondisi', 'Dari keterlambatan motorik hingga kelainan bawaan lahir.', 'heart', 5, 2, '{"en": {"title": "Many conditions", "body": "From motor delays to congenital conditions."}, "ace": {"title": "Meuseubeulah kondisi", "body": "Dari teulambat motorik sampoe kelainan bawaan lahe."}}'::jsonb),
  ('why', 'Bersama orang tua', 'Kami berkomunikasi dengan orang tua agar terapi berjalan baik.', 'users', 5, 3, '{"en": {"title": "Together with parents", "body": "We keep parents informed so therapy goes well."}, "ace": {"title": "Meusama ureuëng tuha", "body": "Kamoe meukomunikasi ngon ureuëng tuha mangat terapi jeut got."}}'::jsonb),
  ('approach', 'Dengarkan dulu', 'Kami mulai dengan memahami cerita, kekhawatiran, dan tujuan keluarga.', '', 5, 0, '{"en": {"title": "Listen first", "body": "We begin by understanding the family''s story, worries, and goals."}, "ace": {"title": "Deungo phôn", "body": "Kamoe peuphon ngon teupeu carita, keupike, ngon tujuan keluarga."}}'::jsonb),
  ('approach', 'Nilai menyeluruh', 'Asesmen gerak, kekuatan, keseimbangan, dan cara anak bermain.', '', 5, 1, '{"en": {"title": "Whole-child assessment", "body": "We assess movement, strength, balance, and how the child plays."}, "ace": {"title": "Neunilèe lengkap", "body": "Asesmen geurak, keukeuh, keseimbangan, ngon cara aneuk meuen."}}'::jsonb),
  ('approach', 'Latihan lewat bermain', 'Setiap latihan dikemas sebagai permainan sesuai usia.', '', 5, 2, '{"en": {"title": "Practice through play", "body": "Every exercise is wrapped in an age-appropriate game."}, "ace": {"title": "Latihan meulalui meuen", "body": "Tiep latihan geupeugöt lagee meuen sesuai umu."}}'::jsonb),
  ('approach', 'Pantau & rayakan', 'Kemajuan dicatat dan dibagikan, sekecil apa pun.', '', 5, 3, '{"en": {"title": "Track & celebrate", "body": "Progress is recorded and shared, however small."}, "ace": {"title": "Pantau & rayakan", "body": "Kemajuan geucatat ngon geubagi, meunyoe cut pih."}}'::jsonb),
  ('mission', 'Memberikan layanan fisioterapi anak yang aman dan nyaman.', '', '', 5, 0, '{"en": {"title": "Provide pediatric physiotherapy that is safe and comfortable."}, "ace": {"title": "Bri layanan fisioterapi aneuk nyang aman ngon nyaman."}}'::jsonb),
  ('mission', 'Mengoptimalkan tumbuh kembang dan kemampuan motorik anak.', '', '', 5, 1, '{"en": {"title": "Optimise children''s development and motor skills."}, "ace": {"title": "Peuoptimal tumbôh kembang ngon kemampuan motorik aneuk."}}'::jsonb),
  ('mission', 'Membantu pemulihan fungsi gerak serta menjaga kesehatan dan kenyamanan anak.', '', '', 5, 2, '{"en": {"title": "Support recovery of movement function while keeping children healthy and comfortable."}, "ace": {"title": "Tulông pulèh fungsi jak seubab jaga kesehatan ngon kenyamanan aneuk."}}'::jsonb);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from therapists) then
    insert into therapists (name, title, specialty, photo, bio, education, experience, certifications, published, sort_order, tr) values
  ('Ftr. Setiawati Pinem, SST.FT', 'Fisioterapis', 'Fisioterapi anak', 'seed/th-rani.svg', 'Fisioterapis di Buah Hati Center yang mendampingi tumbuh kembang dan pemulihan fungsi gerak anak.', 'SST.FT (Sarjana Sains Terapan Fisioterapi)', '', 'Ftr (Fisioterapis)', true, 0, '{"en": {"title": "Physiotherapist", "specialty": "Pediatric physiotherapy", "bio": "Physiotherapist at Buah Hati Center supporting children''s development and recovery of movement function."}, "ace": {"title": "Fisioterapis", "specialty": "Fisioterapi aneuk", "bio": "Fisioterapis di Buah Hati Center nyang dampeng tumbôh kembang ngon pulèh fungsi jak aneuk."}}'::jsonb),
  ('Raihan Putri Ramadhani, S.Tr.Kes., Ftr', 'Fisioterapis', 'Fisioterapi anak', 'seed/th-raihan.svg', 'Fisioterapis di Buah Hati Center yang mendampingi tumbuh kembang dan pemulihan fungsi gerak anak.', 'S.Tr.Kes. (Sarjana Terapan Kesehatan)', '', 'Ftr (Fisioterapis)', true, 1, '{"en": {"title": "Physiotherapist", "specialty": "Pediatric physiotherapy", "bio": "Physiotherapist at Buah Hati Center supporting children''s development and recovery of movement function."}, "ace": {"title": "Fisioterapis", "specialty": "Fisioterapi aneuk", "bio": "Fisioterapis di Buah Hati Center nyang dampeng tumbôh kembang ngon pulèh fungsi jak aneuk."}}'::jsonb);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from services) then
    insert into services (slug, name, short, goal, suitable, age_range, duration, image, color, featured, published, sort_order, tr) values
  ('keterlambatan-perkembangan-motorik', 'Keterlambatan Perkembangan Motorik', 'Terapi untuk anak yang terlambat berguling, merangkak, duduk, atau berjalan.', 'Membantu anak mencapai tonggak motorik seperti berguling, duduk, merangkak, dan berjalan sesuai tahapan usianya.', 'Anak yang belum berguling, duduk, merangkak, atau berjalan sesuai usianya
Bayi yang perkembangan geraknya tampak lebih lambat
Orang tua yang ingin belajar stimulasi yang tepat', 'Bayi - anak', '', 'seed/svc-bayi.svg', 'rose', true, true, 0, '{"en": {"name": "Motor Development Delay", "short": "Therapy for children who are late to roll, crawl, sit, or walk.", "goal": "Helping children reach motor milestones such as rolling, sitting, crawling, and walking at their own stage.", "suitable": "Children who have not yet rolled, sat, crawled, or walked for their age\nBabies whose movement development seems slower\nParents who want to learn the right stimulation", "age_range": "Infants - children", "duration": ""}, "ace": {"name": "Teulambat Perkembangan Motorik", "short": "Terapi keu aneuk nyang teulambat guling, meurangkak, duek, atawa jak.", "goal": "Tulông aneuk tróh bak tahap motorik lagee guling, duek, meurangkak, ngon jak sesuai umu jih.", "suitable": "Aneuk nyang goh guling, duek, meurangkak, atawa jak sesuai umu\nBayi nyang perkembangan jak jih teulambat\nUreuëng tuha nyang ngieng beuet stimulasi nyang cocok", "age_range": "Bayi - aneuk", "duration": ""}}'::jsonb),
  ('gangguan-tumbuh-kembang', 'Gangguan Tumbuh Kembang', 'Pendampingan untuk anak dengan cerebral palsy, down syndrome, spinal muscular atrophy, dan kondisi sejenis.', 'Mengoptimalkan kemampuan gerak dan fungsi anak sesuai kondisinya.', 'Anak dengan cerebral palsy
Anak dengan down syndrome
Anak dengan spinal muscular atrophy (SMA)
Gangguan tumbuh kembang lainnya', 'Anak', '', 'seed/svc-neuro.svg', 'sky', true, true, 1, '{"en": {"name": "Developmental Disorders", "short": "Support for children with cerebral palsy, Down syndrome, spinal muscular atrophy, and similar conditions.", "goal": "Optimising the child''s movement ability and function according to their condition.", "suitable": "Children with cerebral palsy\nChildren with Down syndrome\nChildren with spinal muscular atrophy (SMA)\nOther developmental disorders", "age_range": "Children", "duration": ""}, "ace": {"name": "Gangguan Tumbôh Kembang", "short": "Dampeng keu aneuk ngon cerebral palsy, down syndrome, spinal muscular atrophy, ngon kondisi lagee nyan.", "goal": "Peuoptimal kemampuan jak ngon fungsi aneuk sesuai kondisi jih.", "suitable": "Aneuk ngon cerebral palsy\nAneuk ngon down syndrome\nAneuk ngon spinal muscular atrophy (SMA)\nGangguan tumbôh kembang laen", "age_range": "Aneuk", "duration": ""}}'::jsonb),
  ('kelainan-postur', 'Kelainan Postur', 'Penanganan kelainan postur pada anak, misalnya skoliosis.', 'Membantu menjaga dan memperbaiki postur serta kenyamanan gerak anak.', 'Anak dengan skoliosis
Anak yang postur tubuhnya tampak tidak simetris', 'Anak', '', 'seed/svc-postur.svg', 'butter', true, true, 2, '{"en": {"name": "Posture Problems", "short": "Care for posture problems in children, such as scoliosis.", "goal": "Helping maintain and improve children''s posture and comfort in movement.", "suitable": "Children with scoliosis\nChildren whose posture looks asymmetrical", "age_range": "Children", "duration": ""}, "ace": {"name": "Kelainan Postur", "short": "Peuneugah kelainan postur bak aneuk, lagee skoliosis.", "goal": "Tulông jaga ngon peubeutoi postur ngon kenyamanan jak aneuk.", "suitable": "Aneuk ngon skoliosis\nAneuk nyang postur jih hana simetris", "age_range": "Aneuk", "duration": ""}}'::jsonb),
  ('kelainan-bawaan-lahir', 'Kelainan Bawaan Lahir', 'CTEV, spina bifida, erb''s palsy, dan kelainan bawaan lahir lainnya.', 'Mendukung pemulihan fungsi gerak anak dengan kelainan bawaan lahir.', 'Anak dengan CTEV (clubfoot)
Anak dengan spina bifida
Anak dengan erb''s palsy', 'Bayi - anak', '', 'seed/svc-tortikolis.svg', 'peach', true, true, 3, '{"en": {"name": "Congenital Conditions", "short": "CTEV, spina bifida, Erb''s palsy, and other conditions present from birth.", "goal": "Supporting recovery of movement function in children born with congenital conditions.", "suitable": "Children with CTEV (clubfoot)\nChildren with spina bifida\nChildren with Erb''s palsy", "age_range": "Infants - children", "duration": ""}, "ace": {"name": "Kelainan Bawaan Lahe", "short": "CTEV, spina bifida, erb''s palsy, ngon kelainan bawaan lahe laen.", "goal": "Dukong pulèh fungsi jak aneuk nyang na kelainan bawaan lahe.", "suitable": "Aneuk ngon CTEV (clubfoot)\nAneuk ngon spina bifida\nAneuk ngon erb''s palsy", "age_range": "Bayi - aneuk", "duration": ""}}'::jsonb),
  ('gangguan-makan', 'Gangguan Makan', 'Terapi untuk kesulitan menghisap, mengunyah, dan menelan.', 'Membantu anak makan dan minum dengan lebih aman dan nyaman.', 'Anak yang sulit menghisap
Anak yang sulit mengunyah
Anak yang sulit menelan', 'Bayi - anak', '', 'seed/svc-koordinasi.svg', 'lav', true, true, 4, '{"en": {"name": "Feeding Difficulties", "short": "Therapy for difficulties with sucking, chewing, and swallowing.", "goal": "Helping children eat and drink more safely and comfortably.", "suitable": "Children who struggle to suck\nChildren who struggle to chew\nChildren who struggle to swallow", "age_range": "Infants - children", "duration": ""}, "ace": {"name": "Gangguan Makan", "short": "Terapi keu susah neuhisap, meuyuek, ngon neulan.", "goal": "Tulông aneuk pajôh ngon jineum leubèh aman ngon nyaman.", "suitable": "Aneuk nyang susah neuhisap\nAneuk nyang susah meuyuek\nAneuk nyang susah neulan", "age_range": "Bayi - aneuk", "duration": ""}}'::jsonb),
  ('massage-bayi', 'Massage Bayi', 'Pijat bayi yang lembut dan aman bersama fisioterapis.', 'Menjaga kenyamanan bayi melalui pijat yang aman.', 'Bayi yang membutuhkan pijat untuk kenyamanan', 'Bayi', '', 'seed/svc-tumbuh-kembang.svg', 'mint', true, true, 5, '{"en": {"name": "Baby Massage", "short": "Gentle and safe baby massage with a physiotherapist.", "goal": "Keeping babies comfortable through safe massage.", "suitable": "Babies who need massage for comfort", "age_range": "Infants", "duration": ""}, "ace": {"name": "Massage Bayi", "short": "Pijet bayi nyang lemah ngon aman ngon fisioterapis.", "goal": "Jaga kenyamanan bayi lewat pijet nyang aman.", "suitable": "Bayi nyang peureulee pijet keu kenyamanan", "age_range": "Bayi", "duration": ""}}'::jsonb),
  ('terapi-batuk-pilek', 'Terapi Batuk Pilek', 'Terapi fisioterapi untuk anak yang batuk dan pilek.', 'Membantu anak lebih nyaman saat batuk pilek melalui terapi yang aman.', 'Bayi dan anak yang sedang batuk pilek', 'Bayi - anak', '', 'seed/svc-bayi.svg', 'sky', false, true, 6, '{"en": {"name": "Cough & Cold Therapy", "short": "Physiotherapy for children with a cough and cold.", "goal": "Helping children feel more comfortable during a cough or cold through safe therapy.", "suitable": "Babies and children with a cough and cold", "age_range": "Infants - children", "duration": ""}, "ace": {"name": "Terapi Batok Pilek", "short": "Terapi fisioterapi keu aneuk nyang batok ngon pilek.", "goal": "Tulông aneuk leubèh nyaman intan batok pilek lewat terapi nyang aman.", "suitable": "Bayi ngon aneuk nyang jipeuget batok pilek", "age_range": "Bayi - aneuk", "duration": ""}}'::jsonb);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from articles) then
    insert into articles (slug, title, summary, body, image, category_id, status, published_at, tr) values
  ('tonggak-perkembangan-motorik-bayi-0-12-bulan', 'Tonggak Perkembangan Motorik Bayi 0-12 Bulan', 'Gambaran umum kapan bayi biasanya mulai tengkurap, duduk, merangkak, hingga berdiri, serta kapan perlu berkonsultasi.', 'Setiap bayi punya waktunya sendiri. Rentang di bawah hanyalah gambaran umum, bukan target yang harus dikejar.

## Gambaran umum
- **2-4 bulan:** mulai mengangkat kepala saat tengkurap dan mengikuti benda dengan mata.
- **4-6 bulan:** mulai berguling dan menumpu tubuh dengan lengan.
- **6-9 bulan:** duduk dengan atau tanpa bantuan, mulai berpindah tempat.
- **8-10 bulan:** merangkak atau bergeser, menarik diri untuk berdiri.
- **12-15 bulan:** berdiri sendiri dan mengambil langkah pertama.

## Kapan sebaiknya berkonsultasi
- Bayi tampak sangat kaku atau sangat lemas saat digendong.
- Belum bisa mengangkat kepala saat tengkurap di usia 4 bulan.
- Selalu menggunakan satu sisi tubuh saja.
- Kemampuan yang sudah dicapai tiba-tiba hilang.

> Percayai naluri Anda. Jika ada yang terasa janggal, konsultasi lebih awal hampir selalu lebih baik daripada menunggu.', 'seed/art-tonggak.svg', (select id from categories where slug = 'tumbuh-kembang'), 'published', current_date - 3, '{"en": {"title": "Motor Milestones for Babies Aged 0-12 Months", "summary": "A general picture of when babies usually roll, sit, crawl, and stand, and when it is time to ask for advice.", "body": "Every baby has their own timing. The ranges below are only a general picture, not targets to chase.\n\n## A general picture\n- **2-4 months:** starts lifting the head during tummy time and follows objects with the eyes.\n- **4-6 months:** starts rolling over and pushing up on the arms.\n- **6-9 months:** sits with or without support and begins to move around.\n- **8-10 months:** crawls or scoots and pulls up to stand.\n- **12-15 months:** stands alone and takes first steps.\n\n## When to ask for advice\n- Your baby feels very stiff or very floppy when held.\n- Cannot lift the head during tummy time by 4 months.\n- Always uses only one side of the body.\n- A skill they had already gained suddenly disappears.\n\n> Trust your instincts. If something feels off, asking early is almost always better than waiting."}, "ace": {"title": "Tonggak Perkembangan Motorik Bayi 0-12 Buleuen", "summary": "Gambaran umum watèe bayi biasa tengkurap, duek, merangkak, sampoe dong, ngon watèe peureulee konsultasi."}}'::jsonb),
  ('5-permainan-sederhana-untuk-melatih-keseimbangan-anak', '5 Permainan Sederhana untuk Melatih Keseimbangan Anak', 'Permainan harian dengan barang rumah tangga yang menyenangkan dan aman untuk melatih keseimbangan.', 'Keseimbangan terlatih paling baik lewat bermain. Dampingi anak, pastikan area bebas benda tajam, dan hentikan jika anak lelah.

## Lima permainan
1. **Jalan di garis lakban.** Tempel lakban lurus di lantai, ajak anak berjalan seperti di jembatan kecil.
2. **Patung berdiri satu kaki.** Musik berhenti, anak membeku dengan satu kaki terangkat.
3. **Jalan jinjit dan jalan tumit.** Ganti-ganti seperti hewan: jinjit seperti jerapah, tumit seperti beruang.
4. **Lempar tangkap bola lembut.** Mulai dari jarak dekat, mundur perlahan.
5. **Jalan di atas bantal.** Susun bantal di lantai sebagai jalur rintangan yang aman.

## Tips
- Lakukan 10-15 menit, beberapa kali seminggu.
- Puji usaha anak, bukan hanya hasilnya.
- Naikkan tingkat kesulitan sedikit demi sedikit.

> Jika anak sering jatuh atau tampak sangat canggung dibanding teman sebayanya, ada baiknya dinilai oleh fisioterapis.', 'seed/art-keseimbangan.svg', (select id from categories where slug = 'tips-di-rumah'), 'published', current_date - 10, '{"en": {"title": "5 Simple Games to Build Your Child''s Balance", "summary": "Fun, safe everyday games using household items to practice balance.", "body": "Balance is best trained through play. Stay close, keep the area free of sharp objects, and stop when your child gets tired.\n\n## Five games\n1. **Tape-line walk.** Stick a straight line of tape on the floor and have your child walk it like a tiny bridge.\n2. **Freeze-statue on one leg.** When the music stops, your child freezes with one leg lifted.\n3. **Tiptoe and heel walks.** Switch like animals: tiptoe like a giraffe, heels like a bear.\n4. **Soft ball toss.** Start close, then step back slowly.\n5. **Pillow path.** Lay pillows on the floor as a safe obstacle course.\n\n## Tips\n- Play 10-15 minutes, a few times a week.\n- Praise effort, not just results.\n- Raise the difficulty little by little.\n\n> If your child falls often or seems much clumsier than peers, it is worth having a physiotherapist take a look."}, "ace": {"title": "5 Meuen Sederhana keu Latih Keseimbangan Aneuk", "summary": "Meuen uroe-uroe ngon barang rumoh nyang seunang ngon aman keu latih keseimbangan."}}'::jsonb),
  ('kapan-anak-perlu-dibawa-ke-fisioterapis', 'Kapan Anak Perlu Dibawa ke Fisioterapis?', 'Tanda-tanda yang sebaiknya tidak ditunda untuk dikonsultasikan, tanpa membuat orang tua panik.', 'Tidak semua perbedaan perkembangan berarti ada masalah. Namun beberapa tanda layak dikonsultasikan lebih awal.

## Tanda yang perlu diperhatikan
- Terlambat mencapai tonggak motorik dibanding rentang umum usianya.
- Postur atau cara jalan yang tampak berbeda: jinjit terus-menerus, kaki sangat melengkung, tubuh miring.
- Otot terasa sangat kaku atau sangat lemas.
- Sering jatuh, mudah lelah, atau menghindari aktivitas fisik.
- Kepala bayi cenderung miring atau datar di satu sisi.

## Apa yang terjadi saat konsultasi pertama
Fisioterapis akan berbincang tentang riwayat anak, mengamati cara ia bergerak sambil bermain, lalu menjelaskan temuan dan langkah yang disarankan. Tidak semua anak memerlukan terapi rutin; sebagian cukup dengan panduan latihan di rumah.

> Konsultasi bukan berarti ada yang salah dengan anak Anda. Itu cara untuk memastikan ia mendapat dukungan yang tepat.', 'seed/art-kapan.svg', (select id from categories where slug = 'edukasi-fisioterapi'), 'published', current_date - 18, '{"en": {"title": "When Should a Child See a Physiotherapist?", "summary": "Signs worth checking early, explained without causing panic.", "body": "Not every developmental difference means a problem. Still, a few signs are worth checking early.\n\n## Signs to watch for\n- Reaching motor milestones later than the usual range for their age.\n- Posture or walking that looks different: constant toe walking, very curved legs, a leaning body.\n- Muscles that feel very stiff or very floppy.\n- Frequent falls, tiring easily, or avoiding physical activity.\n- A baby''s head that tilts or looks flat on one side.\n\n## What happens at a first consultation\nThe physiotherapist talks through your child''s history, watches how they move during play, then explains the findings and suggested next steps. Not every child needs regular therapy; some only need a home exercise guide.\n\n> A consultation does not mean something is wrong with your child. It is a way to make sure they get the right support."}, "ace": {"title": "Watèe Aneuk Peureulee Geubawa u Fisioterapis?", "summary": "Tanda-tanda nyang bek geutunda keu geukonsultasi, hana peugot ureuëng tuha panik."}}'::jsonb),
  ('tummy-time-kenapa-penting-dan-cara-memulainya', 'Tummy Time: Kenapa Penting dan Cara Memulainya', 'Waktu tengkurap membantu bayi menguatkan leher, bahu, dan punggung. Begini cara memulainya dengan aman.', 'Tummy time adalah waktu bayi tengkurap saat terjaga dan diawasi. Posisi ini melatih otot leher, bahu, dan punggung yang kelak dibutuhkan untuk berguling, duduk, dan merangkak.

## Cara memulai
1. Mulai sejak lahir, beberapa menit setiap kali, beberapa kali sehari.
2. Letakkan bayi di permukaan datar yang nyaman, atau di dada Anda.
3. Ajak bicara dan letakkan mainan berwarna di depan wajahnya.
4. Tambah durasi perlahan seiring bayi semakin kuat.

## Jika bayi menangis
- Coba saat bayi tenang dan tidak baru saja menyusu.
- Mulai dari tengkurap di dada orang tua.
- Pecah menjadi sesi singkat.

> Selalu awasi bayi saat tummy time dan jangan lakukan ketika ia mengantuk. Bayi tidur tetap dalam posisi telentang.', 'seed/art-tummy-time.svg', (select id from categories where slug = 'motorik'), 'published', current_date - 26, '{"en": {"title": "Tummy Time: Why It Matters and How to Start", "summary": "Tummy time strengthens a baby''s neck, shoulders, and back. Here is how to start safely.", "body": "Tummy time is when a baby lies on their tummy while awake and supervised. It builds the neck, shoulder, and back muscles needed later for rolling, sitting, and crawling.\n\n## How to start\n1. Begin from birth, a few minutes at a time, several times a day.\n2. Place your baby on a flat, comfortable surface, or on your chest.\n3. Talk to them and place a colorful toy in front of their face.\n4. Add time slowly as your baby gets stronger.\n\n## If your baby cries\n- Try when your baby is calm and has not just fed.\n- Start with tummy time on a parent''s chest.\n- Break it into short sessions.\n\n> Always supervise tummy time and never do it when your baby is sleepy. Babies still sleep on their backs."}, "ace": {"title": "Tummy Time: Pakon Peunteng ngon Cara Peuphon", "summary": "Watèe tengkurap tulông bayi peukeuh takue, bahu, ngon punggong. Nyoe cara peuphon ngon aman."}}'::jsonb),
  ('apa-itu-fisioterapi-anak-yang-perlu-orang-tua-ketahui', 'Apa Itu Fisioterapi Anak? Yang Perlu Orang Tua Ketahui', 'Penjelasan sederhana tentang apa yang dikerjakan fisioterapis anak, siapa yang terbantu, dan bagaimana sesi berlangsung.', 'Fisioterapi anak adalah layanan kesehatan yang membantu anak mengembangkan, memulihkan, dan menjaga kemampuan geraknya. Pendekatannya berbasis permainan agar anak nyaman dan termotivasi.

## Siapa yang bisa terbantu
- Bayi dengan keterlambatan motorik atau leher miring.
- Anak dengan gangguan neurologis seperti cerebral palsy.
- Anak dengan masalah postur, kaki, atau koordinasi.
- Anak pascacedera atau pascaoperasi.

## Seperti apa sesinya
Sesi biasanya berlangsung 45-60 menit, berisi asesmen, permainan terarah, dan diskusi dengan orang tua. Anda akan mendapat latihan sederhana untuk dilakukan di rumah, karena kemajuan terbesar terjadi lewat kebiasaan sehari-hari.

> Peran orang tua adalah kunci. Fisioterapis menunjukkan caranya, rumah adalah tempat latihan yang sesungguhnya.', 'seed/art-apa-itu.svg', (select id from categories where slug = 'edukasi-fisioterapi'), 'published', current_date - 35, '{"en": {"title": "What Is Pediatric Physiotherapy? A Guide for Parents", "summary": "A simple explanation of what pediatric physiotherapists do, who it helps, and what a session looks like.", "body": "Pediatric physiotherapy is a health service that helps children develop, recover, and maintain their ability to move. It is play-based so children feel comfortable and motivated.\n\n## Who can benefit\n- Babies with motor delay or a tilted neck.\n- Children with neurological conditions such as cerebral palsy.\n- Children with posture, foot, or coordination concerns.\n- Children recovering from injury or surgery.\n\n## What a session looks like\nSessions usually last 45-60 minutes and include assessment, guided play, and a conversation with parents. You will receive simple exercises to do at home, because the biggest progress happens through everyday habits.\n\n> Parents are the key. The physiotherapist shows the way; home is where the real practice happens."}, "ace": {"title": "Peue Nakeuh Fisioterapi Aneuk? Nyang Peureulee Teupeu Ureuëng Tuha", "summary": "Peunjeulaih sederhana bab peue nyang geukeureuja fisioterapis aneuk, soe nyang geutulông, ngon pakriban sesi."}}'::jsonb),
  ('tas-sekolah-dan-postur-anak-panduan-praktis', 'Tas Sekolah dan Postur Anak: Panduan Praktis', 'Cara memilih dan memakai tas sekolah agar punggung anak tetap nyaman.', 'Tas yang terlalu berat atau dipakai tidak tepat bisa membuat anak membungkuk dan mudah pegal. Beberapa kebiasaan sederhana sangat membantu.

## Memilih tas
- Pilih tas dengan tali bahu lebar dan empuk, serta penyangga punggung.
- Ukuran tas sebaiknya tidak melebihi lebar punggung anak.
- Utamakan bahan yang ringan.

## Cara memakai
1. Gunakan **kedua** tali bahu, jangan disampirkan di satu sisi.
2. Atur tali agar tas menempel dekat punggung, tidak menggantung rendah.
3. Taruh barang berat paling dekat punggung.

## Seberapa berat?
Panduan umum yang sering dipakai: tidak lebih dari sekitar 10-15% berat badan anak. Periksa isi tas secara berkala dan keluarkan yang tidak perlu.

> Jika anak sering mengeluh nyeri punggung atau bahu tampak tidak sama tinggi, konsultasikan ke tenaga kesehatan.', 'seed/art-tas.svg', (select id from categories where slug = 'tips-di-rumah'), 'published', current_date - 45, '{"en": {"title": "School Bags and Your Child''s Posture: A Practical Guide", "summary": "How to choose and wear a school bag so your child''s back stays comfortable.", "body": "A bag that is too heavy or worn the wrong way can make a child slouch and ache. A few simple habits help a lot.\n\n## Choosing a bag\n- Pick wide, padded shoulder straps and a padded back.\n- The bag should not be wider than your child''s back.\n- Choose lightweight materials.\n\n## How to wear it\n1. Use **both** shoulder straps, never slung over one side.\n2. Adjust the straps so the bag sits close to the back, not hanging low.\n3. Put the heaviest items closest to the back.\n\n## How heavy is too heavy?\nA commonly used guideline is no more than about 10-15% of your child''s body weight. Check the bag regularly and take out what is not needed.\n\n> If your child often complains of back pain or the shoulders look uneven, talk to a health professional."}, "ace": {"title": "Tah Sikula ngon Postur Aneuk: Panduan Praktis", "summary": "Cara pileh ngon pake tah sikula mangat punggong aneuk teuma nyaman."}}'::jsonb);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from media) then
    insert into media (path, original, alt) values
  ('seed/hero-main.svg', 'hero-main.svg', 'Anak-anak bermain dan berlatih keseimbangan'),
  ('seed/hero-left.svg', 'hero-left.svg', 'Anak bermain balok'),
  ('seed/hero-right.svg', 'hero-right.svg', 'Anak dengan balon dan pelangi'),
  ('seed/about-practice.svg', 'about-practice.svg', 'Ruang terapi anak'),
  ('seed/why-us.svg', 'why-us.svg', 'Terapis dan anak'),
  ('seed/svc-bayi.svg', 'svc-bayi.svg', 'svc bayi'),
  ('seed/svc-tumbuh-kembang.svg', 'svc-tumbuh-kembang.svg', 'svc tumbuh kembang'),
  ('seed/svc-tortikolis.svg', 'svc-tortikolis.svg', 'svc tortikolis'),
  ('seed/svc-koordinasi.svg', 'svc-koordinasi.svg', 'svc koordinasi'),
  ('seed/svc-postur.svg', 'svc-postur.svg', 'svc postur'),
  ('seed/svc-neuro.svg', 'svc-neuro.svg', 'svc neuro'),
  ('seed/art-tonggak.svg', 'art-tonggak.svg', 'art tonggak'),
  ('seed/art-keseimbangan.svg', 'art-keseimbangan.svg', 'art keseimbangan'),
  ('seed/art-kapan.svg', 'art-kapan.svg', 'art kapan'),
  ('seed/art-tummy-time.svg', 'art-tummy-time.svg', 'art tummy time'),
  ('seed/art-apa-itu.svg', 'art-apa-itu.svg', 'art apa itu'),
  ('seed/art-tas.svg', 'art-tas.svg', 'art tas'),
  ('seed/th-rani.svg', 'th-rani.svg', 'th rani'),
  ('seed/th-raihan.svg', 'th-raihan.svg', 'Ilustrasi fisioterapis');
  end if;
end $$;

-- Selesai. Lanjut: Authentication > Users > Add user (pakai email yang sama dengan tabel admins).
