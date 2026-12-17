import { HistoryChapter, HistoricalFigure } from '../types/game';
import { WW2ArtifactCard, WW2QuizItem } from './ww2History';

export const SCIENCE_CHAPTERS: HistoryChapter[] = [
  {
    id: 'sci-ch-1',
    chapterNumber: 1,
    title: 'Tata Surya & Teleskop Menembus Antariksa',
    period: 'Astronomi & Antariksa',
    summary:
      'Bagaimana teleskop Galileo hingga Teleskop Luar Angkasa James Webb membantu manusia melihat planet, bulan, dan galaksi jauh.',
    story: [
      'Lebih dari 400 tahun lalu, ilmuwan Italia bernama Galileo Galilei mengarahkan teleskop buatannya ke langit malam. Ia takjub melihat kawah di Bulan serta empat bulan kecil yang mengelilingi Planet Jupiter!',
      'Kini sains berkembang sangat jauh: manusia pernah menjejakkan kaki di Bulan lewat misi Apollo 11 (1969), dan para ilmuwan meluncurkan Teleskop Hubble serta James Webb yang memotret kelahiran bintang-bintang miliaran tahun cahaya jauhnya.',
    ],
    factVsLegend:
      'Fakta Sains: Cahaya Matahari membutuhkan waktu sekitar 8 menit 20 detik untuk menempuh jarak 150 juta kilometer hingga sampai ke mata kita di Bumi!',
    sceneTheme: 'liberty',
    interactiveObjects: [
      {
        id: 'sci-obj-galileo',
        label: 'Teleskop Galileo',
        x: 34,
        y: 52,
        icon: 'sparkles',
        fact: 'Galileo tidak menemukan teleskop pertama kali, tetapi dialah yang menyempurnakan lensanya hingga 30 kali pembesaran untuk meneliti planet!',
      },
      {
        id: 'sci-obj-webb',
        label: 'Teleskop James Webb',
        x: 72,
        y: 40,
        icon: 'globe',
        fact: 'Cermin emas heksagonal raksasa James Webb bekerja menggunakan cahaya inframerah untuk menembus awan debu galaksi yang tebal.',
      },
    ],
    checkQuestion: {
      question: 'Ilmuwan mana yang meneliti kawah Bulan dan bulan-bulan Jupiter dengan teleskop lebih dari 400 tahun lalu?',
      options: ['Galileo Galilei', 'Christopher Columbus', 'Marco Polo'],
      correctIndex: 0,
      explanation:
        'Galileo Galilei menyempurnakan teleskop pada tahun 1609 dan membuka era pengamatan astronomi modern.',
    },
  },
  {
    id: 'sci-ch-2',
    chapterNumber: 2,
    title: 'Keajaiban Listrik, Cahaya & Sinar-X',
    period: 'Fisika & Energi',
    summary:
      'Dari penemuan arus listrik bolak-balik Nikola Tesla hingga sinar-X Marie Curie yang menerangi dunia medis.',
    story: [
      'Bayangkan hidup tanpa lampu, kulkas, atau pengisi daya baterai! Berkat eksperimen cerdas penemu seperti Thomas Edison dan Nikola Tesla, arus listrik berhasil dialirkan dari pembangkit listrik ke rumah-rumah di seluruh kota melalui sistem arus bolak-balik (AC).',
      'Selain itu, ilmuwan menemukan spektrum gelombang elektromagnetik—mulai dari gelombang radio, cahaya tampak, hingga sinar-X yang dimanfaatkan Marie Curie untuk membantu dokter memeriksa tulang yang cedera tanpa operasi.',
    ],
    factVsLegend:
      'Fakta Sains: Gelombang radio, sinar-X, dan cahaya pelangi sebenarnya merupakan keluarga yang sama dalam spektrum elektromagnetik—hanya panjang gelombangnya yang berbeda!',
    sceneTheme: 'clock',
    interactiveObjects: [
      {
        id: 'sci-obj-tesla',
        label: 'Listrik Arus Bolak-Balik',
        x: 35,
        y: 54,
        icon: 'zap',
        fact: 'Arus bolak-balik (Alternating Current) rancangan Nikola Tesla dapat dikirim ratusan kilometer dengan kehilangan energi yang sangat kecil.',
      },
      {
        id: 'sci-obj-spectrum',
        label: 'Spektrum Cahaya & Radio',
        x: 72,
        y: 44,
        icon: 'radio',
        fact: 'Gelombang radio memungkinkan musik, suara telepon, dan sinyal radar bergerak cepat dengan kecepatan cahaya!',
      },
    ],
    checkQuestion: {
      question: 'Sistem listrik apakah yang dikembangkan Nikola Tesla sehingga energi listrik dapat dikirim jarak jauh ke rumah warga?',
      options: [
        'Arus bolak-balik (AC)',
        'Kincir angin kertas',
        'Kompas magnet kayu',
      ],
      correctIndex: 0,
      explanation:
        'Sistem listrik arus bolak-balik (AC) menjadi tulang punggung jaringan listrik modern di seluruh dunia.',
    },
  },
  {
    id: 'sci-ch-3',
    chapterNumber: 3,
    title: 'Dari Program Pertama Ada Lovelace ke Komputer Modern',
    period: 'Komputasi & Teknologi',
    summary:
      'Kenali Ada Lovelace sebagai pembuat algoritma komputer pertama dan evolusi mesin hitung menjadi laptop serta ponsel pintar.',
    story: [
      'Jauh sebelum ada layar sentuh atau internet, pada tahun 1843 seorang ahli matematika Inggris bernama Ada Lovelace menulis langkah-langkah hitungan untuk mesin mekanik "Analytical Engine". Ia menjadi programmer komputer pertama dalam sejarah!',
      'Seabad kemudian, Alan Turing merumuskan konsep mesin logika yang menjadi dasar seluruh komputer modern. Kini miliaran perangkat kecil di saku manusia bekerja jauh lebih cepat daripada komputer sebesar ruangan di tahun 1950-an.',
    ],
    factVsLegend:
      'Fakta Sains: Istilah "algoritma" berasal dari nama ilmuwan matematika Muslim abad ke-9, Al-Khwarizmi, yang bukunya memperkenalkan cara berhitung sistematis!',
    sceneTheme: 'bigben',
    interactiveObjects: [
      {
        id: 'sci-obj-lovelace',
        label: 'Catatan Algoritma 1843',
        x: 34,
        y: 52,
        icon: 'cpu',
        fact: 'Ada Lovelace bahkan memprediksi bahwa kelak komputer tidak hanya menghitung angka, tetapi juga bisa menciptakan musik dan gambar!',
      },
      {
        id: 'sci-obj-computer',
        label: 'Mikroprosesor Modern',
        x: 70,
        y: 46,
        icon: 'sparkles',
        fact: 'Satu keping prosesor modern seukuran kuku jari berisi miliaran sakelar elektronik superkecil bernama transistor.',
      },
    ],
    checkQuestion: {
      question: 'Siapakah ahli matematika abad ke-19 yang diakui sebagai programmer komputer pertama di dunia?',
      options: ['Ada Lovelace', 'Isaac Newton', 'R.A. Kartini'],
      correctIndex: 0,
      explanation:
        'Ada Lovelace menulis algoritma pertama untuk Mesin Analitik karya Charles Babbage pada tahun 1843.',
    },
  },
  {
    id: 'sci-ch-4',
    chapterNumber: 4,
    title: 'Rahasia Terumbu Karang & Panas Bumi Nusantara-Dunia',
    period: 'Ilmu Bumi & Biologi',
    summary:
      'Mengapa terumbu karang disebut hutan hujan bawah laut dan bagaimana tenaga panas bumi menghasilkan listrik ramah lingkungan.',
    story: [
      'Sekitar 71% permukaan Bumi ditutupi lautan! Di perairan tropis yang hangat seperti Segitiga Karang Indonesia dan negara-negara kepulauan Pasifik (Palau, Fiji, Kiribati), terumbu karang menjadi rumah bagi seperempat seluruh jenis ikan di samudra.',
      'Sementara di daratan vulkanik seperti Indonesia dan Islandia, panas alami dari perut Bumi (geotermal) memanaskan air bawah tanah menjadi uap air yang memutar turbin pembangkit listrik bersih—bahkan menyemburkan air mancur alami seperti Geysir!',
    ],
    factVsLegend:
      'Fakta Sains: Meski tampak seperti batu berwarna-warni, karang sebenarnya adalah koloni hewan laut mungil (polip) yang bekerja sama dengan alga mikroskopis!',
    sceneTheme: 'island',
    interactiveObjects: [
      {
        id: 'sci-obj-coral',
        label: 'Ekosistem Terumbu Karang',
        x: 34,
        y: 56,
        icon: 'fish',
        fact: 'Terumbu karang melindungi garis pantai dari ombak besar sekaligus menjaga keberagaman ikan laut.',
      },
      {
        id: 'sci-obj-geysir',
        label: 'Energi Panas Bumi (Geotermal)',
        x: 72,
        y: 44,
        icon: 'flame',
        fact: 'Indonesia dan Islandia termasuk negara dengan potensi energi panas bumi terbersih dan terbesar di dunia!',
      },
    ],
    checkQuestion: {
      question: 'Dari manakah sumber energi geotermal (panas bumi) berasal?',
      options: [
        'Panas alami dari dalam kerak Bumi',
        'Gesekan sayap burung merpati',
        'Pantulan cahaya lampu kota',
      ],
      correctIndex: 0,
      explanation:
        'Energi geotermal memanfaatkan panas alami dari dalam Bumi untuk menghasilkan uap penggerak turbin listrik bersih.',
    },
  },
  {
    id: 'sci-ch-5',
    chapterNumber: 5,
    title: 'Energi Terbarukan & Masa Depan Bumi Hijau',
    period: 'Ekologi & Inovasi Hijau',
    summary:
      'Bagaimana tenaga angin, panel surya, dan kebiasaan hemat energi membantu menjaga Bumi tetap sejuk bagi semua makhluk.',
    story: [
      'Matahari menyinari Bumi setiap hari dan angin terus berembus di laut serta bukit. Para insinyur sains menciptakan panel surya (sel fotovoltaik) yang mengubah cahaya matahari langsung menjadi listrik tanpa asap, serta turbin angin raksasa yang mengubah embusan angin menjadi daya bagi ribuan rumah.',
      'Anak-anak pun adalah ilmuwan cilik penjaga Bumi! Mematikan lampu saat siang, menanam pohon, menghemat air, dan memilah sampah plastik membantu menjaga keanekaragaman hayati di seluruh dunia.',
    ],
    factVsLegend:
      'Fakta Sains: Energi matahari yang mencapai Bumi hanya dalam satu jam sebenarnya lebih besar daripada total kebutuhan listrik seluruh dunia selama setahun!',
    sceneTheme: 'windmill',
    interactiveObjects: [
      {
        id: 'sci-obj-solar',
        label: 'Panel Surya Fotovoltaik',
        x: 34,
        y: 52,
        icon: 'sun',
        fact: 'Panel surya dipakai mulai dari atap rumah dan sekolah hingga memberi tenaga bagi satelit di luar angkasa!',
      },
      {
        id: 'sci-obj-wind',
        label: 'Turbin Angin Bersih',
        x: 72,
        y: 44,
        icon: 'wind',
        fact: 'Baling-baling turbin angin modern dirancang aerodinamis mirip sayap pesawat agar tetap berputar meski angin bertiup lembut.',
      },
    ],
    checkQuestion: {
      question: 'Dua contoh sumber energi bersih terbarukan yang tidak menghasilkan asap karbon saat beroperasi adalah...',
      options: [
        'Panel surya (matahari) dan turbin angin',
        'Membakar plastik dan batu bara terus-menerus',
        'Mesin uap kayu bakar tua',
      ],
      correctIndex: 0,
      explanation:
        'Energi matahari dan angin terus tersedia alami dan membantu mengurangi polusi udara.',
    },
  },
];

export const SCIENCE_FIGURES: HistoricalFigure[] = [
  {
    id: 'sci-fig-galileo',
    name: 'Galileo Galilei',
    era: '1564–1642',
    role: 'Bapak Astronomi Pengamatan Modern',
    description:
      'Menyempurnakan teleskop untuk meneliti permukaan Bulan, fase Planet Venus, dan empat bulan besar yang mengorbit Jupiter.',
    countryId: 'italy',
    color: '#2563EB',
  },
  {
    id: 'sci-fig-ada',
    name: 'Ada Lovelace',
    era: '1815–1852',
    role: 'Programmer Komputer Pertama Dunia',
    description:
      'Menulis algoritma komputer pertama pada tahun 1843 dan membayangkan mesin hitung yang bisa mengolah musik serta seni.',
    countryId: 'uk',
    color: '#9A83F5',
  },
  {
    id: 'sci-fig-marie',
    name: 'Marie Curie',
    era: '1867–1934',
    role: 'Peraih Dua Hadiah Nobel Sains',
    description:
      'Meneliti radioaktivitas dan memperluas penggunaan sinar-X medis yang menyelamatkan jutaan nyawa pasien di rumah sakit.',
    countryId: 'poland',
    color: '#7C3AED',
  },
  {
    id: 'sci-fig-tesla',
    name: 'Nikola Tesla',
    era: '1856–1943',
    role: 'Pelopor Listrik Arus Bolak-Balik',
    description:
      'Merancang motor induksi serta sistem transmisi listrik AC yang menyalakan lampu dan mesin di seluruh kota dunia.',
    countryId: 'usa',
    color: '#0284C7',
  },
  {
    id: 'sci-fig-einstein',
    name: 'Albert Einstein',
    era: '1879–1955',
    role: 'Fisikawan Teori Relativitas & Efek Fotolistrik',
    description:
      'Penjelasannya tentang paket cahaya (foton) dan relativitas mendasari teknologi panel surya hingga navigasi GPS masa kini!',
    countryId: 'germany',
    color: '#059669',
  },
  {
    id: 'sci-fig-turing',
    name: 'Alan Turing',
    era: '1912–1954',
    role: 'Bapak Ilmu Komputer Modern',
    description:
      'Merancang konsep Mesin Turing dan membantu dunia memasuki era komputasi digital modern.',
    countryId: 'uk',
    color: '#EA580C',
  },
];

export const SCIENCE_INVENTIONS: WW2ArtifactCard[] = [
  {
    id: 'sci-art-webb',
    name: 'Teleskop Antariksa James Webb',
    era: '2021 – Kini',
    countryLabel: 'Kolaborasi Global (NASA, ESA, CSA)',
    description:
      'Teleskop cermin emas 18 segmen yang mengorbit 1,5 juta kilometer dari Bumi untuk mempelajari galaksi purba dan atmosfer eksoplanet.',
    peaceLesson: 'Ilmuwan dari puluhan negara bekerja sama damai untuk menjawab misteri asal-usul alam semesta.',
    visualType: 'liberty',
    wikiTitle: 'James_Webb_Space_Telescope',
  },
  {
    id: 'sci-art-apollo',
    name: 'Misi Apollo 11 (Pendaratan Bulan)',
    era: '20 Juli 1969',
    countryLabel: 'Amerika Serikat',
    description:
      'Untuk pertama kalinya dalam sejarah, manusia melangkah di permukaan Bulan menggunakan komputer navigasi canggih era itu.',
    peaceLesson: 'Plakat di Bulan bertuliskan pesan persahabatan: "Kami datang dengan damai bagi seluruh umat manusia."',
    visualType: 'liberty',
    wikiTitle: 'Apollo_11',
  },
  {
    id: 'sci-art-computer',
    name: 'Komputer & Chip Silikon',
    era: '1940-an – Kini',
    countryLabel: 'Inggris & Global',
    description:
      'Berevolusi dari mesin seberat puluhan ton menjadi komputer supercepat yang mendukung pendidikan, kesehatan, dan animasi.',
    peaceLesson: 'Teknologi digital paling bermanfaat ketika dipakai belajar hal baru dan saling membantu.',
    visualType: 'bigben',
    wikiTitle: 'Computer',
  },
  {
    id: 'sci-art-coral',
    name: 'Ekosistem Terumbu Karang Tropis',
    era: 'Alami · Jutaan Tahun',
    countryLabel: 'Indonesia, Australia & Pasifik',
    description:
      'Struktur kalsium karbonat hidup yang menyokong ribuan spesies ikan, penyu, dan biota laut.',
    peaceLesson: 'Menjaga kebersihan laut dari sampah plastik melindungi rumah jutaan makhluk hidup!',
    visualType: 'island',
    wikiTitle: 'Great_Barrier_Reef',
  },
  {
    id: 'sci-art-solar',
    name: 'Panel Surya Ramah Lingkungan',
    era: 'Abad ke-20 – Kini',
    countryLabel: 'Seluruh Dunia',
    description:
      'Sel silikon yang menangkap energi cahaya matahari menjadi listrik bersih tanpa suara bising ataupun asap.',
    peaceLesson: 'Anak-anak di pulau terpencil sekalipun dapat belajar malam hari berkat listrik panel surya.',
    visualType: 'clock',
    wikiTitle: 'Solar_panel',
  },
  {
    id: 'sci-art-wind',
    name: 'Turbin Angin Energi Bersih',
    era: 'Modern',
    countryLabel: 'Belanda, Denmark & Dunia',
    description:
      'Mengubah tenaga angin laut dan darat menjadi energi listrik bersih bagi jutaan rumah tangga.',
    peaceLesson: 'Bekerja selaras dengan kekuatan alam membantu menjaga iklim Bumi tetap nyaman.',
    visualType: 'windmill',
    wikiTitle: 'Wind_turbine',
  },
];

export const SCIENCE_QUIZ: WW2QuizItem[] = [
  {
    id: 'sci-q1',
    question: 'Berapa lama kira-kira cahaya Matahari menempuh jarak hingga sampai ke Bumi?',
    options: ['Sekitar 8 menit 20 detik', 'Sekitar 5 tahun', 'Sekitar 1 bulan penuh', 'Langsung 0 detik tanpa waktu'],
    correctIndex: 0,
    explanation: 'Meski kecepatan cahaya sangat cepat (300.000 km/detik), jarak Matahari–Bumi membuat cahaya perlu ~8 menit 20 detik.',
    wikiTitle: 'Solar_System',
  },
  {
    id: 'sci-q2',
    question: 'Siapakah programmer komputer pertama yang menulis algoritma untuk mesin analitik pada tahun 1843?',
    options: ['Ada Lovelace', 'Thomas Edison', 'Galileo Galilei', 'Christopher Columbus'],
    correctIndex: 0,
    explanation: 'Ada Lovelace menulis algoritma komputer pertama jauh sebelum komputer elektronik modern tercipta.',
    wikiTitle: 'Ada_Lovelace',
  },
  {
    id: 'sci-q3',
    question: 'Teknologi apakah yang dikembangkan Galileo Galilei pada awal abad ke-17 hingga mampu melihat empat bulan Planet Jupiter?',
    options: ['Teleskop pembesaran lensa', 'Kapal selam bertenaga uap', 'Turbin angin lepas pantai', 'Mesin ketik mekanik'],
    correctIndex: 0,
    explanation: 'Dengan menyempurnakan teleskop, Galileo membuktikan benda-benda langit jauh lebih kaya daripada dugaan sebelumnya.',
    wikiTitle: 'Galileo_Galilei',
  },
  {
    id: 'sci-q4',
    question: 'Penemuan efek fotolistrik oleh Albert Einstein menjadi dasar kerja teknologi energi bersih apakah saat ini?',
    options: ['Panel surya (sel matahari)', 'Mesin uap batu bara', 'Lentera minyak kuno', 'Meriam air tradisional'],
    correctIndex: 0,
    explanation: 'Efek fotolistrik menjelaskan bagaimana partikel cahaya (foton) melepaskan elektron menjadi arus listrik di panel surya!',
    wikiTitle: 'Solar_panel',
  },
  {
    id: 'sci-q5',
    question: 'Jenis arus listrik yang dipelopori Nikola Tesla untuk mengalirkan daya dari pembangkit ke rumah-rumah jarak jauh adalah...',
    options: ['Arus bolak-balik (AC)', 'Arus kayu statis', 'Listrik kilat alami langsung', 'Baterai garam air'],
    correctIndex: 0,
    explanation: 'Listrik arus bolak-balik (AC) mudah dinaikkan dan diturunkan tegangannya lewat transformator sehingga efisien dikirim jauh.',
    wikiTitle: 'Nikola_Tesla',
  },
  {
    id: 'sci-q6',
    question: 'Meski tampak seperti batu indah di dasar laut, terumbu karang sebenarnya merupakan koloni...',
    options: ['Hewan laut mungil (polip karang) dan alga', 'Tumpukan plastik purba', 'Batu meteor dari Planet Mars', 'Akar pohon pinus'],
    correctIndex: 0,
    explanation: 'Polip karang adalah hewan hidup yang membangun rangka kapur dan bersimbiosis dengan alga berwarna cerah.',
    wikiTitle: 'Coral_reef',
  },
  {
    id: 'sci-q7',
    question: 'Cermin heksagonal berlapis emas di Teleskop Luar Angkasa James Webb menangkap jenis cahaya apakah?',
    options: ['Cahaya inframerah dari galaksi jauh', 'Bunyi siulan angin di Bumi', 'Gelombang pasang air laut', 'Gempa bumi dasar samudra'],
    correctIndex: 0,
    explanation: 'Kamera inframerah James Webb dapat melihat cahaya bintang purba yang terhalang awan debu kosmik.',
    wikiTitle: 'James_Webb_Space_Telescope',
  },
  {
    id: 'sci-q8',
    question: 'Apa sumber energi utama dari pembangkit listrik geotermal seperti yang banyak dikembangkan di Indonesia dan Islandia?',
    options: [
      'Panas alami dari perut Bumi',
      'Asap kendaraan bermotor',
      'Cahaya kunang-kunang malam',
      'Gelombang suara kapal selam',
    ],
    correctIndex: 0,
    explanation: 'Energi geotermal (panas bumi) memanfaatkan uap panas dari dalam kerak Bumi yang bersih dan terbarukan.',
    wikiTitle: 'Geysir',
  },
];
