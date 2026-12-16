import { HistoryChapter, HistoricalFigure, TimelineEvent } from '../types/game';
import { WW2ArtifactCard, WW2QuizItem, WW2TheaterCountry } from './ww2History';

export const WW1_CHAPTERS: HistoryChapter[] = [
  {
    id: 'ww1-ch-1',
    chapterNumber: 1,
    title: 'Pemicu Konflik & Sistem Aliansi Eropa 1914',
    period: 'Juni – Agustus 1914',
    summary:
      'Bagaimana ketegangan dan perjanjian aliansi antarnegara besar di Eropa tahun 1914 memicu Perang Dunia I.',
    story: [
      'Pada awal abad ke-20, negara-negara besar di Eropa membentuk kelompok persahabatan pertahanan (aliansi) yang saling berhadapan. Ketika terjadi ketegangan politik besar pada 28 Juni 1914 di kota Sarajevo, Bosnia (Jembatan Latin), perjanjian aliansi itu membuat satu perselisihan cepat menyeret banyak negara sekaligus ke dalam Perang Dunia I!',
      'Saat itu orang-orang menyebutnya "The Great War" (Perang Besar) karena belum pernah terjadi konflik yang melibatkan begitu banyak negara di Eropa hingga ke berbagai belahan dunia. Pelajaran pentingnya: dialog damai sejak dini dapat mencegah masalah kecil membesar menjadi konflik global.',
    ],
    factVsLegend:
      'Fakta Sejarah: Banyak orang awalnya mengira perang hanya akan berlangsung singkat hingga musim dingin 1914, padahal ternyata bertahan lebih dari empat tahun hingga November 1918.',
    sceneTheme: 'palace',
    interactiveObjects: [
      {
        id: 'ww1-obj-sarajevo',
        label: 'Jembatan Latin Sarajevo',
        x: 34,
        y: 54,
        icon: 'landmark',
        fact: 'Jembatan batu bersejarah di Sarajevo ini menjadi saksi peristiwa Juni 1914 yang memicu rangkaian pernyataan perang di Eropa.',
      },
      {
        id: 'ww1-obj-alliance',
        label: 'Istana Perdamaian Den Haag',
        x: 72,
        y: 44,
        icon: 'building',
        fact: 'Dibuka tahun 1913 di Belanda sebagai tempat menyelesaikan sengketa negara secara damai lewat hukum internasional—harapan yang harus terus dijaga.',
      },
    ],
    checkQuestion: {
      question: 'Di kota manakah peristiwa pada 28 Juni 1914 terjadi yang memicu pecahnya Perang Dunia I?',
      options: ['Sarajevo', 'Tokyo', 'Jakarta'],
      correctIndex: 0,
      explanation:
        'Peristiwa 28 Juni 1914 di Sarajevo, bersama sistem aliansi Eropa yang kaku, memicu pecahnya Perang Dunia I.',
    },
  },
  {
    id: 'ww1-ch-2',
    chapterNumber: 2,
    title: 'Gencatan Senjata Natal 1914 & Sepak Bola Persahabatan',
    period: 'Desember 1914',
    summary:
      'Kisah mengharukan pada malam Natal 1914 ketika para prajurit berhenti bertempur sementara, menyanyi bersama, dan bermain sepak bola!',
    story: [
      'Menjelang Natal pertama di tengah musim dingin Desember 1914 di Front Barat (Belgia dan Prancis), keajaiban kemanusiaan terjadi secara spontan. Para prajurit yang berjaga saling mendengar nyanyian lagu "Stille Nacht" / "Silent Night" dari sisi seberang!',
      'Esok paginya, banyak dari mereka keluar dengan tangan kosong untuk berjabat tangan, bertukar cokelat serta kancing seragam sebagai kenang-kenangan, bahkan mengadakan pertandingan sepak bola persahabatan di atas tanah bersalju. Peristiwa ini membuktikan bahwa di balik seragam berbeda, manusia tetap merindukan persaudaraan dan kedamaian.',
    ],
    factVsLegend:
      'Fakta Sejarah: Gencatan Senjata Natal 1914 benar-benar terjadi di beberapa titik Front Barat atas inisiatif para prajurit biasa di lapangan, dan kini dikenang lewat monumen sepak bola di Belgia.',
    sceneTheme: 'tower',
    interactiveObjects: [
      {
        id: 'ww1-obj-christmas',
        label: 'Gencatan Senjata Natal 1914',
        x: 36,
        y: 52,
        icon: 'heart',
        fact: 'Surat-surat prajurit Inggris, Jerman, dan Prancis yang dikirim ke keluarga mereka menceritakan betapa damainya suasana bernyanyi bersama malam itu.',
      },
      {
        id: 'ww1-obj-football',
        label: 'Sepak Bola Persahabatan',
        x: 70,
        y: 58,
        icon: 'globe',
        fact: 'Olahraga seperti sepak bola menyatukan orang dari berbagai bahasa dan negara dalam semangat sportivitas.',
      },
    ],
    checkQuestion: {
      question: 'Apa yang dilakukan para prajurit selama Gencatan Senjata Natal pada Desember 1914?',
      options: [
        'Berhenti bertempur sementara, bernyanyi Natal, bertukar hadiah, dan bermain sepak bola',
        'Membangun kapal penjelajah ke Mars',
        'Mengadakan lomba berlayar ke Kutub Selatan',
      ],
      correctIndex: 0,
      explanation:
        'Selama Christmas Truce 1914, para prajurit berjabat tangan, menyanyikan lagu Natal bersama, dan bermain sepak bola.',
    },
  },
  {
    id: 'ww1-ch-3',
    chapterNumber: 3,
    title: 'Mobil Sinar-X Marie Curie & Palang Merah',
    period: '1915 – 1917',
    summary:
      'Bagaimana ilmuwan Marie Curie dan para relawan medis memakai sains sinar-X untuk menolong lebih dari sejuta prajurit terluka!',
    story: [
      'Peraih dua Hadiah Nobel, Marie Curie, tidak tinggal diam melihat banyak korban terluka. Ia menyadari bahwa mesin sinar-X (X-ray) sangat membantu dokter melihat bagian dalam tubuh pasien secara akurat sebelum melakukan operasi penyelamatan!',
      'Bersama putrinya Irène yang baru berusia 17 tahun, Marie melengkapi 20 mobil van menjadi klinik sinar-X keliling yang dijuluki "Petites Curies" (Curie Kecil). Tidak hanya itu, ia juga melatih sekitar 150 perempuan operator sinar-X dan ratusan relawan Palang Merah sehingga lebih dari satu juta orang berhasil diperiksa dan dirawat.',
    ],
    factVsLegend:
      'Fakta Sejarah: Penemuan sinar-X medis keliling dari era ini berkembang menjadi teknologi rontgen modern di rumah sakit dan puskesmas yang menyelamatkan nyawa setiap hari.',
    sceneTheme: 'clock',
    interactiveObjects: [
      {
        id: 'ww1-obj-curie',
        label: 'Marie Curie & Petites Curies',
        x: 35,
        y: 48,
        icon: 'sparkles',
        fact: 'Marie Curie menyetir sendiri mobil sinar-X menuju pos-pos perawatan medis di Prancis dan Belgia untuk menolong pasien.',
      },
      {
        id: 'ww1-obj-xray',
        label: 'Teknologi Foto Sinar-X',
        x: 72,
        y: 42,
        icon: 'cpu',
        fact: 'Dengan dinamo generator dari mesin mobil, klinik keliling Marie Curie mampu menyalakan alat rontgen bahkan di tempat tanpa listrik!',
      },
    ],
    checkQuestion: {
      question: 'Inovasi medis apa yang dipimpin ilmuwan Marie Curie selama Perang Dunia I untuk menolong pasien?',
      options: [
        'Mobil klinik sinar-X keliling ("Petites Curies")',
        'Kapal selam bertenaga surya',
        'Kompas kayu kuno Dinasti Han',
      ],
      correctIndex: 0,
      explanation:
        'Marie Curie memimpin armada mobil sinar-X "Petites Curies" yang membantu dokter menyelamatkan ratusan ribu nyawa.',
    },
  },
  {
    id: 'ww1-ch-4',
    chapterNumber: 4,
    title: 'Merpati Pos Cher Ami & Teknologi Penerbangan Awal',
    period: '1916 – 1918',
    summary:
      'Kisah nyata burung merpati pos pahlawan bernama Cher Ami dan lahirnya inovasi pesawat terbang serta komunikasi radio.',
    story: [
      'Sebelum ada ponsel atau internet, kabel telepon sering terputus sehingga komunikasi cepat amat sulit. Karena itu, burung merpati pos terlatih menjadi pembawa pesan penting yang tak tergantikan!',
      'Yang paling terkenal adalah Cher Ami ("Sahabat Terkasih" dalam bahasa Prancis). Pada Oktober 1918, hampir 200 prajurit "Lost Battalion" terkepung dan terancam tembakan nyasar dari rekan sendiri. Cher Ami terbang menembus bahaya sejauh puluhan kilometer hanya dalam sekitar 25 menit membawa pesan kecil di kakinya hingga seluruh rekannya berhasil diselamatkan!',
    ],
    factVsLegend:
      'Fakta Sejarah: Cher Ami dianugerahi medali kehormatan Croix de Guerre atas jasanya menyelamatkan 194 nyawa, sementara pesawat biplane PD I membuka jalan lahirnya maskapai penerbangan sipil dunia.',
    sceneTheme: 'palace',
    interactiveObjects: [
      {
        id: 'ww1-obj-cherami',
        label: 'Merpati Pos Cher Ami',
        x: 34,
        y: 56,
        icon: 'feather',
        fact: 'Meski terluka dalam penerbangan bersejarahnya pada 1918, Cher Ami dirawat dengan penuh kasih dan dikenang di Museum Smithsonian.',
      },
      {
        id: 'ww1-obj-biplane',
        label: 'Pesawat Bersayap Ganda (Biplane)',
        x: 70,
        y: 36,
        icon: 'plane',
        fact: 'Teknologi mesin dan sayap pesawat berkembang pesat pada 1914–1918, lalu segera dipakai mengantar surat pos udara dan penumpang damai.',
      },
    ],
    checkQuestion: {
      question: 'Siapakah Cher Ami yang sangat terkenal karena jasanya menyelamatkan hampir 200 nyawa pada Oktober 1918?',
      options: [
        'Seekor burung merpati pos pengantar pesan penyelamat',
        'Kapal uap pengangkut rempah',
        'Menara jam di pusat kota London',
      ],
      correctIndex: 0,
      explanation:
        'Cher Ami adalah burung merpati pos heroik yang berhasil membawa pesan koordinat sehingga hampir 200 prajurit terselamatkan.',
    },
  },
  {
    id: 'ww1-ch-5',
    chapterNumber: 5,
    title: '11 November 1918, Bunga Poppy & Liga Bangsa-Bangsa',
    period: '1918 – 1920',
    summary:
      'Perang Dunia I resmi berakhir pada jam 11, tanggal 11, bulan 11 tahun 1918, disusul harapan baru berdirinya Liga Bangsa-Bangsa.',
    story: [
      'Setelah empat tahun lebih peperangan besar yang menguras tenaga jutaan keluarga di berbagai benua, perjanjian gencatan senjata (Armistice) ditandatangani di sebuah gerbong kereta api di Hutan Compiègne, Prancis. Tembakan resmi berhenti tepat pada pukul 11.00 pagi tanggal 11 November 1918!',
      'Sejak itu, orang di berbagai negara mengenakan pin bunga poppy merah sebagai pengingat untuk selalu menghargai perdamaian. Pada Januari 1920, negara-negara dunia mendirikan Liga Bangsa-Bangsa (League of Nations) di Jenewa, Swiss—organisasi perdamaian global pertama yang kelak menjadi pelajaran berharga bagi lahirnya PBB setelah Perang Dunia II.',
    ],
    factVsLegend:
      'Fakta Sejarah: Karena Liga Bangsa-Bangsa belum cukup kuat mencegah konflik pada 1930-an, ketegangan baru pun muncul hingga pecahnya Perang Dunia II tahun 1939. Itulah sebabnya PBB (1945) dibangun dengan aturan kerja sama yang jauh lebih kuat!',
    sceneTheme: 'palace',
    interactiveObjects: [
      {
        id: 'ww1-obj-armistice',
        label: 'Hari Gencatan Senjata 11/11/1918',
        x: 34,
        y: 54,
        icon: 'clock',
        fact: 'Setiap tanggal 11 November pukul 11.00, banyak negara mengheningkan cipta sejenak untuk mengenang pentingnya perdamaian.',
      },
      {
        id: 'ww1-obj-poppy',
        label: 'Bunga Poppy & Liga Bangsa-Bangsa',
        x: 72,
        y: 44,
        icon: 'flower',
        fact: 'Bunga poppy merah tumbuh subur di tanah Eropa yang tenang kembali, menjadi simbol harapan agar perang tak pernah terulang.',
      },
    ],
    checkQuestion: {
      question: 'Organisasi perdamaian dunia pertama apakah yang didirikan pada tahun 1920 setelah berakhirnya Perang Dunia I?',
      options: [
        'Liga Bangsa-Bangsa (League of Nations)',
        'Kerajaan Majapahit',
        'Ekspedisi Kutub Selatan',
      ],
      correctIndex: 0,
      explanation:
        'Liga Bangsa-Bangsa didirikan di Jenewa pada Januari 1920 sebagai forum perdamaian internasional pertama—cikal bakal PBB.',
    },
  },
];

export const WW1_FIGURES: HistoricalFigure[] = [
  {
    id: 'ww1-fig-marie',
    name: 'Marie Curie',
    era: '1867–1934',
    role: 'Ilmuwan Nobel & Pelopor Klinik Sinar-X',
    description:
      'Mendirikan 20 mobil sinar-X keliling ("Petites Curies") dan melatih 150 perempuan operator rontgen untuk menolong lebih dari satu juta pasien.',
    countryId: 'poland',
    color: '#7C3AED',
  },
  {
    id: 'ww1-fig-wilson',
    name: 'Woodrow Wilson',
    era: '1856–1924',
    role: 'Presiden AS ke-28 & Penggagas 14 Poin',
    description:
      'Mengajukan gagasan "14 Poin Perdamaian" serta mendorong lahirnya Liga Bangsa-Bangsa untuk mencegah perang di masa depan.',
    countryId: 'usa',
    color: '#2563EB',
  },
  {
    id: 'ww1-fig-lloyd',
    name: 'David Lloyd George',
    era: '1863–1945',
    role: 'Perdana Menteri Inggris Masa PD I',
    description:
      'Memimpin pemerintahan Inggris di akhir PD I dan ikut menghadiri Konferensi Perdamaian Paris tahun 1919.',
    countryId: 'uk',
    color: '#0284C7',
  },
  {
    id: 'ww1-fig-clemenceau',
    name: 'Georges Clemenceau',
    era: '1841–1929',
    role: 'Perdana Menteri Prancis Masa PD I',
    description:
      'Tokoh pemimpin Prancis yang dijuluki "Sang Harimau" dalam mempertahankan negaranya hingga gencatan senjata 1918.',
    countryId: 'france',
    color: '#E11D48',
  },
  {
    id: 'ww1-fig-owen',
    name: 'Wilfred Owen',
    era: '1893–1918',
    role: 'Penyair Perdamaian Dunia',
    description:
      'Menulis puisi-puisi menyentuh yang menggambarkan betapa berharganya kehidupan damai bagi anak-anak dan generasi muda.',
    countryId: 'uk',
    color: '#059669',
  },
  {
    id: 'ww1-fig-cherami',
    name: 'Cher Ami',
    era: 'Pahlawan 1918',
    role: 'Burung Merpati Pos Pembawa Pesan',
    description:
      'Terbang cepat mengantarkan koordinat penyelamatan di Hutan Argonne hingga hampir 200 prajurit terselamatkan dan diberi medali kehormatan.',
    countryId: 'france',
    color: '#EA580C',
  },
];

export const WW1_ARTIFACTS_AND_SITES: WW2ArtifactCard[] = [
  {
    id: 'ww1-art-christmas',
    name: 'Gencatan Senjata Natal 1914',
    era: '25 Desember 1914',
    countryLabel: 'Belgia & Prancis',
    description:
      'Momen langka saat prajurit dari sisi berlawanan menyanyikan lagu Natal, bertukar makanan, dan bermain sepak bola bersama.',
    peaceLesson: 'Kebaikan hati, musik, dan olahraga selalu bisa membuka jembatan persahabatan.',
    visualType: 'tower',
    wikiTitle: 'Christmas_truce',
  },
  {
    id: 'ww1-art-curie',
    name: 'Mobil Rontgen "Petites Curies"',
    era: '1914–1918',
    countryLabel: 'Prancis & Polandia',
    description:
      'Klinik sinar-X berjalan yang dirancang Marie Curie sehingga dokter segera mengetahui posisi luka sebelum mengoperasi pasien.',
    peaceLesson: 'Ilmu pengetahuan terbaik adalah sains yang menolong sesama dan menjaga kesehatan!',
    visualType: 'clock',
    wikiTitle: 'Marie_Curie',
  },
  {
    id: 'ww1-art-cherami',
    name: 'Burung Merpati Pos Cher Ami',
    era: 'Oktober 1918',
    countryLabel: 'AS & Prancis',
    description:
      'Burung merpati pos terlatih yang terbang menembus kabut dan bahaya untuk mengantar pesan penyelamatan nyawa.',
    peaceLesson: 'Hewan pun menjadi sahabat berjasa bagi manusia ketika kita merawat dan melatihnya dengan kasih.',
    visualType: 'palace',
    wikiTitle: 'Cher_Ami',
  },
  {
    id: 'ww1-art-poppy',
    name: 'Bunga Poppy Merah Perdamaian',
    era: 'Sejak 1918',
    countryLabel: 'Seluruh Dunia',
    description:
      'Bunga merah yang tumbuh di padang Flanders dan dipilih sebagai simbol internasional untuk mengenang nilai perdamaian.',
    peaceLesson: 'Mengingat sejarah membantu kita berjanji menjaga kerukunan di sekolah, keluarga, dan dunia.',
    visualType: 'bigben',
    wikiTitle: 'Remembrance_poppy',
  },
  {
    id: 'ww1-art-peace-palace',
    name: 'Istana Perdamaian (Peace Palace)',
    era: '1913 – Kini',
    countryLabel: 'Den Haag, Belanda',
    description:
      'Gedung megah tempat Mahkamah Internasional berada, dibangun sebagai pusat penyelesaian konflik antarbangsa secara hukum.',
    peaceLesson: 'Aturan yang adil dan musyawarah membantu negara menyelesaikan perbedaan tanpa bertengkar.',
    visualType: 'palace',
    wikiTitle: 'Peace_Palace',
  },
  {
    id: 'ww1-art-palace-nations',
    name: 'Palais des Nations (Liga Bangsa-Bangsa)',
    era: '1920 – 1946',
    countryLabel: 'Jenewa, Swiss',
    description:
      'Bekas markas Liga Bangsa-Bangsa yang kini menjadi kantor penting PBB di Eropa untuk urusan kemanusiaan dan anak-anak.',
    peaceLesson: 'Dari kegagalan Liga Bangsa-Bangsa sebelum PD II, dunia belajar membangun PBB yang lebih kokoh.',
    visualType: 'liberty',
    wikiTitle: 'Palace_of_Nations',
  },
];

export const WW1_THEATER_COUNTRIES: WW2TheaterCountry[] = [
  { countryId: 'uk', roleTitle: 'Front Barat, Gencatan Natal 1914 & Simbol Bunga Poppy', eraNote: '1914–1918', theater: 'Eropa' },
  { countryId: 'france', roleTitle: 'Medis Petites Curies, Cher Ami & Gerbong Compiègne 1918', eraNote: '1914–1918', theater: 'Eropa' },
  { countryId: 'germany', roleTitle: 'Salah Satu Kekuatan Utama PD I & Perjanjian Damai', eraNote: '1914–1918', theater: 'Eropa' },
  { countryId: 'russia', roleTitle: 'Front Timur & Perubahan Sejarah Besar 1917', eraNote: '1914–1917', theater: 'Eropa' },
  { countryId: 'italy', roleTitle: 'Front Pegunungan Alpen & Negara Sekutu 1915', eraNote: '1915–1918', theater: 'Eropa' },
  { countryId: 'turkey', roleTitle: 'Sejarah Kekaisaran Utsmaniyah & Lahirnya Republik Turki', eraNote: '1914–1923', theater: 'Eropa' },
  { countryId: 'usa', roleTitle: 'Masuk Tahun 1917 & Gagasan 14 Poin Perdamaian', eraNote: '1917–1918', theater: 'Pasifik & Asia' },
  { countryId: 'switzerland', roleTitle: 'Negara Netral & Tuan Rumah Liga Bangsa-Bangsa di Jenewa', eraNote: '1914–1920', theater: 'Eropa' },
  { countryId: 'poland', roleTitle: 'Kembali Merdeka 1918 & Kampung Halaman Marie Curie', eraNote: '1918', theater: 'Eropa' },
];

export const WW1_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'ww1-tl-1',
    countryId: 'ww1',
    yearSort: 1914.5,
    yearLabel: '28 Jun – Agu 1914',
    title: 'Peristiwa Sarajevo & Pecahnya PD I',
    description: 'Sistem aliansi negara-negara Eropa memicu Perang Dunia I dimulai pada musim panas 1914.',
  },
  {
    id: 'ww1-tl-2',
    countryId: 'ww1',
    yearSort: 1914.9,
    yearLabel: '25 Des 1914',
    title: 'Gencatan Senjata Natal 1914',
    description: 'Prajurit di Front Barat berhenti bertempur sementara, menyanyi Natal, dan bermain sepak bola.',
  },
  {
    id: 'ww1-tl-3',
    countryId: 'ww1',
    yearSort: 1915,
    yearLabel: '1915 – 1917',
    title: 'Mobil Sinar-X Marie Curie',
    description: 'Marie Curie dan putrinya Irène mengoperasikan klinik rontgen keliling "Petites Curies" bagi rumah sakit.',
  },
  {
    id: 'ww1-tl-4',
    countryId: 'ww1',
    yearSort: 1917,
    yearLabel: 'Apr 1917',
    title: 'Amerika Serikat Bergabung',
    description: 'AS terjun ke Perang Dunia I dan Presiden Woodrow Wilson menyuarakan 14 Poin Perdamaian.',
  },
  {
    id: 'ww1-tl-5',
    countryId: 'ww1',
    yearSort: 1918,
    yearLabel: '11 Nov 1918',
    title: 'Hari Gencatan Senjata (Armistice Day)',
    description: 'Tepat pukul 11.00 tanggal 11 November 1918, Perang Dunia I resmi berakhir!',
  },
  {
    id: 'ww1-tl-6',
    countryId: 'ww1',
    yearSort: 1920,
    yearLabel: '10 Jan 1920',
    title: 'Liga Bangsa-Bangsa Berdiri',
    description: 'Organisasi perdamaian global pertama dibentuk di Jenewa, menjadi cikal bakal PBB.',
  },
];

export const WW1_QUIZ: WW2QuizItem[] = [
  {
    id: 'ww1-q1',
    question: 'Tahun berapakah Perang Dunia I dimulai dan berakhir?',
    options: ['1914 – 1918', '1939 – 1945', '1776 – 1783', '1965 – 1970'],
    correctIndex: 0,
    explanation: 'Perang Dunia I berlangsung dari musim panas 1914 hingga Gencatan Senjata 11 November 1918.',
    wikiTitle: 'World_War_I',
  },
  {
    id: 'ww1-q2',
    question: 'Pada Desember 1914 terjadi peristiwa mengharukan bernama Gencatan Senjata Natal (Christmas Truce), di mana para prajurit...',
    options: [
      'Menyanyi lagu Natal bersama dan bermain sepak bola persahabatan',
      'Berlayar menuju Kutub Utara mencari harta karun',
      'Menemukan mesin ketik kode Enigma',
      'Membangun Tembok Besar baru',
    ],
    correctIndex: 0,
    explanation: 'Pada Natal 1914 di Front Barat, para prajurit meletakkan senjata sementara untuk berjabat tangan dan bermain sepak bola.',
    wikiTitle: 'Christmas_truce',
  },
  {
    id: 'ww1-q3',
    question: 'Ilmuwan peraih Nobel yang merancang 20 mobil klinik sinar-X keliling ("Petites Curies") untuk menolong pasien PD I adalah...',
    options: ['Marie Curie', 'Anne Frank', 'Galileo Galilei', 'Leonardo da Vinci'],
    correctIndex: 0,
    explanation: 'Marie Curie dan putrinya Irène membantu lebih dari satu juta pasien lewat layanan sinar-X keliling.',
    wikiTitle: 'Marie_Curie',
  },
  {
    id: 'ww1-q4',
    question: 'Siapakah "Cher Ami" yang menerima medali kehormatan karena berhasil mengantarkan pesan penyelamatan bagi hampir 200 prajurit pada tahun 1918?',
    options: [
      'Seekor burung merpati pos terlatih',
      'Sebuah kapal selam penjelajah',
      'Seekor singa sirkus di Paris',
      'Kereta api uap cepat',
    ],
    correctIndex: 0,
    explanation: 'Cher Ami adalah burung merpati pos pemberani yang terbang menembus bahaya demi menyelamatkan nyawa 194 orang.',
    wikiTitle: 'Cher_Ami',
  },
  {
    id: 'ww1-q5',
    question: 'Tanggal berapakah Hari Gencatan Senjata (Armistice Day) yang menandai berakhirnya Perang Dunia I?',
    options: ['11 November 1918', '1 September 1939', '6 Juni 1944', '17 Agustus 1945'],
    correctIndex: 0,
    explanation: 'Gencatan senjata ditandatangani di Compiègne, Prancis, dan berlaku tepat pukul 11.00 pada 11 November 1918.',
    wikiTitle: 'Armistice_of_11_November_1918',
  },
  {
    id: 'ww1-q6',
    question: 'Bunga merah apakah yang menjadi simbol internasional untuk mengenang perdamaian sejak berakhirnya Perang Dunia I?',
    options: ['Bunga Poppy Merah', 'Bunga Teratai Putih', 'Bunga Kaktus Gurun', 'Bunga Sakura Biru'],
    correctIndex: 0,
    explanation: 'Bunga poppy merah menjadi lambang penghormatan dan doa agar perdamaian dunia selalu terjaga.',
    wikiTitle: 'Remembrance_poppy',
  },
  {
    id: 'ww1-q7',
    question: 'Organisasi perdamaian dunia pertama yang lahir di Jenewa pada tahun 1920 setelah PD I (sebelum akhirnya digantikan PBB pada 1945) adalah...',
    options: [
      'Liga Bangsa-Bangsa (League of Nations)',
      'Kerajaan Romawi Timur',
      'Perhimpunan Pelaut Pasifik',
      'Asosiasi Antariksa Internasional',
    ],
    correctIndex: 0,
    explanation: 'Liga Bangsa-Bangsa adalah organisasi perdamaian global pertama; kelemahannya diperbaiki saat PBB dibentuk tahun 1945.',
    wikiTitle: 'Palace_of_Nations',
  },
  {
    id: 'ww1-q8',
    question: 'Mengapa penting mempelajari sejarah Perang Dunia I dan Perang Dunia II sekaligus?',
    options: [
      'Agar kita memahami bagaimana konflik bisa membesar dan mengapa kerja sama damai seperti PBB sangat dibutuhkan',
      'Agar kita melupakan geografi benua Eropa dan Asia',
      'Karena kedua perang terjadi di Planet Mars',
      'Agar manusia tidak lagi membuat ilmu kedokteran',
    ],
    correctIndex: 0,
    explanation: 'Mempelajari PD I (1914–1918) hingga PD II (1939–1945) mengajarkan nilai dialog, empati, dan kerja sama antarbangsa.',
    wikiTitle: 'Peace_Palace',
  },
];
