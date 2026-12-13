# BUSINESS REQUIREMENT DOCUMENT (BRD)

# WORLD EXPLORER

### Explore the World, Discover the History!

**Versi:** 1.0\
**Tanggal:** 13 Desember 2026\
**Jenis Produk:** Educational Mobile Game Application\
**Platform:** Android, iOS, dan Tablet\
**Target Pengguna:** Anak-anak usia 7--12 tahun\
**Bahasa Utama:** Bahasa Indonesia

------------------------------------------------------------------------

## 1. Executive Summary

### 1.1 Latar Belakang

Anak-anak membutuhkan metode pembelajaran yang menyenangkan, interaktif,
dan mudah dipahami untuk mengenal berbagai negara di dunia beserta
sejarahnya. Metode pembelajaran yang hanya mengandalkan buku dan teks
dapat membuat materi geografi, sejarah, budaya, dan peradaban terasa
kurang menarik.

**WORLD EXPLORER** adalah aplikasi edukasi berbasis permainan (*gamified
learning*) yang mengajak anak menjadi penjelajah dunia. Anak dapat
mengunjungi berbagai negara secara virtual, mempelajari sejarahnya,
mengenal tokoh penting dan bangunan bersejarah, lalu menyelesaikan
tantangan interaktif.

### 1.2 Visi Produk

Menjadi aplikasi pembelajaran sejarah dan geografi dunia yang
menyenangkan, interaktif, aman, dan mudah diakses oleh anak-anak.

### 1.3 Tujuan Produk

1.  Membantu anak mengenal negara-negara di dunia dan lokasinya.
2.  Memperkenalkan sejarah, budaya, dan peradaban berbagai negara.
3.  Mengenalkan tokoh penting, bangunan bersejarah, makanan, bahasa, dan
    tradisi.
4.  Meningkatkan rasa ingin tahu anak terhadap dunia.
5.  Mengembangkan pengetahuan melalui permainan edukatif.
6.  Membuat proses belajar lebih menyenangkan melalui ilustrasi,
    animasi, dan interaksi.

------------------------------------------------------------------------

## 2. Product Overview

### 2.1 Konsep Aplikasi

WORLD EXPLORER menggunakan konsep petualangan edukatif. Anak berperan
sebagai seorang *explorer* yang melakukan perjalanan dari satu negara ke
negara lain.

Setiap negara memiliki:

-   Peta dan lokasi negara.
-   Informasi dasar negara.
-   Sejarah dan peradaban.
-   Tokoh bersejarah.
-   Bangunan dan situs bersejarah.
-   Budaya dan tradisi.
-   Permainan edukatif.
-   Misi, tantangan, dan penghargaan.

### 2.2 Core Gameplay

1.  Anak membuka aplikasi dan memilih karakter explorer.
2.  Anak memasuki peta dunia.
3.  Anak memilih negara yang ingin dikunjungi.
4.  Aplikasi menampilkan animasi perjalanan menuju negara.
5.  Anak mempelajari profil negara.
6.  Anak menjelajahi cerita sejarah.
7.  Anak menyelesaikan mini games dan kuis.
8.  Anak mendapatkan XP, bintang, koin virtual, atau badge.
9.  Anak menambahkan koleksi dan melanjutkan eksplorasi.

### 2.3 Target Pengguna

  -----------------------------------------------------------------------
  Pengguna                            Kebutuhan
  ----------------------------------- -----------------------------------
  Anak usia 7--9 tahun                Materi sederhana, gambar, narasi
                                      audio, dan interaksi mudah

  Anak usia 10--12 tahun              Materi lebih mendalam, tantangan,
                                      dan kuis

  Orang tua                           Memantau perkembangan dan mengatur
                                      penggunaan

  Guru                                Menggunakan aplikasi sebagai media
                                      pembelajaran pendukung
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 3. Business Objectives

  -----------------------------------------------------------------------
  ID                      Business Objective      Indikator Keberhasilan
  ----------------------- ----------------------- -----------------------
  BO-01                   Meningkatkan            Anak mampu mengenali
                          pengetahuan geografi    negara dan lokasinya

  BO-02                   Meningkatkan            Anak memahami peristiwa
                          pengetahuan sejarah     sejarah dasar

  BO-03                   Meningkatkan            Anak aktif
                          keterlibatan belajar    menyelesaikan misi

  BO-04                   Meningkatkan retensi    Anak mengulang materi
                          belajar                 dan kuis

  BO-05                   Memberikan pengalaman   Hasil uji kegunaan dan
                          belajar menyenangkan    kepuasan pengguna
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 4. Application Features

### 4.1 Splash Screen dan Onboarding

**Deskripsi:** Halaman pembuka yang memperkenalkan dunia WORLD EXPLORER.

**Fitur:** - Logo dan karakter dengan animasi. - Ilustrasi globe
berputar. - Tombol **Start Adventure**. - Pemilihan bahasa. - Pemilihan
avatar atau karakter explorer. - Pengenalan singkat cara bermain.

**Animasi:** - Globe berputar. - Pesawat mengelilingi bumi. - Karakter
menyapa pengguna. - Transisi awan menuju halaman utama.

### 4.2 Home Dashboard

**Deskripsi:** Halaman utama yang menampilkan aktivitas dan progres
belajar anak.

**Komponen:** - Avatar dan nama pemain. - Level dan XP. - Tombol
**Explore World**. - **Continue Adventure**. - **Daily Mission**. - **My
Collection**. - **Achievement**. - Pengaturan audio dan aksesibilitas.

**Animasi:** - Karakter bergerak saat idle. - Koin atau bintang
berkilau. - Progress bar bergerak. - Badge muncul dengan animasi pop-up.

### 4.3 Interactive World Map

**Deskripsi:** Peta dunia interaktif sebagai pusat eksplorasi.

**Fitur:** - Peta tujuh benua. - Negara yang dapat dipilih. - Ikon
landmark. - Penanda negara yang sudah dikunjungi. - Penanda negara yang
belum dibuka, bila sistem progres menggunakan mekanisme pembukaan. -
Zoom dan geser peta. - Filter benua.

**Interaksi:** Ketika anak memilih negara, aplikasi menampilkan kartu
informasi berisi bendera, nama negara, landmark, dan tombol **Visit
Country**.

**Animasi:** - Globe berubah menjadi peta dunia. - Pesawat bergerak
menuju negara pilihan. - Negara terpilih mendapat efek highlight. -
Landmark muncul dengan animasi.

### 4.4 Country Explorer

**Deskripsi:** Halaman khusus untuk mengenal sebuah negara.

  Informasi          Deskripsi
  ------------------ ------------------------------------
  Country Name       Nama negara
  Flag               Bendera negara
  Capital City       Ibu kota
  Continent          Benua
  Language           Bahasa
  Currency           Mata uang
  Population         Jumlah penduduk beserta tahun data
  National Symbols   Simbol nasional
  Famous Food        Makanan khas
  Famous Landmark    Tempat terkenal
  Culture            Budaya dan tradisi

**Contoh konten Jepang:** - Bendera Jepang. - Tokyo sebagai ibu kota. -
Bahasa Jepang. - Gunung Fuji. - Makanan seperti sushi. - Budaya
tradisional dan festival.

### 4.5 History Adventure

**Deskripsi:** Fitur utama untuk memberikan pengalaman belajar sejarah
melalui cerita visual dan interaktif.

**Jenis konten:** - Awal peradaban. - Kerajaan dan kekaisaran. - Tokoh
sejarah. - Peristiwa penting. - Perubahan sosial dan politik. -
Perkembangan ilmu pengetahuan dan teknologi. - Warisan sejarah.

**Contoh: Sejarah Mesir Kuno**

Anak mengikuti rangkaian cerita: 1. Mengenal peradaban Mesir Kuno. 2.
Mengenal kehidupan masyarakat Mesir. 3. Mengenal para Firaun. 4.
Mengenal piramida dan bangunan bersejarah. 5. Mengenal hieroglif. 6.
Menyelesaikan tantangan sejarah.

**Animasi:** - Timeline bergerak. - Ilustrasi sejarah muncul bertahap. -
Karakter pemandu menyampaikan cerita. - Objek sejarah dapat disentuh
untuk menampilkan informasi tambahan.

Materi harus sesuai usia, tidak menampilkan kekerasan grafis, serta
membedakan fakta sejarah, interpretasi, dan legenda.

### 4.6 Mini Games

Aplikasi menyediakan beberapa jenis permainan edukatif.

#### A. Guess the Flag

Anak menebak nama negara berdasarkan bendera. - Bendera ditampilkan. -
Tersedia beberapa pilihan jawaban. - Anak memilih jawaban. - Sistem
memberi umpan balik dan penjelasan singkat.

#### B. Find the Country

Anak menemukan lokasi suatu negara pada peta.

#### C. History Quiz

Anak menjawab pertanyaan tentang sejarah negara.

#### D. Match the Landmark

Anak mencocokkan landmark dengan negara asalnya.

#### E. Timeline Challenge

Anak mengurutkan peristiwa sejarah berdasarkan waktu.

#### F. Culture Explorer

Anak mencocokkan makanan, pakaian, musik, atau tradisi dengan negara
yang tepat.

### 4.7 Achievement dan Rewards

**Deskripsi:** Sistem penghargaan untuk memberikan umpan balik positif
dan mendorong motivasi belajar.

**Jenis reward:** - XP (*Experience Points*). - Koin virtual. - Explorer
Badges. - Country Collection. - Achievement Trophy. - Level Up.

**Contoh achievement:** - **First Explorer:** mengunjungi negara
pertama. - **Flag Master:** mengenali 10 bendera. - **History
Detective:** menyelesaikan 10 kuis sejarah. - **World Traveler:**
mempelajari 10 negara. - **Culture Expert:** menyelesaikan 10 tantangan
budaya.

Reward bersifat virtual dan tidak dapat ditukar dengan uang atau barang
bernilai nyata.

### 4.8 My Collection

Anak dapat mengumpulkan: - Kartu bendera negara. - Kartu landmark. -
Kartu tokoh sejarah. - Kartu artefak sejarah. - Badge negara. -
Sertifikat pencapaian digital.

Setiap koleksi dilengkapi informasi edukatif singkat dan sumber konten.

### 4.9 Parent Dashboard

**Deskripsi:** Area khusus orang tua untuk memantau aktivitas belajar
anak.

**Fitur:** - Total waktu belajar. - Negara yang sudah dipelajari. -
Materi sejarah yang sudah dibuka. - Hasil dan perkembangan kuis. -
Perkembangan XP. - Ringkasan aktivitas belajar. - Pengaturan waktu
penggunaan. - Pengaturan audio dan aksesibilitas.

Akses dashboard orang tua dilindungi mekanisme verifikasi orang tua.
Data yang ditampilkan dibatasi pada informasi yang diperlukan.

------------------------------------------------------------------------

## 5. User Journey

### 5.1 Main User Journey

1.  Anak membuka aplikasi.
2.  Anak melihat splash screen.
3.  Anak menyelesaikan onboarding.
4.  Anak memilih avatar.
5.  Anak masuk ke dashboard.
6.  Anak memilih **Explore World**.
7.  Anak melihat peta dunia.
8.  Anak memilih negara.
9.  Anak melihat informasi negara.
10. Anak memilih **History Adventure**.
11. Anak mempelajari cerita sejarah.
12. Anak menyelesaikan kuis atau mini game.
13. Anak mendapatkan XP dan badge.
14. Anak kembali ke peta dunia atau melanjutkan petualangan.

### 5.2 User Flow

``` mermaid
flowchart TD
    A[Launch App] --> B[Onboarding]
    B --> C[Select Avatar]
    C --> D[Home Dashboard]
    D --> E[Explore World]
    E --> F[Interactive World Map]
    F --> G[Select Country]
    G --> H[Country Explorer]
    H --> I[History Adventure]
    I --> J[Mini Games]
    J --> K{Quiz Result}
    K -->|Complete| L[Reward and Achievement]
    K -->|Try Again| I
    L --> M[My Collection]
    M --> F
```

------------------------------------------------------------------------

## 6. Functional Requirements

  ID      Requirement                                         Priority
  ------- --------------------------------------------------- ----------
  FR-01   Sistem menampilkan onboarding                       High
  FR-02   Sistem menyediakan pemilihan avatar                 Medium
  FR-03   Sistem menampilkan dashboard pemain                 High
  FR-04   Sistem menampilkan peta dunia interaktif            High
  FR-05   Pengguna dapat memilih negara                       High
  FR-06   Sistem menampilkan informasi negara                 High
  FR-07   Sistem menampilkan materi sejarah                   High
  FR-08   Sistem menyediakan animasi storytelling             High
  FR-09   Sistem menyediakan mini games                       High
  FR-10   Sistem memeriksa jawaban kuis                       High
  FR-11   Sistem menghitung XP dan reward                     High
  FR-12   Sistem menyediakan achievement                      Medium
  FR-13   Sistem menyediakan koleksi                          Medium
  FR-14   Sistem menyediakan dashboard orang tua              Medium
  FR-15   Sistem menyimpan progres belajar                    High
  FR-16   Sistem menyediakan pengaturan audio                 Medium
  FR-17   Sistem menyediakan pengaturan bahasa                Medium
  FR-18   Sistem menyediakan pengaturan pengurangan animasi   Medium
  FR-19   Admin dapat mengelola dan menerbitkan konten        High

------------------------------------------------------------------------

## 7. Non-Functional Requirements

  -----------------------------------------------------------------------
  ID                      Requirement             Deskripsi
  ----------------------- ----------------------- -----------------------
  NFR-01                  Performance             Navigasi dan interaksi
                                                  terasa responsif pada
                                                  perangkat yang didukung

  NFR-02                  Usability               UI sederhana,
                                                  konsisten, dan mudah
                                                  dipahami anak

  NFR-03                  Security                Data pengguna
                                                  dilindungi dengan
                                                  kontrol akses yang
                                                  sesuai

  NFR-04                  Privacy                 Pengumpulan data
                                                  pribadi dibatasi dan
                                                  transparan

  NFR-05                  Compatibility           Mendukung smartphone
                                                  dan tablet yang
                                                  ditentukan

  NFR-06                  Availability            Layanan tersedia secara
                                                  stabil

  NFR-07                  Accessibility           Teks mudah dibaca,
                                                  kontrol sederhana, dan
                                                  tersedia opsi audio

  NFR-08                  Parental Control        Orang tua dapat
                                                  mengatur penggunaan dan
                                                  melihat progres

  NFR-09                  Content Safety          Seluruh konten sesuai
                                                  usia pengguna

  NFR-10                  Offline Support         Materi yang telah
                                                  diunduh dapat diakses
                                                  tanpa koneksi internet

  NFR-11                  Maintainability         Konten dan fitur dapat
                                                  diperbarui tanpa
                                                  perubahan besar pada
                                                  aplikasi

  NFR-12                  Scalability             Sistem dapat mendukung
                                                  penambahan negara dan
                                                  pengguna
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 8. UI/UX Design Requirements

### 8.1 Design Concept

**Tema:** Colorful 3D Adventure World.

Karakteristik desain: - Warna cerah dan ramah anak. - Ilustrasi kartun
2D/3D. - Tombol berukuran besar. - Ikon mudah dikenali. - Navigasi
sederhana dan konsisten. - Animasi yang menyenangkan namun tidak
mengganggu. - Tipografi yang mudah dibaca.

### 8.2 Color Palette

  Warna      Hex Code    Penggunaan
  ---------- ----------- -----------------------------
  Sky Blue   `#55B9F5`   Primary
  Yellow     `#FFD65A`   Reward dan highlight
  Green      `#65D69A`   Status berhasil
  Orange     `#FF9D50`   Adventure dan CTA
  Purple     `#9A83F5`   Elemen spesial
  White      `#FFFFFF`   Background dan ruang kosong

### 8.3 Typography

-   Heading: rounded bold font.
-   Body: sans-serif yang mudah dibaca.
-   Button: bold rounded font.
-   Ukuran teks disesuaikan dengan rentang usia target.

### 8.4 Animation Requirements

  ID      Animation             Deskripsi
  ------- --------------------- ------------------------------------
  AN-01   Globe Animation       Bola dunia berputar
  AN-02   Character Animation   Karakter berjalan dan bereaksi
  AN-03   Plane Animation       Pesawat bergerak antarnegara
  AN-04   Country Transition    Transisi saat memilih negara
  AN-05   Reward Animation      Koin dan bintang muncul
  AN-06   Quiz Feedback         Animasi umpan balik jawaban
  AN-07   Timeline Animation    Peristiwa sejarah muncul berurutan
  AN-08   Level Up              Efek visual saat naik level

Animasi dapat dinonaktifkan atau dikurangi melalui pengaturan
aksesibilitas. Informasi penting tidak boleh hanya disampaikan melalui
animasi atau warna.

------------------------------------------------------------------------

## 9. Content Requirements

### 9.1 Initial Country Coverage

Tahap awal menyediakan 10 negara.

  Negara            Konten Sejarah Utama
  ----------------- -----------------------------------------------
  Indonesia         Kerajaan Nusantara, kolonialisme, kemerdekaan
  Jepang            Jepang kuno, periode Edo, modernisasi
  Mesir             Peradaban Mesir Kuno dan piramida
  China             Dinasti dan perkembangan peradaban
  India             Peradaban Lembah Indus dan Kekaisaran Maurya
  Inggris           Sejarah kerajaan dan Revolusi Industri
  Prancis           Revolusi Prancis dan sejarah kerajaan
  Italia            Kekaisaran Romawi dan Renaisans
  Yunani            Peradaban Yunani Kuno
  Amerika Serikat   Sejarah pembentukan negara dan kemerdekaan

### 9.2 Content Structure

Setiap negara minimal memiliki: - 1 profil negara. - 1 peta lokasi. - 5
fakta menarik. - 3 materi sejarah. - 3 tokoh penting. - 3 landmark. - 5
pertanyaan kuis. - 2 mini games. - 1 achievement.

### 9.3 Content Governance

-   Konten sejarah harus melalui verifikasi sumber.
-   Materi ditinjau editor atau ahli yang relevan.
-   Setiap konten mencantumkan referensi dan tanggal pembaruan.
-   Materi membedakan fakta sejarah, interpretasi, dan legenda.
-   Bahasa disesuaikan dengan usia target.
-   Representasi budaya dan sejarah harus menghormati konteks lokal
    serta menghindari stereotip.

------------------------------------------------------------------------

## 10. System Requirements

### 10.1 Recommended Technology Stack

  Komponen             Rekomendasi
  -------------------- -------------------------------------
  Mobile Application   Flutter
  Game Animation       Rive / Lottie
  Interactive Game     Flutter custom game components
  Backend              Node.js / NestJS
  Database             PostgreSQL
  Authentication       Parent-managed authentication
  Storage              Cloud object storage
  Analytics            Privacy-conscious analytics
  CMS                  Web-based Content Management System

Teknologi final ditentukan setelah evaluasi kebutuhan animasi, performa
perangkat, biaya infrastruktur, dan kemampuan tim.

### 10.2 High-Level Architecture

``` mermaid
flowchart TD
    A[Mobile Application] --> B[API Gateway]
    B --> C[Backend Services]
    C --> D[(Database)]
    C --> E[Content Management System]
    C --> F[Game and Reward Engine]
    C --> G[Learning Progress Service]
    E --> D
    F --> D
    G --> D
```

------------------------------------------------------------------------

## 11. Admin / Content Management System

Admin membutuhkan dashboard untuk mengelola materi edukasi.

### 11.1 Features

1.  Login administrator.
2.  Mengelola data negara.
3.  Mengelola informasi negara.
4.  Mengelola materi sejarah.
5.  Mengelola tokoh sejarah.
6.  Mengelola landmark.
7.  Mengelola pertanyaan kuis.
8.  Mengelola mini games.
9.  Mengelola animasi dan media.
10. Menerbitkan dan menyembunyikan konten.
11. Melihat statistik penggunaan aplikasi.
12. Mengelola referensi dan sumber konten.

### 11.2 Content Management Workflow

**Draft → Review → Approval → Publish**

Setiap perubahan konten harus memiliki riwayat revisi dan identitas
editor.

------------------------------------------------------------------------

## 12. Business Rules

  -----------------------------------------------------------------------
  ID                                  Business Rule
  ----------------------------------- -----------------------------------
  BR-01                               Anak dapat mengakses materi dasar
                                      tanpa harus menyelesaikan seluruh
                                      negara sebelumnya

  BR-02                               XP diberikan setelah aktivitas
                                      selesai sesuai aturan permainan

  BR-03                               Reward untuk aktivitas yang sama
                                      mengikuti aturan pencegahan
                                      duplikasi

  BR-04                               Jawaban kuis diperiksa secara
                                      otomatis

  BR-05                               Progres belajar disimpan secara
                                      berkala

  BR-06                               Orang tua memiliki kontrol atas
                                      pengaturan penggunaan

  BR-07                               Konten sejarah harus melalui proses
                                      validasi

  BR-08                               Tidak tersedia fitur komunikasi
                                      bebas antar pengguna anak

  BR-09                               Tidak ada iklan bertarget kepada
                                      anak

  BR-10                               Data pribadi anak harus mengikuti
                                      ketentuan perlindungan data yang
                                      berlaku

  BR-11                               Pembelian atau transaksi, jika
                                      kelak tersedia, harus berada di
                                      area yang dikendalikan orang tua

  BR-12                               Konten yang belum disetujui tidak
                                      dapat diterbitkan
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 13. MVP Scope

### Phase 1 -- Minimum Viable Product

Fitur yang wajib tersedia pada peluncuran awal: - Splash screen. -
Onboarding. - Pemilihan avatar. - Home dashboard. - Interactive world
map. - Konten 10 negara. - Country explorer. - History adventure. -
Guess the Flag. - History Quiz. - XP dan reward. - Basic achievement. -
Learning progress.

### Phase 2 -- Enhancement

-   Mini games tambahan.
-   Parent dashboard.
-   Offline learning.
-   Collection gallery.
-   Advanced animation.
-   Achievement system yang lebih lengkap.
-   Pengaturan aksesibilitas tambahan.

### Phase 3 -- Expansion

-   Penambahan negara.
-   Penambahan materi sejarah.
-   Multiple learning levels.
-   Classroom mode.
-   Teacher dashboard.
-   Rekomendasi materi berdasarkan progres belajar.

------------------------------------------------------------------------

## 14. Success Metrics / KPI

  KPI                                  Target Awal
  ------------------------------------ ---------------------------
  Onboarding Completion                ≥ 80%
  First Learning Activity Completion   ≥ 70%
  Quiz Completion Rate                 ≥ 75%
  Average Learning Session             10--15 menit
  Crash-free Sessions                  ≥ 99%
  Content Accuracy                     100% konten terverifikasi
  Parent Satisfaction                  ≥ 80%

Target di atas merupakan sasaran awal dan harus dievaluasi melalui uji
kegunaan, uji coba bersama pengguna, serta data penggunaan yang
dikumpulkan secara proporsional dan sesuai ketentuan privasi.

------------------------------------------------------------------------

## 15. Assumptions & Constraints

### 15.1 Assumptions

1.  Target utama adalah anak usia 7--12 tahun.
2.  Bahasa utama aplikasi adalah Bahasa Indonesia.
3.  Bahasa Inggris dapat ditambahkan pada pengembangan berikutnya.
4.  Model bisnis freemium atau akses edukasi penuh akan diputuskan pada
    tahap perencanaan bisnis.
5.  Konten disiapkan dan diperiksa oleh tim edukasi.
6.  Orang tua atau wali berperan dalam pengaturan penggunaan aplikasi.

### 15.2 Constraints

1.  Animasi 3D membutuhkan sumber daya pengembangan lebih besar.
2.  Konten sejarah memerlukan validasi dan pembaruan.
3.  Ukuran aplikasi harus tetap optimal.
4.  Aplikasi perlu berjalan pada perangkat dengan spesifikasi menengah.
5.  Pengumpulan dan pemrosesan data anak harus dibatasi.
6.  Dukungan offline memerlukan mekanisme sinkronisasi progres.

------------------------------------------------------------------------

## 16. Project Deliverables

  No.   Deliverable
  ----- -------------------------------
  1     Business Requirement Document
  2     User Flow
  3     Information Architecture
  4     UI/UX Design
  5     Interactive Prototype
  6     Mobile Application
  7     Backend API
  8     Database
  9     Admin CMS
  10    Testing & QA Documentation
  11    Deployment Documentation
  12    User Guide

------------------------------------------------------------------------

## 17. Acceptance Criteria

Aplikasi dinyatakan memenuhi kebutuhan MVP apabila:

1.  Pengguna dapat menyelesaikan onboarding.
2.  Pengguna dapat memilih avatar.
3.  Pengguna dapat membuka peta dunia.
4.  Pengguna dapat memilih dan mempelajari 10 negara.
5.  Pengguna dapat mengakses materi sejarah.
6.  Materi memiliki ilustrasi dan animasi yang sesuai.
7.  Pengguna dapat memainkan mini games.
8.  Sistem dapat memeriksa jawaban.
9.  Sistem dapat memberikan XP dan achievement.
10. Progres belajar tersimpan dengan benar.
11. Aplikasi berjalan stabil pada perangkat yang didukung.
12. Konten telah melalui validasi edukasi dan keamanan anak.
13. Pengaturan orang tua dan privasi berfungsi sesuai spesifikasi.
14. Pengguna dapat mengurangi atau menonaktifkan animasi.

------------------------------------------------------------------------

## 18. Risks and Mitigation

  -----------------------------------------------------------------------
  Risiko                  Dampak                  Mitigasi
  ----------------------- ----------------------- -----------------------
  Informasi sejarah tidak Menurunkan kualitas     Validasi sumber dan
  akurat                  edukasi                 review ahli

  Animasi terlalu berat   Performa aplikasi       Optimasi aset dan uji
                          menurun                 perangkat

  Anak kesulitan          Aktivitas belajar       Usability testing
  menggunakan UI          terhambat               dengan anak dan wali

  Konten kurang menarik   Engagement rendah       Uji prototipe dan
                                                  iterasi desain

  Data anak tidak         Risiko privasi dan      Minimasi data, kontrol
  terlindungi             kepatuhan               akses, dan review
                                                  keamanan

  Koneksi internet tidak  Materi sulit diakses    Fitur unduh dan mode
  stabil                                          offline terpilih
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 19. Open Decisions

Keputusan berikut perlu disepakati sebelum pengembangan penuh:

1.  Apakah aplikasi hanya untuk mobile atau juga menyediakan versi web?
2.  Apakah seluruh negara langsung terbuka atau dibuka berdasarkan
    progres?
3.  Apakah narasi audio tersedia untuk semua materi?
4.  Apakah aplikasi menggunakan model gratis, berlangganan, atau lisensi
    institusi?
5.  Apakah fitur guru dan kelas masuk dalam fase awal atau fase
    lanjutan?
6.  Perangkat minimum dan versi sistem operasi apa yang akan didukung?

------------------------------------------------------------------------

## 20. Conclusion

WORLD EXPLORER dirancang sebagai aplikasi edukasi yang menggabungkan
geografi, sejarah, budaya, dan permainan interaktif.

Melalui konsep petualangan dunia, anak dapat belajar dengan cara yang
menyenangkan dan aktif. Fokus utama produk bukan sekadar membuat anak
bermain, tetapi menjadikan setiap permainan sebagai pengalaman belajar
yang memiliki nilai edukasi.

**WORLD EXPLORER -- Explore the World, Discover the History!**

------------------------------------------------------------------------

**End of Document**
