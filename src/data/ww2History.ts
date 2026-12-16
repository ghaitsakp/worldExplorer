import { HistoryChapter, HistoricalFigure, TimelineEvent } from '../types/game';

export interface WW2ArtifactCard {
  id: string;
  name: string;
  era: string;
  countryLabel: string;
  description: string;
  peaceLesson: string;
  visualType: string;
  wikiTitle: string;
  searchQuery?: string;
}

export interface WW2TheaterCountry {
  countryId: string;
  roleTitle: string;
  eraNote: string;
  theater: 'Eropa' | 'Pasifik & Asia' | 'Nusantara';
}

export interface WW2QuizItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  wikiTitle: string;
  searchQuery?: string;
}

export const WW2_CHAPTERS: HistoryChapter[] = [
  {
    id: 'ww2-ch-1',
    chapterNumber: 1,
    title: 'Awal Konflik di Eropa & Kapal Kecil Dunkirk',
    period: '1939 – 1940',
    summary:
      'Bagaimana Perang Dunia II dimulai di Eropa tahun 1939 dan kisah kerja sama warga menyelamatkan pasukan di Pantai Dunkirk.',
    story: [
      'Perang Dunia II bermula pada 1 September 1939 ketika ketegangan antarnegara besar di Eropa memuncak setelah Jerman menginvasi Polandia. Dua hari kemudian, Inggris dan Prancis menyatakan perang untuk membela kedaulatan negara-negara Eropa.',
      'Pada Mei 1940, ratusan ribu tentara Sekutu terjebak di pantai kota Dunkirk, Prancis. Dalam peristiwa bersejarah bernama Operasi Dynamo, ratusan pemilik kapal nelayan, feri, dan perahu kecil sipil dari Inggris ikut menyeberangi Selat Inggris demi menolong dan memulangkan lebih dari 338.000 orang dengan selamat!',
    ],
    factVsLegend:
      'Fakta Sejarah: Persatuan warga sipil pemilik perahu kecil bersama angkatan laut di Dunkirk dikenang sebagai bukti bahwa keberanian dan gotong royong mampu menyelamatkan ratusan ribu nyawa.',
    sceneTheme: 'palace',
    interactiveObjects: [
      {
        id: 'ww2-obj-dunkirk',
        label: 'Perahu Kecil Dunkirk',
        x: 34,
        y: 62,
        icon: 'ship',
        fact: 'Lebih dari 800 kapal sipil kecil—disebut "Little Ships of Dunkirk"—berlayar bolak-balik mengangkut prajurit dari pantai dangkal ke kapal besar.',
      },
      {
        id: 'ww2-obj-warsaw',
        label: 'Kota Tua Warsawa',
        x: 72,
        y: 38,
        icon: 'landmark',
        fact: 'Kota Warsawa di Polandia mengalami kerusakan besar saat perang, tetapi warganya kelak bersatu membangunnya kembali hingga diakui UNESCO!',
      },
    ],
    checkQuestion: {
      question: 'Tanggal berapakah Perang Dunia II resmi pecah di Eropa ketika Polandia diserang?',
      options: ['1 September 1939', '17 Agustus 1945', '10 November 1945'],
      correctIndex: 0,
      explanation:
        'Perang Dunia II dimulai pada 1 September 1939 saat Jerman menyerang Polandia, memicu keterlibatan banyak negara dunia.',
    },
  },
  {
    id: 'ww2-ch-2',
    chapterNumber: 2,
    title: 'Sains Pemecah Kode Enigma & Penemuan Radar',
    period: '1940 – 1943',
    summary:
      'Para ahli matematika dan ilmuwan bekerja bersama memecahkan sandi rahasia Enigma serta menciptakan radar pelindung langit.',
    story: [
      'Selama perang, pesan-pesan rahasia dikirim lewat gelombang radio menggunakan mesin penyandi canggih bernama Enigma. Sekilas kodenya tampak mustahil ditebak karena berubah jutaan kali setiap hari!',
      'Di tempat rahasia bernama Bletchley Park di Inggris, ilmuwan matematika brilian Alan Turing bersama ratusan pemecah kode—termasuk banyak perempuan ahli bahasa dan insinyur—merancang mesin elektromekanis "Bombe" (cikal bakal komputer modern) untuk membaca pesan itu sekaligus mengembangkan teknologi Radar untuk melindungi kapal pangan.',
    ],
    factVsLegend:
      'Fakta Sejarah: Pekerjaan tim Alan Turing dan ahli sandi Polandia sebelumnya (seperti Marian Rejewski) mempercepat berakhirnya perang hingga sekitar dua tahun dan melahirkan ilmu komputer modern!',
    sceneTheme: 'clock',
    interactiveObjects: [
      {
        id: 'ww2-obj-enigma',
        label: 'Mesin Kode Enigma',
        x: 36,
        y: 56,
        icon: 'cpu',
        fact: 'Enigma memakai roda-roda berputar (rotor) dan kabel colokan untuk mengubah huruf pesan menjadi kode acak yang sangat rumit.',
      },
      {
        id: 'ww2-obj-radar',
        label: 'Stasiun Radar Chain Home',
        x: 70,
        y: 34,
        icon: 'radio',
        fact: 'Gelombang radio dari menara radar mampu mendeteksi pesawat di balik awan tebal dari jarak ratusan kilometer sehingga warga sempat masuk ke tempat perlindungan.',
      },
    ],
    checkQuestion: {
      question: 'Siapa ilmuwan matematika terkenal di Bletchley Park yang membantu memecahkan kode Enigma?',
      options: ['Alan Turing', 'Galileo Galilei', 'Wright Bersaudara'],
      correctIndex: 0,
      explanation:
        'Alan Turing dan timnya merancang mesin Bombe untuk memecahkan sandi Enigma, yang juga menjadi pondasi lahirnya komputer modern.',
    },
  },
  {
    id: 'ww2-ch-3',
    chapterNumber: 3,
    title: 'Front Pasifik & Dampak di Asia Tenggara',
    period: '1941 – 1943',
    summary:
      'Konflik meluas ke Samudra Pasifik setelah peristiwa Pearl Harbor dan berdampak besar bagi bangsa-bangsa di Asia Tenggara termasuk Indonesia.',
    story: [
      'Pada 7 Desember 1941, serangan mendadak di pangkalan laut Pearl Harbor, Hawaii, membuat Amerika Serikat resmi bergabung ke pihak Sekutu bersama Inggris, Uni Soviet, dan Tiongkok. Sejak saat itu, perang benar-benar meluas menjadi perang global di Asia dan Pasifik.',
      'Pada awal 1942, pasukan Jepang bergerak masuk ke Asia Tenggara, termasuk wilayah Indonesia (Hindia Belanda saat itu). Meski masa itu penuh kesulitan ekonomi dan kerja paksa yang berat bagi rakyat, semangat persatuan dan tekad para tokoh pergerakan Indonesia untuk merdeka sendiri justru tumbuh semakin kuat.',
    ],
    factVsLegend:
      'Fakta Sejarah: Pulau-pulau kecil di Samudra Pasifik seperti Kepulauan Marshall, Palau, dan Nauru pun pernah menjadi wilayah strategis penting selama kampanye Pasifik.',
    sceneTheme: 'island',
    interactiveObjects: [
      {
        id: 'ww2-obj-pearl',
        label: 'Monumen USS Arizona',
        x: 34,
        y: 52,
        icon: 'anchor',
        fact: 'Monumen putih tenang di Pearl Harbor kini menjadi tempat penghormatan dan pengingat pentingnya menjaga perdamaian di Samudra Pasifik.',
      },
      {
        id: 'ww2-obj-pacific',
        label: 'Peta Jalur Pasifik',
        x: 72,
        y: 44,
        icon: 'compass',
        fact: 'Di kawasan Pasifik, pesawat dan kapal laut melintasi jarak ribuan kilometer antar-atol karang dan kepulauan tropis.',
      },
    ],
    checkQuestion: {
      question: 'Peristiwa pada 7 Desember 1941 yang membuat Amerika Serikat resmi terlibat dalam Perang Dunia II adalah...',
      options: [
        'Serangan di Pearl Harbor, Hawaii',
        'Pendaratan manusia di Bulan',
        'Berdirinya Menara Eiffel',
      ],
      correctIndex: 0,
      explanation:
        'Serangan udara di pangkalan Pearl Harbor pada 7 Desember 1941 menandai masuknya Amerika Serikat secara penuh ke Perang Dunia II.',
    },
  },
  {
    id: 'ww2-ch-4',
    chapterNumber: 4,
    title: 'Buku Harian Anne Frank & Pendaratan D-Day',
    period: '1942 – Juni 1944',
    summary:
      'Kisah harapan seorang gadis bernama Anne Frank di Amsterdam dan operasi gabungan terbesar Sekutu membebaskan Eropa Barat.',
    story: [
      'Di kota Amsterdam, Belanda, seorang gadis remaja bernama Anne Frank terpaksa bersembunyi bersama keluarganya dari penindasan rezim Nazi. Di dalam buku harian bersampul kotak-kotak merah-putihnya, Anne menulis harapan tentang kebaikan hati manusia dan cita-cita menjadi penulis.',
      'Sementara itu, pada 6 Juni 1944 (dikenal sebagai D-Day), ratusan ribu pasukan Sekutu dari Inggris, Amerika Serikat, Kanada, dan negara sahabat mendarat di pantai Normandia, Prancis. Operasi ini membuka jalan pembebasan kota-kota Eropa Barat menuju perdamaian.',
    ],
    factVsLegend:
      'Fakta Sejarah: "Buku Harian Anne Frank" telah diterjemahkan ke lebih dari 70 bahasa di seluruh dunia sebagai pelajaran berharga melawan kebencian dan diskriminasi.',
    sceneTheme: 'palace',
    interactiveObjects: [
      {
        id: 'ww2-obj-anne',
        label: 'Buku Harian Anne Frank',
        x: 33,
        y: 50,
        icon: 'book',
        fact: 'Buku harian pemberian ulang tahun ke-13 itu dinamai "Kitty" oleh Anne dan kini disimpan abadi di Museum Anne Frank House, Amsterdam.',
      },
      {
        id: 'ww2-obj-dday',
        label: 'Pantai Normandia D-Day',
        x: 72,
        y: 55,
        icon: 'map',
        fact: 'Pantai Normandia di Prancis Utara kini menjadi tempat peringatan persahabatan dan pengorbanan demi kebebasan Eropa.',
      },
    ],
    checkQuestion: {
      question: 'Tanggal 6 Juni 1944 dalam sejarah Perang Dunia II dikenal dengan nama D-Day, yaitu peristiwa...',
      options: [
        'Pendaratan besar pasukan Sekutu di pantai Normandia, Prancis',
        'Penemuan pertama mesin cetak Gutenberg',
        'Pembukaan Olimpiade Modern pertama di Athena',
      ],
      correctIndex: 0,
      explanation:
        'D-Day (6 Juni 1944) adalah operasi pendaratan amfibi Sekutu di Normandia untuk membebaskan Eropa Barat.',
    },
  },
  {
    id: 'ww2-ch-5',
    chapterNumber: 5,
    title: 'Berakhirnya PD II & Proklamasi Indonesia 1945',
    period: 'Mei – September 1945',
    summary:
      'Perang berakhir di Eropa dan Pasifik pada 1945, membuka momentum emas Proklamasi Kemerdekaan Indonesia pada 17 Agustus 1945!',
    story: [
      'Pada 8 Mei 1945, perang di Eropa resmi berakhir (Hari Kemenangan di Eropa). Tidak lama kemudian, pada pertengahan Agustus 1945, Jepang menyerah kepada Sekutu setelah hampir enam tahun peperangan global yang melelahkan.',
      'Para pemuda dan pemimpin Indonesia segera memanfaatkan momentum sejarah ini! Pada malam 16 Agustus 1945, teks proklamasi dirumuskan di rumah Laksamana Muda Tadashi Maeda (kini Museum Perumusan Naskah Proklamasi), lalu pada 17 Agustus 1945 pukul 10.00 WIB, Ir. Soekarno didampingi Drs. Mohammad Hatta membacakan Proklamasi Kemerdekaan Indonesia di Jalan Pegangsaan Timur No. 56, Jakarta!',
    ],
    factVsLegend:
      'Fakta Sejarah: Akhir Perang Dunia II secara resmi ditandatangani pada 2 September 1945 di atas kapal USS Missouri, dua minggu setelah Indonesia lebih dulu menyatakan kemerdekaannya.',
    sceneTheme: 'monas',
    interactiveObjects: [
      {
        id: 'ww2-obj-proklamasi',
        label: 'Teks Proklamasi 1945',
        x: 36,
        y: 44,
        icon: 'scroll',
        fact: 'Naskah Proklamasi diketik rapi oleh Sayuti Melik setelah ditulis tangan oleh Ir. Soekarno bersama Mohammad Hatta dan Achmad Soebardjo.',
      },
      {
        id: 'ww2-obj-maeda',
        label: 'Rumah Perumusan Naskah',
        x: 70,
        y: 52,
        icon: 'building',
        fact: 'Gedung di Jalan Imam Bonjol No. 1 Jakarta itu kini menjadi Museum Perumusan Naskah Proklamasi yang bisa dikunjungi pelajar!',
      },
    ],
    checkQuestion: {
      question: 'Peristiwa bersejarah apakah yang diraih bangsa Indonesia tepat setelah Jepang menyerah di akhir Perang Dunia II?',
      options: [
        'Proklamasi Kemerdekaan Indonesia pada 17 Agustus 1945',
        'Pembangunan Candi Borobudur',
        'Penemuan peta tongkat Pasifik',
      ],
      correctIndex: 0,
      explanation:
        'Para pendiri bangsa segera memproklamasikan Kemerdekaan Republik Indonesia pada 17 Agustus 1945 di Jakarta.',
    },
  },
  {
    id: 'ww2-ch-6',
    chapterNumber: 6,
    title: 'Lahirnya PBB & Janji Perdamaian Dunia',
    period: '24 Oktober 1945 – Kini',
    summary:
      'Setelah perang paling besar dalam sejarah berakhir, bangsa-bangsa dunia mendirikan Perserikatan Bangsa-Bangsa (PBB) agar perdamaian selalu terjaga.',
    story: [
      'Melihat betapa menyedihkannya akibat perang dunia, 51 negara berkumpul di San Francisco pada tahun 1945 untuk menandatangani Piagam Perserikatan Bangsa-Bangsa (PBB). Pada 24 Oktober 1945, PBB resmi berdiri!',
      'Tiga tahun kemudian, Eleanor Roosevelt memimpin penyusunan Deklarasi Universal Hak Asasi Manusia (1948) yang menyatakan bahwa semua anak dan manusia di seluruh dunia lahir merdeka serta setara martabatnya. Kini, Perserikatan Bangsa-Bangsa menjadi forum bersama untuk menjaga perdamaian, pendidikan (UNESCO), dan kesehatan anak (UNICEF).',
    ],
    factVsLegend:
      'Fakta Sejarah: Tanggal 24 Oktober diperingati setiap tahun sebagai Hari Perserikatan Bangsa-Bangsa (United Nations Day) di seluruh dunia.',
    sceneTheme: 'liberty',
    interactiveObjects: [
      {
        id: 'ww2-obj-un-hq',
        label: 'Markas Besar PBB',
        x: 36,
        y: 46,
        icon: 'globe',
        fact: 'Gedung Markas Besar PBB di tepi Sungai East, New York, mengibarkan bendera hampir seluruh negara di dunia secara sejajar.',
      },
      {
        id: 'ww2-obj-un-charter',
        label: 'Deklarasi HAM 1948',
        x: 70,
        y: 50,
        icon: 'heart',
        fact: 'Dokumen bersejarah ini melindungi hak setiap anak untuk belajar, aman, dan hidup damai tanpa diskriminasi.',
      },
    ],
    checkQuestion: {
      question: 'Organisasi internasional apakah yang resmi berdiri pada 24 Oktober 1945 setelah PD II untuk menjaga perdamaian dunia?',
      options: [
        'Perserikatan Bangsa-Bangsa (PBB / UN)',
        'Liga Bajak Laut Atlantik',
        'Kerajaan Romawi Kuno',
      ],
      correctIndex: 0,
      explanation:
        'Perserikatan Bangsa-Bangsa (PBB) didirikan pada 24 Oktober 1945 agar negara-negara menyelesaikan perselisihan lewat dialog damai.',
    },
  },
];

export const WW2_FIGURES: HistoricalFigure[] = [
  {
    id: 'ww2-fig-churchill',
    name: 'Winston Churchill',
    era: '1874–1965',
    role: 'Perdana Menteri Inggris Masa Perang',
    description: 'Pemimpin Inggris yang pidato-pidatonya menguatkan semangat warga selama Pertempuran Britania tahun 1940.',
    countryId: 'uk',
    color: '#2563EB',
  },
  {
    id: 'ww2-fig-turing',
    name: 'Alan Turing',
    era: '1912–1954',
    role: 'Ilmuwan Pemecah Kode Enigma & Pelopor Komputer',
    description: 'Matematikawan brilian di Bletchley Park yang membantu memecahkan sandi Enigma dan meletakkan dasar ilmu komputer modern.',
    countryId: 'uk',
    color: '#7C3AED',
  },
  {
    id: 'ww2-fig-fdr',
    name: 'Franklin D. Roosevelt',
    era: '1882–1945',
    role: 'Presiden Amerika Serikat ke-32',
    description: 'Memimpin Amerika Serikat melewati masa krisis ekonomi dan Perang Dunia II serta menggagas berdirinya PBB.',
    countryId: 'usa',
    color: '#DC2626',
  },
  {
    id: 'ww2-fig-anne',
    name: 'Anne Frank',
    era: '1929–1945',
    role: 'Penulis Muda & Simbol Harapan Perdamaian',
    description: 'Catatan hariannya saat bersembunyi di Amsterdam mengingatkan dunia akan pentingnya kasih sayang dan anti-penindasan.',
    countryId: 'netherlands',
    color: '#9A83F5',
  },
  {
    id: 'ww2-fig-soekarno-hatta',
    name: 'Soekarno & Mohammad Hatta',
    era: 'Proklamator 1945',
    role: 'Bapak Pendiri Bangsa Indonesia',
    description: 'Memanfaatkan berakhirnya PD II pada Agustus 1945 untuk memproklamasikan Kemerdekaan Republik Indonesia.',
    countryId: 'indonesia',
    color: '#E11D48',
  },
  {
    id: 'ww2-fig-eleanor',
    name: 'Eleanor Roosevelt',
    era: '1884–1962',
    role: 'Ketua Penyusun Deklarasi HAM PBB',
    description: 'Memimpin perumusan Deklarasi Universal Hak Asasi Manusia tahun 1948 setelah berakhirnya Perang Dunia II.',
    countryId: 'usa',
    color: '#059669',
  },
];

export const WW2_ARTIFACTS_AND_SITES: WW2ArtifactCard[] = [
  {
    id: 'ww2-art-enigma',
    name: 'Mesin Penyandi Enigma & Bletchley Park',
    era: '1939–1945',
    countryLabel: 'Inggris & Polandia',
    description:
      'Mesin tik mekanis dengan roda rotor berputar yang dipakai mengirim sandi rahasia, sebelum berhasil dipecahkan oleh ilmuwan di Bletchley Park.',
    peaceLesson: 'Ilmu matematika dan kerja sama tim mengalahkan teka-teki paling rumit tanpa kekerasan.',
    visualType: 'clock',
    wikiTitle: 'Enigma_machine',
  },
  {
    id: 'ww2-art-spitfire',
    name: 'Teknologi Radar & Pesawat Spitfire',
    era: '1940',
    countryLabel: 'Inggris',
    description:
      'Kombinasi menara radar peringatan dini dan pesawat baling-baling cepat Spitfire melindungi kota-kota dari serangan udara 1940.',
    peaceLesson: 'Teknologi radar kini dipakai di seluruh dunia untuk keselamatan penerbangan sipil dan ramalan cuaca!',
    visualType: 'bigben',
    wikiTitle: 'Supermarine_Spitfire',
  },
  {
    id: 'ww2-art-annehouse',
    name: 'Buku Harian Anne Frank (Museum Amsterdam)',
    era: '1942–1944',
    countryLabel: 'Belanda',
    description:
      'Catatan tulisan tangan seorang remaja yang tetap memelihara harapan akan persaudaraan manusia selama masa sulit.',
    peaceLesson: 'Menghormati perbedaan suku, agama, dan budaya membuat dunia aman bagi semua anak.',
    visualType: 'palace',
    wikiTitle: 'Anne_Frank_House',
  },
  {
    id: 'ww2-art-dday',
    name: 'Pantai Bersejarah Normandia (D-Day)',
    era: '6 Juni 1944',
    countryLabel: 'Prancis',
    description:
      'Lokasi operasi gabungan terbesar lintas Selat Inggris yang menandai dimulainya pembebasan Eropa Barat.',
    peaceLesson: 'Hari ini Prancis, Inggris, Jerman, dan tetangga Eropa bekerja sama damai dalam persatuan Eropa.',
    visualType: 'tower',
    wikiTitle: 'Normandy_landings',
  },
  {
    id: 'ww2-art-proklamasi',
    name: 'Naskah Proklamasi Kemerdekaan RI',
    era: '17 Agustus 1945',
    countryLabel: 'Indonesia',
    description:
      'Dokumen proklamasi yang ditandatangani Soekarno-Hatta atas nama bangsa Indonesia di penghujung Perang Dunia II.',
    peaceLesson: 'Kemerdekaan adalah hak segala bangsa untuk membangun pendidikan, keadilan, dan persahabatan dunia.',
    visualType: 'monas',
    wikiTitle: 'Proclamation_of_Indonesian_Independence',
  },
  {
    id: 'ww2-art-un',
    name: 'Piagam & Markas Besar PBB',
    era: '24 Oktober 1945',
    countryLabel: 'Seluruh Dunia (New York)',
    description:
      'Lembaga internasional yang lahir langsung dari tekad umat manusia setelah Perang Dunia II agar konflik tidak terulang kembali.',
    peaceLesson: 'Dialog dan kerja sama internasional jauh lebih kuat daripada perselisihan.',
    visualType: 'liberty',
    wikiTitle: 'United_Nations_headquarters',
  },
];

export const WW2_THEATER_COUNTRIES: WW2TheaterCountry[] = [
  { countryId: 'poland', roleTitle: 'Awal Konflik 1939 & Kebangkitan Kota Tua', eraNote: '1939–1945', theater: 'Eropa' },
  { countryId: 'uk', roleTitle: 'Evakuasi Dunkirk, Radar & Bletchley Park', eraNote: '1939–1945', theater: 'Eropa' },
  { countryId: 'france', roleTitle: 'Pertahanan Eropa & Pendaratan D-Day Normandia', eraNote: '1940 & 1944', theater: 'Eropa' },
  { countryId: 'netherlands', roleTitle: 'Kisah Anne Frank & Ketabahan Warga', eraNote: '1940–1945', theater: 'Eropa' },
  { countryId: 'germany', roleTitle: 'Pusat Sejarah Eropa & Perdamaian Pasca-1945', eraNote: '1939–1945', theater: 'Eropa' },
  { countryId: 'russia', roleTitle: 'Front Timur & Pertempuran Stalingrad', eraNote: '1941–1945', theater: 'Eropa' },
  { countryId: 'usa', roleTitle: 'Pearl Harbor, D-Day & Pendirian PBB', eraNote: '1941–1945', theater: 'Pasifik & Asia' },
  { countryId: 'japan', roleTitle: 'Perang Pasifik & Pembangunan Damai Pasca-1945', eraNote: '1941–1945', theater: 'Pasifik & Asia' },
  { countryId: 'indonesia', roleTitle: 'Momentum Proklamasi Kemerdekaan 17 Agustus 1945', eraNote: '1942–1945', theater: 'Nusantara' },
];

export const WW2_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'ww2-tl-1',
    countryId: 'ww2',
    yearSort: 1939,
    yearLabel: '1 Sep 1939',
    title: 'Perang Dunia II Dimulai di Eropa',
    description: 'Jerman menyerang Polandia, memulai Perang Dunia II di Benua Eropa.',
  },
  {
    id: 'ww2-tl-2',
    countryId: 'ww2',
    yearSort: 1940,
    yearLabel: 'Mei 1940',
    title: 'Evakuasi Perahu Kecil Dunkirk',
    description: 'Ratusan kapal sipil dan angkatan laut menyelamatkan lebih dari 338 ribu prajurit dari pantai Dunkirk.',
  },
  {
    id: 'ww2-tl-3',
    countryId: 'ww2',
    yearSort: 1941,
    yearLabel: '7 Des 1941',
    title: 'Peristiwa Pearl Harbor di Pasifik',
    description: 'Serangan di Hawaii menandai masuknya Amerika Serikat dalam Perang Dunia II.',
  },
  {
    id: 'ww2-tl-4',
    countryId: 'ww2',
    yearSort: 1944,
    yearLabel: '6 Jun 1944',
    title: 'Pendaratan Sekutu D-Day Normandia',
    description: 'Pasukan Sekutu mendarat di Normandia untuk membebaskan Eropa Barat.',
  },
  {
    id: 'ww2-tl-5',
    countryId: 'ww2',
    yearSort: 1945.6,
    yearLabel: '17 Agu 1945',
    title: 'Proklamasi Kemerdekaan Indonesia',
    description: 'Menjelang berakhirnya PD II di Pasifik, Soekarno dan Hatta memproklamasikan kemerdekaan Indonesia.',
  },
  {
    id: 'ww2-tl-6',
    countryId: 'ww2',
    yearSort: 1945.8,
    yearLabel: '24 Okt 1945',
    title: 'Perserikatan Bangsa-Bangsa (PBB) Berdiri',
    description: 'Negara-negara dunia membentuk PBB agar perdamaian dan hak asasi manusia terlindungi.',
  },
];

export const WW2_QUIZ: WW2QuizItem[] = [
  {
    id: 'ww2-q1',
    question: 'Kapan Perang Dunia II resmi dimulai di Benua Eropa?',
    options: ['1 September 1939', '17 Agustus 1945', '28 Oktober 1928', '24 Oktober 1945'],
    correctIndex: 0,
    explanation: 'Perang Dunia II pecah pada 1 September 1939 saat Jerman menginvasi Polandia.',
    wikiTitle: 'Warsaw_Old_Town',
  },
  {
    id: 'ww2-q2',
    question: 'Di pantai Prancis manakah ratusan perahu nelayan & kapal kecil Inggris mengevakuasi lebih dari 338.000 pasukan pada tahun 1940?',
    options: ['Dunkirk', 'Santorini', 'Bali', 'Bondi Beach'],
    correctIndex: 0,
    explanation: 'Evakuasi Dunkirk (Operasi Dynamo) terkenal karena keberanian para pemilik kapal kecil sipil menolong pasukan.',
    wikiTitle: 'Dunkirk_evacuation',
  },
  {
    id: 'ww2-q3',
    question: 'Mesin penyandi pesan rahasia terkenal selama Perang Dunia II yang berhasil dipecahkan oleh Alan Turing dan tim Bletchley Park adalah...',
    options: ['Mesin Enigma', 'Mesin Cetak Gutenberg', 'Mesin Uap Watt', 'Kompas Dinasti Han'],
    correctIndex: 0,
    explanation: 'Pemecahan kode Enigma di Bletchley Park ikut melahirkan dasar komputer modern!',
    wikiTitle: 'Enigma_machine',
  },
  {
    id: 'ww2-q4',
    question: 'Teknologi gelombang radio yang dikembangkan saat PD II untuk mendeteksi pesawat di balik awan dan kini dipakai bandara seluruh dunia adalah...',
    options: ['Radar', 'Kincir Angin', 'Teropong Bintang Kuno', 'Layar Sabut'],
    correctIndex: 0,
    explanation: 'Radar (Radio Detection and Ranging) amat penting untuk keselamatan lalu lintas udara dan cuaca.',
    wikiTitle: 'Chain_Home',
  },
  {
    id: 'ww2-q5',
    question: 'Peristiwa pada 7 Desember 1941 yang membuat Amerika Serikat terjun ke kancah Perang Dunia II terjadi di...',
    options: ['Pearl Harbor, Hawaii', 'Menara Eiffel, Paris', 'Tembok Besar, Tiongkok', 'Sungai Nil, Mesir'],
    correctIndex: 0,
    explanation: 'Serangan di pangkalan laut Pearl Harbor menandai mulainya keterlibatan penuh AS di Pasifik dan Eropa.',
    wikiTitle: 'USS_Arizona_Memorial',
  },
  {
    id: 'ww2-q6',
    question: 'Siapakah gadis muda di Amsterdam yang menulis buku harian terkenal tentang harapan perdamaian selama masa persembunyian PD II?',
    options: ['Anne Frank', 'R.A. Kartini', 'Marie Curie', 'Amelia Earhart'],
    correctIndex: 0,
    explanation: 'Buku harian Anne Frank telah dibaca jutaan anak dan pelajar di seluruh dunia sebagai pesan perdamaian.',
    wikiTitle: 'Anne_Frank_House',
  },
  {
    id: 'ww2-q7',
    question: 'Operasi pendaratan besar pasukan Sekutu pada 6 Juni 1944 (D-Day) berlangsung di pantai...',
    options: ['Normandia, Prancis', 'Anibare, Nauru', 'Copacabana, Brasil', 'Ancol, Jakarta'],
    correctIndex: 0,
    explanation: 'Pendaratan di lima sektor pantai Normandia membuka jalan pembebasan Eropa Barat.',
    wikiTitle: 'Normandy_landings',
  },
  {
    id: 'ww2-q8',
    question: 'Momentum berakhirnya Perang Dunia II pada pertengahan Agustus 1945 segera dimanfaatkan rakyat Indonesia untuk melakukan...',
    options: [
      'Proklamasi Kemerdekaan Indonesia 17 Agustus 1945',
      'Membangun Candi Prambanan',
      'Menemukan Kutub Selatan',
      'Membuat kapal selam nuklir',
    ],
    correctIndex: 0,
    explanation: 'Soekarno dan Hatta membacakan Teks Proklamasi pada 17 Agustus 1945, dua hari setelah Jepang menyerah.',
    wikiTitle: 'Proclamation_of_Indonesian_Independence',
  },
  {
    id: 'ww2-q9',
    question: 'Di rumah siapakah naskah Proklamasi Kemerdekaan Indonesia dirumuskan pada malam 16 Agustus 1945?',
    options: ['Laksamana Muda Tadashi Maeda', 'Sir Stamford Raffles', 'Marco Polo', 'Cristoforo Colombo'],
    correctIndex: 0,
    explanation: 'Rumah Laksamana Maeda di Jalan Imam Bonjol No. 1 Jakarta kini menjadi Museum Perumusan Naskah Proklamasi.',
    wikiTitle: 'Formulation_of_Proclamation_Text_Museum',
  },
  {
    id: 'ww2-q10',
    question: 'Organisasi dunia apakah yang resmi dibentuk pada 24 Oktober 1945 setelah PD II agar seluruh negara menjaga perdamaian bersama?',
    options: ['Perserikatan Bangsa-Bangsa (PBB)', 'Kerajaan Majapahit', 'Perkumpulan Penjelajah Kutub', 'Sarekat Dagang Rempah'],
    correctIndex: 0,
    explanation: 'PBB lahir pada 24 Oktober 1945 dengan tujuan mencegah perang dunia berulang dan memajukan kerja sama antarbangsa.',
    wikiTitle: 'United_Nations_headquarters',
  },
];
