import { ArtifactItem, CountryData, HistoricalFigure, InteractiveObject, LandmarkItem } from '../types/game';
import { PhotoSpec } from '../utils/wikiPhotos';

/**
 * Pemetaan judul artikel Wikipedia berbahasa Inggris untuk semua 186 landmark
 * agar setiap landmark menampilkan foto asli beresolusi tajam.
 */
export const LANDMARK_PHOTO_MAP: Record<string, PhotoSpec> = {
  // Indonesia
  'lm-borobudur': { wikiTitle: 'Borobudur' },
  'lm-monas': { wikiTitle: 'National_Monument_(Indonesia)', searchQuery: 'Monas Jakarta' },
  'lm-prambanan': { wikiTitle: 'Prambanan' },
  // Japan
  'lm-fuji': { wikiTitle: 'Mount_Fuji' },
  'lm-kinkaku': { wikiTitle: 'Kinkaku-ji' },
  'lm-tokyotower': { wikiTitle: 'Tokyo_Tower' },
  // Egypt
  'lm-pyramid': { wikiTitle: 'Great_Pyramid_of_Giza' },
  'lm-sphinx': { wikiTitle: 'Great_Sphinx_of_Giza' },
  'lm-karnak': { wikiTitle: 'Karnak' },
  // China
  'lm-greatwall': { wikiTitle: 'Great_Wall_of_China' },
  'lm-forbidden': { wikiTitle: 'Forbidden_City' },
  'lm-terracotta': { wikiTitle: 'Terracotta_Army' },
  // India
  'lm-tajmahal': { wikiTitle: 'Taj_Mahal' },
  'lm-redfort': { wikiTitle: 'Red_Fort' },
  'lm-indiagate': { wikiTitle: 'India_Gate' },
  // UK
  'lm-bigben': { wikiTitle: 'Big_Ben' },
  'lm-stonehenge': { wikiTitle: 'Stonehenge' },
  'lm-towerbridge': { wikiTitle: 'Tower_Bridge' },
  // France
  'lm-eiffel': { wikiTitle: 'Eiffel_Tower' },
  'lm-louvre': { wikiTitle: 'Louvre' },
  'lm-arc': { wikiTitle: 'Arc_de_Triomphe' },
  // Italy
  'lm-colosseum': { wikiTitle: 'Colosseum' },
  'lm-pisa': { wikiTitle: 'Leaning_Tower_of_Pisa' },
  'lm-venice': { wikiTitle: 'Grand_Canal_(Venice)' },
  // Greece
  'lm-parthenon': { wikiTitle: 'Parthenon' },
  'lm-olympia': { wikiTitle: 'Olympia,_Greece' },
  'lm-santorini': { wikiTitle: 'Santorini' },
  // USA
  'lm-liberty': { wikiTitle: 'Statue_of_Liberty' },
  'lm-canyon': { wikiTitle: 'Grand_Canyon' },
  'lm-goldengate': { wikiTitle: 'Golden_Gate_Bridge' },
  // South Korea
  'lm-south_korea-1': { wikiTitle: 'Gyeongbokgung' },
  'lm-south_korea-2': { wikiTitle: 'N_Seoul_Tower' },
  'lm-south_korea-3': { wikiTitle: 'Cheomseongdae' },
  // Thailand
  'lm-thailand-1': { wikiTitle: 'Grand_Palace' },
  'lm-thailand-2': { wikiTitle: 'Wat_Arun' },
  'lm-thailand-3': { wikiTitle: 'Ayutthaya_Historical_Park' },
  // Vietnam
  'lm-vietnam-1': { wikiTitle: 'Hạ_Long_Bay', searchQuery: 'Ha Long Bay' },
  'lm-vietnam-2': { wikiTitle: 'Hội_An', searchQuery: 'Hoi An Ancient Town' },
  'lm-vietnam-3': { wikiTitle: 'Temple_of_Literature,_Hanoi' },
  // Malaysia
  'lm-malaysia-1': { wikiTitle: 'Petronas_Towers' },
  'lm-malaysia-2': { wikiTitle: 'Malacca_City', searchQuery: 'Stadthuys Melaka' },
  'lm-malaysia-3': { wikiTitle: 'Batu_Caves' },
  // Singapore
  'lm-singapore-1': { wikiTitle: 'Merlion' },
  'lm-singapore-2': { wikiTitle: 'Gardens_by_the_Bay' },
  'lm-singapore-3': { wikiTitle: 'Singapore_Botanic_Gardens' },
  // Philippines
  'lm-philippines-1': { wikiTitle: 'Rice_Terraces_of_the_Philippine_Cordilleras' },
  'lm-philippines-2': { wikiTitle: 'Intramuros' },
  'lm-philippines-3': { wikiTitle: 'Puerto_Princesa_Subterranean_River_National_Park' },
  // Saudi Arabia
  'lm-saudi_arabia-1': { wikiTitle: 'Hegra_(Mada\'in_Salih)', searchQuery: 'Hegra AlUla' },
  'lm-saudi_arabia-2': { wikiTitle: 'Masmak_fortress' },
  'lm-saudi_arabia-3': { wikiTitle: 'Diriyah' },
  // Turkey
  'lm-turkey-1': { wikiTitle: 'Hagia_Sophia' },
  'lm-turkey-2': { wikiTitle: 'Cappadocia' },
  'lm-turkey-3': { wikiTitle: 'Pamukkale' },
  // UAE
  'lm-uae-1': { wikiTitle: 'Burj_Khalifa' },
  'lm-uae-2': { wikiTitle: 'Sheikh_Zayed_Grand_Mosque' },
  'lm-uae-3': { wikiTitle: 'Museum_of_the_Future' },
  // Pakistan
  'lm-pakistan-1': { wikiTitle: 'Badshahi_Mosque' },
  'lm-pakistan-2': { wikiTitle: 'Mohenjo-daro' },
  'lm-pakistan-3': { wikiTitle: 'K2' },
  // Nepal
  'lm-nepal-1': { wikiTitle: 'Mount_Everest' },
  'lm-nepal-2': { wikiTitle: 'Boudhanath' },
  'lm-nepal-3': { wikiTitle: 'Bhaktapur_Durbar_Square' },
  // Spain
  'lm-spain-1': { wikiTitle: 'Sagrada_Família' },
  'lm-spain-2': { wikiTitle: 'Alhambra' },
  'lm-spain-3': { wikiTitle: 'Museo_del_Prado' },
  // Russia
  'lm-russia-1': { wikiTitle: 'Saint_Basil\'s_Cathedral' },
  'lm-russia-2': { wikiTitle: 'Hermitage_Museum' },
  'lm-russia-3': { wikiTitle: 'Lake_Baikal' },
  // Germany
  'lm-germany-1': { wikiTitle: 'Brandenburg_Gate' },
  'lm-germany-2': { wikiTitle: 'Neuschwanstein_Castle' },
  'lm-germany-3': { wikiTitle: 'Cologne_Cathedral' },
  // Netherlands
  'lm-netherlands-1': { wikiTitle: 'Kinderdijk' },
  'lm-netherlands-2': { wikiTitle: 'Canals_of_Amsterdam' },
  'lm-netherlands-3': { wikiTitle: 'Keukenhof' },
  // Portugal
  'lm-portugal-1': { wikiTitle: 'Belém_Tower' },
  'lm-portugal-2': { wikiTitle: 'Pena_Palace' },
  'lm-portugal-3': { wikiTitle: '25_de_Abril_Bridge' },
  // Switzerland
  'lm-switzerland-1': { wikiTitle: 'Matterhorn' },
  'lm-switzerland-2': { wikiTitle: 'Kapellbrücke' },
  'lm-switzerland-3': { wikiTitle: 'Old_City_of_Bern' },
  // Sweden
  'lm-sweden-1': { wikiTitle: 'Gamla_stan' },
  'lm-sweden-2': { wikiTitle: 'Vasa_Museum' },
  'lm-sweden-3': { wikiTitle: 'Abisko_National_Park', searchQuery: 'Aurora borealis Sweden Lapland' },
  // Norway
  'lm-norway-1': { wikiTitle: 'Geirangerfjord' },
  'lm-norway-2': { wikiTitle: 'Oslo_Opera_House' },
  'lm-norway-3': { wikiTitle: 'Bryggen' },
  // Poland
  'lm-poland-1': { wikiTitle: 'Warsaw_Old_Town' },
  'lm-poland-2': { wikiTitle: 'Wawel_Castle' },
  'lm-poland-3': { wikiTitle: 'Wieliczka_Salt_Mine' },
  // Ireland
  'lm-ireland-1': { wikiTitle: 'Cliffs_of_Moher' },
  'lm-ireland-2': { wikiTitle: 'Trinity_College_Library' },
  'lm-ireland-3': { wikiTitle: 'Newgrange' },
  // Morocco
  'lm-morocco-1': { wikiTitle: 'Chefchaouen' },
  'lm-morocco-2': { wikiTitle: 'Aït_Benhaddou' },
  'lm-morocco-3': { wikiTitle: 'Hassan_II_Mosque' },
  // Kenya
  'lm-kenya-1': { wikiTitle: 'Maasai_Mara' },
  'lm-kenya-2': { wikiTitle: 'Mount_Kenya' },
  'lm-kenya-3': { wikiTitle: 'Lamu_Old_Town' },
  // South Africa
  'lm-south_africa-1': { wikiTitle: 'Table_Mountain' },
  'lm-south_africa-2': { wikiTitle: 'Kruger_National_Park' },
  'lm-south_africa-3': { wikiTitle: 'Boulders_Beach' },
  // Nigeria
  'lm-nigeria-1': { wikiTitle: 'Zuma_Rock' },
  'lm-nigeria-2': { wikiTitle: 'Osun-Osogbo' },
  'lm-nigeria-3': { wikiTitle: 'Olumirin_waterfalls', searchQuery: 'Erin Ijesha Waterfall' },
  // Ethiopia
  'lm-ethiopia-1': { wikiTitle: 'Rock-Hewn_Churches,_Lalibela' },
  'lm-ethiopia-2': { wikiTitle: 'Fasil_Ghebbi' },
  'lm-ethiopia-3': { wikiTitle: 'Obelisk_of_Axum' },
  // Tanzania
  'lm-tanzania-1': { wikiTitle: 'Mount_Kilimanjaro' },
  'lm-tanzania-2': { wikiTitle: 'Serengeti_National_Park' },
  'lm-tanzania-3': { wikiTitle: 'Stone_Town' },
  // Ghana
  'lm-ghana-1': { wikiTitle: 'Black_Star_Gate' },
  'lm-ghana-2': { wikiTitle: 'Kakum_National_Park' },
  'lm-ghana-3': { wikiTitle: 'Manhyia_Palace' },
  // Canada
  'lm-canada-1': { wikiTitle: 'Niagara_Falls' },
  'lm-canada-2': { wikiTitle: 'Lake_Louise_(Alberta)' },
  'lm-canada-3': { wikiTitle: 'CN_Tower' },
  // Mexico
  'lm-mexico-1': { wikiTitle: 'Chichen_Itza' },
  'lm-mexico-2': { wikiTitle: 'Pyramid_of_the_Sun' },
  'lm-mexico-3': { wikiTitle: 'Xochimilco' },
  // Cuba
  'lm-cuba-1': { wikiTitle: 'El_Capitolio', searchQuery: 'Old Havana Capitolio' },
  'lm-cuba-2': { wikiTitle: 'Morro_Castle_(Havana)' },
  'lm-cuba-3': { wikiTitle: 'Viñales_Valley' },
  // Costa Rica
  'lm-costa_rica-1': { wikiTitle: 'Arenal_Volcano' },
  'lm-costa_rica-2': { wikiTitle: 'Monteverde_Cloud_Forest_Reserve' },
  'lm-costa_rica-3': { wikiTitle: 'Tortuguero_National_Park' },
  // Brazil
  'lm-brazil-1': { wikiTitle: 'Christ_the_Redeemer_(statue)' },
  'lm-brazil-2': { wikiTitle: 'Iguazu_Falls' },
  'lm-brazil-3': { wikiTitle: 'Cathedral_of_Brasília' },
  // Argentina
  'lm-argentina-1': { wikiTitle: 'Perito_Moreno_Glacier' },
  'lm-argentina-2': { wikiTitle: 'Caminito' },
  'lm-argentina-3': { wikiTitle: 'Aconcagua' },
  // Peru
  'lm-peru-1': { wikiTitle: 'Machu_Picchu' },
  'lm-peru-2': { wikiTitle: 'Nazca_Lines' },
  'lm-peru-3': { wikiTitle: 'Vinicunca' },
  // Chile
  'lm-chile-1': { wikiTitle: 'Moai' },
  'lm-chile-2': { wikiTitle: 'Torres_del_Paine_National_Park' },
  'lm-chile-3': { wikiTitle: 'Atacama_Large_Millimeter_Array' },
  // Colombia
  'lm-colombia-1': { wikiTitle: 'Cocora_Valley' },
  'lm-colombia-2': { wikiTitle: 'Cartagena,_Colombia' },
  'lm-colombia-3': { wikiTitle: 'Gold_Museum,_Bogotá' },
  // Australia
  'lm-australia-1': { wikiTitle: 'Sydney_Opera_House' },
  'lm-australia-2': { wikiTitle: 'Uluru' },
  'lm-australia-3': { wikiTitle: 'Great_Barrier_Reef' },
  // New Zealand
  'lm-new_zealand-1': { wikiTitle: 'Milford_Sound' },
  'lm-new_zealand-2': { wikiTitle: 'Lake_Tekapo' },
  'lm-new_zealand-3': { wikiTitle: 'Sky_Tower_(Auckland)' },
  // Fiji
  'lm-fiji-1': { wikiTitle: 'Taveuni', searchQuery: 'Tavoro Waterfalls Fiji' },
  'lm-fiji-2': { wikiTitle: 'Navala', searchQuery: 'Navala village Fiji bure' },
  'lm-fiji-3': { wikiTitle: 'Fiji_Museum' },
  // Marshall Islands
  'lm-marshall_islands-1': { wikiTitle: 'Majuro', searchQuery: 'Majuro lagoon' },
  'lm-marshall_islands-2': { wikiTitle: 'Alele_Museum_&_Public_Library', searchQuery: 'Alele Museum Majuro' },
  'lm-marshall_islands-3': { wikiTitle: 'Arno_Atoll' },
  // Nauru
  'lm-nauru-1': { wikiTitle: 'Anibare_Bay' },
  'lm-nauru-2': { wikiTitle: 'Buada_Lagoon' },
  'lm-nauru-3': { wikiTitle: 'Command_Ridge' },
  // Palau
  'lm-palau-1': { wikiTitle: 'Rock_Islands_(Palau)' },
  'lm-palau-2': { wikiTitle: 'Jellyfish_Lake' },
  'lm-palau-3': { wikiTitle: 'Badrulchau' },
  // Tuvalu
  'lm-tuvalu-1': { wikiTitle: 'Funafuti_Conservation_Area', searchQuery: 'Funafuti atoll' },
  'lm-tuvalu-2': { wikiTitle: 'Nanumea' },
  'lm-tuvalu-3': { wikiTitle: 'Funafuti', searchQuery: 'Funafuti Tuvalu' },
  // Kiribati
  'lm-kiribati-1': { wikiTitle: 'Tarawa', searchQuery: 'Tarawa lagoon Kiribati' },
  'lm-kiribati-2': { wikiTitle: 'Phoenix_Islands_Protected_Area' },
  'lm-kiribati-3': { wikiTitle: 'Kiritimati' },
  // Vanuatu
  'lm-vanuatu-1': { wikiTitle: 'Mount_Yasur' },
  'lm-vanuatu-2': { wikiTitle: 'Espiritu_Santo', searchQuery: 'Nanda Blue Hole Espiritu Santo' },
  'lm-vanuatu-3': { wikiTitle: 'Chief_Roi_Mata\'s_Domain' },
  // Maldives
  'lm-maldives-1': { wikiTitle: 'Malé_Friday_Mosque', searchQuery: 'Hukuru Miskiy Male' },
  'lm-maldives-2': { wikiTitle: 'Baa_Atoll' },
  'lm-maldives-3': { wikiTitle: 'Malé' },
  // Bhutan
  'lm-bhutan-1': { wikiTitle: 'Paro_Taktsang' },
  'lm-bhutan-2': { wikiTitle: 'Punakha_Dzong' },
  'lm-bhutan-3': { wikiTitle: 'Buddha_Dordenma_statue' },
  // Seychelles
  'lm-seychelles-1': { wikiTitle: 'La_Digue', searchQuery: 'Anse Source d Argent' },
  'lm-seychelles-2': { wikiTitle: 'Vallée_de_Mai' },
  'lm-seychelles-3': { wikiTitle: 'Aldabra' },
  // Madagascar
  'lm-madagascar-1': { wikiTitle: 'Avenue_of_the_Baobabs' },
  'lm-madagascar-2': { wikiTitle: 'Tsingy_de_Bemaraha_National_Park' },
  'lm-madagascar-3': { wikiTitle: 'Rova_of_Antananarivo' },
  // Iceland
  'lm-iceland-1': { wikiTitle: 'Gullfoss' },
  'lm-iceland-2': { wikiTitle: 'Geysir' },
  'lm-iceland-3': { wikiTitle: 'Þingvellir' },
  // Bahamas
  'lm-bahamas-1': { wikiTitle: 'Dean\'s_Blue_Hole' },
  'lm-bahamas-2': { wikiTitle: 'Exuma' },
  'lm-bahamas-3': { wikiTitle: 'Fort_Fincastle,_Nassau' },
};

/**
 * Pemetaan artikel Wikipedia untuk 62 artefak kuno & budaya.
 */
export const ARTIFACT_PHOTO_MAP: Record<string, PhotoSpec> = {
  'art-batik': { wikiTitle: 'Batik' },
  'art-origami-crane': { wikiTitle: 'Orizuru', searchQuery: 'Origami paper crane' },
  'art-rosetta': { wikiTitle: 'Rosetta_Stone' },
  'art-compass': { wikiTitle: 'History_of_the_compass', searchQuery: 'Si Nan Han Dynasty compass' },
  'art-chaturanga': { wikiTitle: 'Chaturanga' },
  'art-pocketwatch': { wikiTitle: 'Marine_chronometer', searchQuery: 'John Harrison marine chronometer' },
  'art-camera': { wikiTitle: 'Cinematograph' },
  'art-telescope': { wikiTitle: 'Galileo_Galilei', searchQuery: 'Galileo telescope museum' },
  'art-amphora': { wikiTitle: 'Amphora' },
  'art-apollo': { wikiTitle: 'Apollo/Skylab_spacesuit', searchQuery: 'Apollo space helmet' },
  'art-south_korea': { wikiTitle: 'Cheugugi' },
  'art-thailand': { wikiTitle: 'Nang_talung', searchQuery: 'Thai shadow puppet Nang Yai' },
  'art-vietnam': { wikiTitle: 'Water_puppetry' },
  'art-malaysia': { wikiTitle: 'Songket' },
  'art-singapore': { wikiTitle: 'Bumboat', searchQuery: 'Singapore River bumboat' },
  'art-philippines': { wikiTitle: 'Balangay' },
  'art-saudi_arabia': { wikiTitle: 'Dallah_(coffee_pot)' },
  'art-turkey': { wikiTitle: 'Turkish_lamp', searchQuery: 'Turkish mosaic lantern' },
  'art-uae': { wikiTitle: 'Windcatcher', searchQuery: 'Barjeel Dubai wind tower' },
  'art-pakistan': { wikiTitle: 'Football_(ball)', searchQuery: 'Sialkot soccer ball' },
  'art-nepal': { wikiTitle: 'Standing_bell', searchQuery: 'Himalayan singing bowl' },
  'art-spain': { wikiTitle: 'Classical_guitar' },
  'art-russia': { wikiTitle: 'Matryoshka_doll' },
  'art-germany': { wikiTitle: 'Movable_type', searchQuery: 'Gutenberg printing press' },
  'art-netherlands': { wikiTitle: 'Klomp' },
  'art-portugal': { wikiTitle: 'Azulejo' },
  'art-switzerland': { wikiTitle: 'Swiss_watch', searchQuery: 'Pocket watch Swiss' },
  'art-sweden': { wikiTitle: 'Dalecarlian_horse' },
  'art-norway': { wikiTitle: 'Viking_shield', searchQuery: 'Viking ship shield Oseberg' },
  'art-poland': { wikiTitle: 'Wycinanki' },
  'art-ireland': { wikiTitle: 'Trinity_College_harp' },
  'art-morocco': { wikiTitle: 'Zellij' },
  'art-kenya': { wikiTitle: 'Maasai_people', searchQuery: 'Maasai shield beadwork' },
  'art-south_africa': { wikiTitle: 'Mapungubwe_Collection', searchQuery: 'Golden rhinoceros Mapungubwe' },
  'art-nigeria': { wikiTitle: 'Bronze_Head_from_Ife' },
  'art-ethiopia': { wikiTitle: 'Jebena' },
  'art-tanzania': { wikiTitle: 'Tingatinga_(painting)' },
  'art-ghana': { wikiTitle: 'Kente_cloth' },
  'art-canada': { wikiTitle: 'Inuksuk' },
  'art-mexico': { wikiTitle: 'Maya_mask', searchQuery: 'Pakal jade mask Palenque' },
  'art-cuba': { wikiTitle: 'Tres_(instrument)' },
  'art-costa_rica': { wikiTitle: 'Stone_spheres_of_Costa_Rica' },
  'art-brazil': { wikiTitle: 'Berimbau' },
  'art-argentina': { wikiTitle: 'Mate_(drink)', searchQuery: 'Calabash mate bombilla' },
  'art-peru': { wikiTitle: 'Quipu' },
  'art-chile': { wikiTitle: 'Moai_kavakava' },
  'art-colombia': { wikiTitle: 'Muisca_raft' },
  'art-australia': { wikiTitle: 'Boomerang' },
  'art-new_zealand': { wikiTitle: 'Koru' },
  'art-fiji': { wikiTitle: 'Tapa_cloth', searchQuery: 'Fiji masi tapa cloth' },
  'art-marshall_islands': { wikiTitle: 'Marshall_Islands_stick_chart' },
  'art-nauru': { wikiTitle: 'Nauru', searchQuery: 'Nauru traditional craft pandanus' },
  'art-palau': { wikiTitle: 'Belauan_storyboards', searchQuery: 'Palau Bai storyboard' },
  'art-tuvalu': { wikiTitle: 'Tuvalu', searchQuery: 'Tuvalu pandanus mat weaving' },
  'art-kiribati': { wikiTitle: 'Kiribati', searchQuery: 'Kiribati coconut fiber armor' },
  'art-vanuatu': { wikiTitle: 'Slit_drum', searchQuery: 'Vanuatu tamtam slit drum' },
  'art-maldives': { wikiTitle: 'Thulhaadhoo', searchQuery: 'Maldives lacquerware' },
  'art-bhutan': { wikiTitle: 'Cham_dance', searchQuery: 'Bhutan Cham mask' },
  'art-seychelles': { wikiTitle: 'Lodoicea', searchQuery: 'Coco de Mer Seychelles' },
  'art-madagascar': { wikiTitle: 'Valiha' },
  'art-iceland': { wikiTitle: 'Icelandic_sagas', searchQuery: 'Icelandic saga manuscript' },
  'art-bahamas': { wikiTitle: 'Junkanoo' },
};

const FIGURE_TITLE_OVERRIDES: Record<string, string> = {
  'Ir. Soekarno': 'Sukarno',
  'R.A. Kartini': 'Kartini',
  'Mahapatih Gajah Mada': 'Gajah_Mada',
  'Laksamana Cheng Ho': 'Zheng_He',
  'Kaisar Asoka': 'Ashoka',
  'Ratu Hatshepsut': 'Hatshepsut',
  'Firaun Tutankhamun': 'Tutankhamun',
  'Sir Isaac Newton': 'Isaac_Newton',
  'Orville & Wilbur Wright': 'Wright_brothers',
  'Raja Sejong Agung': 'Sejong_the_Great',
  'Raja Ramkhamhaeng': 'Ram_Khamhaeng',
  'Raja Chulalongkorn': 'Chulalongkorn',
  'Konfusius': 'Confucius',
  'Pangeran Diponegoro': 'Diponegoro',
  'Ibn Battuta': 'Ibn_Battuta',
  'Ibn Khaldun': 'Ibn_Khaldun',
  'Mansa Musa': 'Mansa_Musa',
  'Nelson Mandela': 'Nelson_Mandela',
  'Frida Kahlo': 'Frida_Kahlo',
  'Pelé (Edson Arantes)': 'Pelé',
  'Simón Bolívar': 'Simón_Bolívar',
  'Gabriel García Márquez': 'Gabriel_García_Márquez',
  'Tenzing Norgay': 'Tenzing_Norgay',
  'Ratu Elizabeth I': 'Elizabeth_I',
  'Yuri Gagarin': 'Yuri_Gagarin',
  'Antoni Gaudí': 'Antoni_Gaudí',
  'Pablo Picasso': 'Pablo_Picasso',
  'Wolfgang Amadeus Mozart': 'Wolfgang_Amadeus_Mozart',
  'Ludwig van Beethoven': 'Ludwig_van_Beethoven',
  'Albert Einstein': 'Albert_Einstein',
  'Johannes Gutenberg': 'Johannes_Gutenberg',
  'Vincent van Gogh': 'Vincent_van_Gogh',
  'Vasco da Gama': 'Vasco_da_Gama',
  'Roald Amundsen': 'Roald_Amundsen',
  'Marie Curie': 'Marie_Curie',
  'Nicolaus Copernicus': 'Nicolaus_Copernicus',
  'Frédéric Chopin': 'Frédéric_Chopin',
  'Kwame Nkrumah': 'Kwame_Nkrumah',
  'Wangari Maathai': 'Wangari_Maathai',
  'Haile Selassie': 'Haile_Selassie',
  'Julius Nyerere': 'Julius_Nyerere',
  'Terry Fox': 'Terry_Fox',
  'José Martí': 'José_Martí',
  'José de San Martín': 'José_de_San_Martín',
  'Pachacuti': 'Pachacuti',
  'Pablo Neruda': 'Pablo_Neruda',
  'Edmund Hillary': 'Edmund_Hillary',
  'Mustafa Kemal Atatürk': 'Mustafa_Kemal_Atatürk',
  'Muhammad Ali Jinnah': 'Muhammad_Ali_Jinnah',
  'Malala Yousafzai': 'Malala_Yousafzai',
  'Tunku Abdul Rahman': 'Tunku_Abdul_Rahman',
  'José Rizal': 'José_Rizal',
  'Ho Chi Minh': 'Ho_Chi_Minh',
  'Lee Kuan Yew': 'Lee_Kuan_Yew',
  'Amata Kabua': 'Amata_Kabua',
  'Kathy Jetn̄il-Kijiner': 'Kathy_Jetn̄il-Kijiner',
  'Hammer DeRoburt': 'Hammer_DeRoburt',
  'Marcus Stephen': 'Marcus_Stephen',
  'Haruo Remeliik': 'Haruo_Remeliik',
  'Kuniwo Nakamura': 'Kuniwo_Nakamura',
  'Toaripi Lauti': 'Toaripi_Lauti',
  'Simon Kofe': 'Simon_Kofe',
  'Ieremia Tabai': 'Ieremia_Tabai',
  'Anote Tong': 'Anote_Tong',
  'Kepala Adat Roi Mata': 'Roi_Mata',
  'Walter Lini': 'Walter_Lini',
  'Grace Mera Molisa': 'Grace_Mera_Molisa',
  'Muhammad Thakurufaanu': 'Muhammad_Thakurufaanu_Al_Auzam',
  'Ibrahim Nasir': 'Ibrahim_Nasir',
  'Zhabdrung Ngawang Namgyal': 'Ngawang_Namgyal',
  'Jigme Singye Wangchuck': 'Jigme_Singye_Wangchuck',
  'James Mancham': 'James_Mancham',
  'Andrianampoinimerina': 'Andrianampoinimerina',
  'Ratu Ranavalona I': 'Ranavalona_I',
  'Philibert Tsiranana': 'Philibert_Tsiranana',
  'Leif Erikson': 'Leif_Erikson',
  'Snorri Sturluson': 'Snorri_Sturluson',
  'Vigdís Finnbogadóttir': 'Vigdís_Finnbogadóttir',
  'Lynden Pindling': 'Lynden_Pindling',
  'Dame Doris Johnson': 'Doris_Sands_Johnson',
  'Shaunae Miller-Uibo': 'Shaunae_Miller-Uibo',
  'Winston Churchill': 'Winston_Churchill',
  'Alan Turing': 'Alan_Turing',
  'Franklin D. Roosevelt': 'Franklin_D._Roosevelt',
  'Anne Frank': 'Anne_Frank',
  'Soekarno & Mohammad Hatta': 'Proclamation_of_Indonesian_Independence',
  'Eleanor Roosevelt': 'Eleanor_Roosevelt',
  'Woodrow Wilson': 'Woodrow_Wilson',
  'David Lloyd George': 'David_Lloyd_George',
  'Georges Clemenceau': 'Georges_Clemenceau',
  'Wilfred Owen': 'Wilfred_Owen',
  'Cher Ami': 'Cher_Ami',
  'Ada Lovelace': 'Ada_Lovelace',
  'Nikola Tesla': 'Nikola_Tesla',
  'Thomas Edison': 'Thomas_Edison',
};

export function getLandmarkPhotoSpec(landmark: LandmarkItem, countryName?: string): PhotoSpec {
  if (LANDMARK_PHOTO_MAP[landmark.id]) {
    return LANDMARK_PHOTO_MAP[landmark.id];
  }
  const cleanName = landmark.name.replace(/\([^)]*\)/g, '').trim();
  return {
    wikiTitle: cleanName,
    searchQuery: countryName ? `${cleanName} ${countryName}` : cleanName,
  };
}

export function getArtifactPhotoSpec(artifact: ArtifactItem, countryName?: string): PhotoSpec {
  if (ARTIFACT_PHOTO_MAP[artifact.id]) {
    return ARTIFACT_PHOTO_MAP[artifact.id];
  }
  const cleanName = artifact.name.replace(/\([^)]*\)/g, '').trim();
  return {
    wikiTitle: cleanName,
    searchQuery: countryName ? `${cleanName} ${countryName}` : cleanName,
  };
}

export function getFigurePhotoSpec(figure: HistoricalFigure, countryName?: string): PhotoSpec {
  const override = FIGURE_TITLE_OVERRIDES[figure.name];
  if (override) {
    return { wikiTitle: override, searchQuery: override.replace(/_/g, ' ') };
  }
  const clean = figure.name
    .replace(/^(Raja|Ratu|Kaisar|Sultan|Pangeran|Sir|Dr\.|Prof\.|Ir\.|St\.)\s+/i, '')
    .replace(/\([^)]*\)/g, '')
    .trim();
  return {
    wikiTitle: clean,
    searchQuery: countryName ? `${clean} ${countryName}` : clean,
  };
}

const KEYWORD_PHOTO_RULES: Array<{ pattern: RegExp; spec: PhotoSpec }> = [
  { pattern: /rosetta/i, spec: { wikiTitle: 'Rosetta_Stone' } },
  { pattern: /tutankhamun|topeng emas/i, spec: { wikiTitle: 'Tutankhamun', searchQuery: 'Tutankhamun mask' } },
  { pattern: /piramida|giza/i, spec: { wikiTitle: 'Great_Pyramid_of_Giza' } },
  { pattern: /sphinx/i, spec: { wikiTitle: 'Great_Sphinx_of_Giza' } },
  { pattern: /papirus/i, spec: { wikiTitle: 'Papyrus' } },
  { pattern: /borobudur/i, spec: { wikiTitle: 'Borobudur' } },
  { pattern: /prambanan/i, spec: { wikiTitle: 'Prambanan' } },
  { pattern: /monas/i, spec: { wikiTitle: 'National_Monument_(Indonesia)' } },
  { pattern: /batik/i, spec: { wikiTitle: 'Batik' } },
  { pattern: /proklamasi|soekarno/i, spec: { wikiTitle: 'Proclamation_of_Indonesian_Independence' } },
  { pattern: /sumpah pemuda|supratman/i, spec: { wikiTitle: 'Wage_Rudolf_Supratman' } },
  { pattern: /rempah|cengkih|pala/i, spec: { wikiTitle: 'Clove' } },
  { pattern: /gunung fuji|fuji/i, spec: { wikiTitle: 'Mount_Fuji' } },
  { pattern: /shinkansen/i, spec: { wikiTitle: 'Shinkansen' } },
  { pattern: /ombak besar|hokusai/i, spec: { wikiTitle: 'The_Great_Wave_off_Kanagawa' } },
  { pattern: /origami/i, spec: { wikiTitle: 'Orizuru' } },
  { pattern: /tembok besar/i, spec: { wikiTitle: 'Great_Wall_of_China' } },
  { pattern: /terakota|terracotta/i, spec: { wikiTitle: 'Terracotta_Army' } },
  { pattern: /kompas/i, spec: { wikiTitle: 'History_of_the_compass' } },
  { pattern: /sutra/i, spec: { wikiTitle: 'Silk_Road' } },
  { pattern: /kertas|cai lun/i, spec: { wikiTitle: 'Cai_Lun' } },
  { pattern: /taj mahal/i, spec: { wikiTitle: 'Taj_Mahal' } },
  { pattern: /asoka/i, spec: { wikiTitle: 'Pillars_of_Ashoka' } },
  { pattern: /catur|chaturanga/i, spec: { wikiTitle: 'Chaturanga' } },
  { pattern: /big ben/i, spec: { wikiTitle: 'Big_Ben' } },
  { pattern: /stonehenge/i, spec: { wikiTitle: 'Stonehenge' } },
  { pattern: /magna carta/i, spec: { wikiTitle: 'Magna_Carta' } },
  { pattern: /lokomotif|uap/i, spec: { wikiTitle: 'Steam_locomotive' } },
  { pattern: /eiffel/i, spec: { wikiTitle: 'Eiffel_Tower' } },
  { pattern: /louvre/i, spec: { wikiTitle: 'Louvre' } },
  { pattern: /colosseum/i, spec: { wikiTitle: 'Colosseum' } },
  { pattern: /pisa/i, spec: { wikiTitle: 'Leaning_Tower_of_Pisa' } },
  { pattern: /teleskop|galileo/i, spec: { wikiTitle: 'Galileo_Galilei' } },
  { pattern: /akuaduk/i, spec: { wikiTitle: 'Roman_aqueduct' } },
  { pattern: /parthenon/i, spec: { wikiTitle: 'Parthenon' } },
  { pattern: /olimpiade|olympia/i, spec: { wikiTitle: 'Olympia,_Greece' } },
  { pattern: /liberty/i, spec: { wikiTitle: 'Statue_of_Liberty' } },
  { pattern: /apollo|bulan|astronaut/i, spec: { wikiTitle: 'Apollo_11' } },
  { pattern: /wright|pesawat/i, spec: { wikiTitle: 'Wright_Flyer' } },
  { pattern: /sagrada/i, spec: { wikiTitle: 'Sagrada_Família' } },
  { pattern: /alhambra/i, spec: { wikiTitle: 'Alhambra' } },
  { pattern: /kremlin|santo basil/i, spec: { wikiTitle: 'Saint_Basil\'s_Cathedral' } },
  { pattern: /matryoshka/i, spec: { wikiTitle: 'Matryoshka_doll' } },
  { pattern: /machu picchu|inca/i, spec: { wikiTitle: 'Machu_Picchu' } },
  { pattern: /quipu/i, spec: { wikiTitle: 'Quipu' } },
  { pattern: /moai|rapa nui/i, spec: { wikiTitle: 'Moai' } },
  { pattern: /chich[eé]n itz[aá]|maya/i, spec: { wikiTitle: 'Chichen_Itza' } },
  { pattern: /kristus penebus|corcovado/i, spec: { wikiTitle: 'Christ_the_Redeemer_(statue)' } },
  { pattern: /kincir angin|kinderdijk/i, spec: { wikiTitle: 'Kinderdijk' } },
  { pattern: /gutenberg|mesin cetak/i, spec: { wikiTitle: 'Printing_press' } },
  { pattern: /brandenburg/i, spec: { wikiTitle: 'Brandenburg_Gate' } },
  { pattern: /angkor/i, spec: { wikiTitle: 'Angkor_Wat' } },
  { pattern: /petronas/i, spec: { wikiTitle: 'Petronas_Towers' } },
  { pattern: /merlion/i, spec: { wikiTitle: 'Merlion' } },
  { pattern: /hagia sophia/i, spec: { wikiTitle: 'Hagia_Sophia' } },
  { pattern: /burj khalifa/i, spec: { wikiTitle: 'Burj_Khalifa' } },
  { pattern: /everest/i, spec: { wikiTitle: 'Mount_Everest' } },
  { pattern: /kilimanjaro/i, spec: { wikiTitle: 'Mount_Kilimanjaro' } },
  { pattern: /sydney opera/i, spec: { wikiTitle: 'Sydney_Opera_House' } },
  { pattern: /uluru/i, spec: { wikiTitle: 'Uluru' } },
  { pattern: /hangul|sejong/i, spec: { wikiTitle: 'Sejong_the_Great' } },
  { pattern: /gyeongbokgung/i, spec: { wikiTitle: 'Gyeongbokgung' } },
  { pattern: /kopi|jebena|dallah/i, spec: { wikiTitle: 'Coffee_ceremony_of_Ethiopia_and_Eritrea' } },
  { pattern: /kente/i, spec: { wikiTitle: 'Kente_cloth' } },
  { pattern: /lalibela/i, spec: { wikiTitle: 'Rock-Hewn_Churches,_Lalibela' } },
  { pattern: /aurora/i, spec: { wikiTitle: 'Aurora' } },
  { pattern: /fjord|geiranger/i, spec: { wikiTitle: 'Geirangerfjord' } },
  { pattern: /niagara/i, spec: { wikiTitle: 'Niagara_Falls' } },
  { pattern: /stick chart|peta tongkat|rebbelib|mattang/i, spec: { wikiTitle: 'Marshall_Islands_stick_chart' } },
  { pattern: /anibare/i, spec: { wikiTitle: 'Anibare_Bay' } },
  { pattern: /buada/i, spec: { wikiTitle: 'Buada_Lagoon' } },
  { pattern: /ubur-ubur|jellyfish/i, spec: { wikiTitle: 'Jellyfish_Lake' } },
  { pattern: /rock islands/i, spec: { wikiTitle: 'Rock_Islands_(Palau)' } },
  { pattern: /badrulchau/i, spec: { wikiTitle: 'Badrulchau' } },
  { pattern: /yasur/i, spec: { wikiTitle: 'Mount_Yasur' } },
  { pattern: /sand drawing|lukis pasir/i, spec: { wikiTitle: 'Vanuatu_sand_drawing' } },
  { pattern: /tam-tam|gendang kayu/i, spec: { wikiTitle: 'Slit_drum' } },
  { pattern: /dhoni/i, spec: { wikiTitle: 'Dhoni_(boat)' } },
  { pattern: /hukuru miskiy/i, spec: { wikiTitle: 'Malé_Friday_Mosque' } },
  { pattern: /taktsang/i, spec: { wikiTitle: 'Paro_Taktsang' } },
  { pattern: /punakha|dzong/i, spec: { wikiTitle: 'Punakha_Dzong' } },
  { pattern: /coco de mer/i, spec: { wikiTitle: 'Lodoicea' } },
  { pattern: /aldabra|kura-kura raksasa/i, spec: { wikiTitle: 'Aldabra_giant_tortoise' } },
  { pattern: /baobab/i, spec: { wikiTitle: 'Avenue_of_the_Baobabs' } },
  { pattern: /lemur/i, spec: { wikiTitle: 'Ring-tailed_lemur' } },
  { pattern: /valiha/i, spec: { wikiTitle: 'Valiha' } },
  { pattern: /tsingy/i, spec: { wikiTitle: 'Tsingy_de_Bemaraha_National_Park' } },
  { pattern: /geysir|strokkur/i, spec: { wikiTitle: 'Geysir' } },
  { pattern: /þingvellir|thingvellir|alþingi/i, spec: { wikiTitle: 'Þingvellir' } },
  { pattern: /gullfoss/i, spec: { wikiTitle: 'Gullfoss' } },
  { pattern: /blue hole/i, spec: { wikiTitle: 'Dean\'s_Blue_Hole' } },
  { pattern: /junkanoo/i, spec: { wikiTitle: 'Junkanoo' } },
  { pattern: /dunkirk|perahu kecil/i, spec: { wikiTitle: 'Dunkirk_evacuation' } },
  { pattern: /enigma|bletchley/i, spec: { wikiTitle: 'Enigma_machine' } },
  { pattern: /radar|chain home/i, spec: { wikiTitle: 'Chain_Home' } },
  { pattern: /spitfire/i, spec: { wikiTitle: 'Supermarine_Spitfire' } },
  { pattern: /pearl harbor|uss arizona/i, spec: { wikiTitle: 'USS_Arizona_Memorial' } },
  { pattern: /anne frank|buku harian/i, spec: { wikiTitle: 'Anne_Frank_House' } },
  { pattern: /normandia|d-day/i, spec: { wikiTitle: 'Normandy_landings' } },
  { pattern: /maeda|perumusan naskah/i, spec: { wikiTitle: 'Formulation_of_Proclamation_Text_Museum' } },
  { pattern: /perserikatan bangsa|markas besar pbb|deklarasi ham/i, spec: { wikiTitle: 'United_Nations_headquarters' } },
  { pattern: /sarajevo|jembatan latin/i, spec: { wikiTitle: 'Latin_Bridge' } },
  { pattern: /gencatan senjata natal|christmas truce|sepak bola persahabatan/i, spec: { wikiTitle: 'Christmas_truce' } },
  { pattern: /petites curies|sinar-x|rontgen/i, spec: { wikiTitle: 'Marie_Curie' } },
  { pattern: /cher ami|merpati pos/i, spec: { wikiTitle: 'Cher_Ami' } },
  { pattern: /biplane|bersayap ganda/i, spec: { wikiTitle: 'Sopwith_Camel' } },
  { pattern: /bunga poppy|remembrance poppy/i, spec: { wikiTitle: 'Remembrance_poppy' } },
  { pattern: /istana perdamaian|peace palace/i, spec: { wikiTitle: 'Peace_Palace' } },
  { pattern: /liga bangsa-bangsa|palais des nations/i, spec: { wikiTitle: 'Palace_of_Nations' } },
  { pattern: /11 november 1918|armistice/i, spec: { wikiTitle: 'Armistice_of_11_November_1918' } },
];

export const WW2_CHAPTER_PHOTO_MAP: Record<string, PhotoSpec> = {
  'ww1-ch-1': { wikiTitle: 'Latin_Bridge', searchQuery: 'Latin Bridge Sarajevo 1914' },
  'ww1-ch-2': { wikiTitle: 'Christmas_truce', searchQuery: 'Christmas truce 1914' },
  'ww1-ch-3': { wikiTitle: 'Marie_Curie', searchQuery: 'Marie Curie Petite Curie X-ray' },
  'ww1-ch-4': { wikiTitle: 'Cher_Ami', searchQuery: 'Cher Ami homing pigeon WWI' },
  'ww1-ch-5': { wikiTitle: 'Armistice_of_11_November_1918', searchQuery: 'Armistice 11 November 1918' },
  'ww1-obj-sarajevo': { wikiTitle: 'Latin_Bridge' },
  'ww1-obj-alliance': { wikiTitle: 'Peace_Palace' },
  'ww1-obj-christmas': { wikiTitle: 'Christmas_truce' },
  'ww1-obj-football': { wikiTitle: 'Christmas_truce' },
  'ww1-obj-curie': { wikiTitle: 'Marie_Curie' },
  'ww1-obj-xray': { wikiTitle: 'Marie_Curie', searchQuery: 'Petites Curies X-ray mobile' },
  'ww1-obj-cherami': { wikiTitle: 'Cher_Ami' },
  'ww1-obj-biplane': { wikiTitle: 'Sopwith_Camel' },
  'ww1-obj-armistice': { wikiTitle: 'Armistice_of_11_November_1918' },
  'ww1-obj-poppy': { wikiTitle: 'Remembrance_poppy' },
  'ww2-ch-1': { wikiTitle: 'Dunkirk_evacuation', searchQuery: 'Dunkirk evacuation 1940' },
  'ww2-ch-2': { wikiTitle: 'Bletchley_Park', searchQuery: 'Bletchley Park Enigma' },
  'ww2-ch-3': { wikiTitle: 'USS_Arizona_Memorial', searchQuery: 'Pearl Harbor USS Arizona Memorial' },
  'ww2-ch-4': { wikiTitle: 'Normandy_landings', searchQuery: 'Normandy landings D-Day 1944' },
  'ww2-ch-5': { wikiTitle: 'Proclamation_of_Indonesian_Independence', searchQuery: 'Indonesian proclamation 1945' },
  'ww2-ch-6': { wikiTitle: 'United_Nations_headquarters', searchQuery: 'United Nations headquarters New York' },
  'ww2-obj-dunkirk': { wikiTitle: 'Dunkirk_evacuation' },
  'ww2-obj-warsaw': { wikiTitle: 'Warsaw_Old_Town' },
  'ww2-obj-enigma': { wikiTitle: 'Enigma_machine' },
  'ww2-obj-radar': { wikiTitle: 'Chain_Home' },
  'ww2-obj-pearl': { wikiTitle: 'USS_Arizona_Memorial' },
  'ww2-obj-pacific': { wikiTitle: 'Pacific_Ocean', searchQuery: 'Pacific War map WWII' },
  'ww2-obj-anne': { wikiTitle: 'Anne_Frank_House' },
  'ww2-obj-dday': { wikiTitle: 'Normandy_landings' },
  'ww2-obj-proklamasi': { wikiTitle: 'Proclamation_of_Indonesian_Independence' },
  'ww2-obj-maeda': { wikiTitle: 'Formulation_of_Proclamation_Text_Museum' },
  'ww2-obj-un-hq': { wikiTitle: 'United_Nations_headquarters' },
  'ww2-obj-un-charter': { wikiTitle: 'Universal_Declaration_of_Human_Rights', searchQuery: 'Eleanor Roosevelt Universal Declaration of Human Rights' },
};

export function getWW2ChapterPhotoSpec(chapterId: string): PhotoSpec {
  return (
    WW2_CHAPTER_PHOTO_MAP[chapterId] || {
      wikiTitle: chapterId.startsWith('ww1') ? 'World_War_I' : 'World_War_II',
    }
  );
}

export const SCIENCE_CHAPTER_PHOTO_MAP: Record<string, PhotoSpec> = {
  'sci-ch-1': { wikiTitle: 'Solar_System', searchQuery: 'Solar System planets NASA' },
  'sci-ch-2': { wikiTitle: 'Electromagnetic_spectrum', searchQuery: 'Nikola Tesla electricity' },
  'sci-ch-3': { wikiTitle: 'Computer', searchQuery: 'Modern computer technology' },
  'sci-ch-4': { wikiTitle: 'Great_Barrier_Reef', searchQuery: 'Coral reef ecosystem' },
  'sci-ch-5': { wikiTitle: 'Solar_panel', searchQuery: 'Solar panel renewable energy' },
  'sci-obj-galileo': { wikiTitle: 'Galileo_Galilei' },
  'sci-obj-webb': { wikiTitle: 'James_Webb_Space_Telescope' },
  'sci-obj-tesla': { wikiTitle: 'Nikola_Tesla' },
  'sci-obj-spectrum': { wikiTitle: 'Electromagnetic_spectrum' },
  'sci-obj-lovelace': { wikiTitle: 'Ada_Lovelace' },
  'sci-obj-computer': { wikiTitle: 'Computer' },
  'sci-obj-coral': { wikiTitle: 'Coral_reef' },
  'sci-obj-geysir': { wikiTitle: 'Geysir' },
  'sci-obj-solar': { wikiTitle: 'Solar_panel' },
  'sci-obj-wind': { wikiTitle: 'Wind_turbine' },
};

export function getScienceChapterPhotoSpec(chapterId: string): PhotoSpec {
  return SCIENCE_CHAPTER_PHOTO_MAP[chapterId] || { wikiTitle: 'Solar_System' };
}

/**
 * Menentukan foto asli paling relevan untuk setiap pertanyaan kuis, tantangan bab,
 * atau benda interaktif sejarah berdasarkan teks soal/penjelasan & negara terkait.
 */
export function getQuestionPhotoSpec(
  questionText: string,
  explanationText: string,
  country?: CountryData,
  preferredChapterIdx = 0
): PhotoSpec {
  const combined = `${questionText} ${explanationText}`.toLowerCase();

  if (country) {
    // 1. Cek kecocokan langsung terhadap nama landmark negara tersebut
    for (const lm of country.landmarks) {
      const base = lm.name.replace(/\([^)]*\)/g, '').trim().toLowerCase();
      const firstWord = base.split(' ').slice(-1)[0];
      if (
        combined.includes(base) ||
        (firstWord.length >= 5 && combined.includes(firstWord))
      ) {
        return getLandmarkPhotoSpec(lm, country.name);
      }
    }

    // 2. Cek kecocokan terhadap artefak negara tersebut
    const artBase = country.artifact.name.replace(/\([^)]*\)/g, '').trim().toLowerCase();
    const artTokens = artBase.split(/\s+/).filter((w) => w.length >= 5);
    if (
      combined.includes(artBase) ||
      artTokens.some((tok) => combined.includes(tok))
    ) {
      return getArtifactPhotoSpec(country.artifact, country.name);
    }

    // 3. Cek kecocokan terhadap tokoh bersejarah negara tersebut
    for (const fig of country.figures) {
      const figTokens = fig.name
        .toLowerCase()
        .replace(/[^a-z\s]/g, '')
        .split(/\s+/)
        .filter((w) => w.length >= 5);
      if (figTokens.some((tok) => combined.includes(tok))) {
        return getFigurePhotoSpec(fig, country.name);
      }
    }
  }

  // 4. Cocokkan kata kunci artefak / landmark dunia umum
  for (const rule of KEYWORD_PHOTO_RULES) {
    if (rule.pattern.test(combined)) {
      return rule.spec;
    }
  }

  // 5. Fallback ke landmark negara yang paling sesuai dengan bab / negara soal
  if (country && country.landmarks.length > 0) {
    const lm = country.landmarks[preferredChapterIdx % country.landmarks.length];
    return getLandmarkPhotoSpec(lm, country.name);
  }

  return { wikiTitle: 'Earth', searchQuery: 'World landmarks' };
}

export function getInteractiveObjectPhotoSpec(
  obj: InteractiveObject,
  country: CountryData,
  chapterIdx: number
): PhotoSpec {
  return getQuestionPhotoSpec(obj.label, obj.fact, country, chapterIdx);
}

const FOOD_TITLE_OVERRIDES: Record<string, string> = {
  indonesia: 'Rendang',
  japan: 'Sushi',
  egypt: 'Koshary',
  china: 'Dim_sum',
  india: 'Biryani',
  uk: 'Fish_and_chips',
  france: 'Croissant',
  italy: 'Neapolitan_pizza',
  greece: 'Moussaka',
  usa: 'Apple_pie',
  south_korea: 'Bibimbap',
  thailand: 'Pad_thai',
  vietnam: 'Pho',
  malaysia: 'Nasi_lemak',
  singapore: 'Hainanese_chicken_rice',
  philippines: 'Philippine_adobo',
  saudi_arabia: 'Kabsa',
  turkey: 'Baklava',
  uae: 'Machboos',
  pakistan: 'Biryani',
  nepal: 'Momo_(food)',
  spain: 'Paella',
  russia: 'Borscht',
  germany: 'Pretzel',
  netherlands: 'Stroopwafel',
  portugal: 'Pastel_de_nata',
  switzerland: 'Fondue',
  sweden: 'Köttbullar',
  norway: 'Salmon',
  poland: 'Pierogi',
  ireland: 'Irish_stew',
  morocco: 'Tagine',
  kenya: 'Nyama_choma',
  south_africa: 'Bobotie',
  nigeria: 'Jollof_rice',
  ethiopia: 'Injera',
  tanzania: 'Ugali',
  ghana: 'Jollof_rice',
  canada: 'Poutine',
  mexico: 'Taco',
  cuba: 'Ropa_vieja',
  costa_rica: 'Gallo_pinto',
  brazil: 'Feijoada',
  argentina: 'Empanada',
  peru: 'Ceviche',
  chile: 'Empanada',
  colombia: 'Arepa',
  australia: 'Lamington',
  new_zealand: 'Pavlova',
  fiji: 'Kokoda',
  marshall_islands: 'Breadfruit',
  nauru: 'Coconut_crab',
  palau: 'Taro',
  tuvalu: 'Cyrtosperma_merkusii',
  kiribati: 'Tuna',
  vanuatu: 'Laplap',
  maldives: 'Mas_huni',
  bhutan: 'Ema_datshi',
  seychelles: 'Fish_curry',
  madagascar: 'Romazava',
  iceland: 'Skyr',
  bahamas: 'Conch_salad',
};

export function getCulturePhotoSpec(country: CountryData, mode: 'food' | 'tradition'): PhotoSpec {
  if (mode === 'food') {
    const title = FOOD_TITLE_OVERRIDES[country.id];
    if (title) {
      return { wikiTitle: title, searchQuery: `${country.culture.food} ${country.name}` };
    }
    return {
      wikiTitle: country.culture.food,
      searchQuery: `${country.culture.food} dish`,
    };
  }
  return getArtifactPhotoSpec(country.artifact, country.name);
}
