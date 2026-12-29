export type KeywordCategory =
  | "demolition"
  | "villa-renovation"
  | "hotel-renovation"
  | "commercial";

export interface KeywordPageData {
  slug: string;
  keyword: string;
  lang: "id" | "en";
  category: KeywordCategory;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  ctaLabel: string;
  overviewTitle: string;
  overviewBody: string;
  pillars: {
    title: string;
    description: string;
  }[];
  phases: {
    step: string;
    title: string;
    detail: string;
  }[];
  baliSpecs: {
    label: string;
    value: string;
  }[];
  deepSections?: {
    title: string;
    body: string;
  }[];
  costFactors?: {
    title: string;
    description: string;
  }[];
  faq?: {
    q: string;
    a: string;
  }[];
  relatedSlugs: string[];
}

export const KEYWORD_PAGES: KeywordPageData[] = [
  {
    slug: "jasa-bongkar-bangunan-bali",
    keyword: "Jasa Bongkar Bangunan Bali",
    lang: "id",
    category: "demolition",
    metaTitle: "Jasa Bongkar Bangunan Bali — Terjadwal, Aman & Bersih",
    metaDescription:
      "Kontraktor jasa bongkar bangunan di Bali untuk vila, hotel, ruko, dan gedung komersial. Manajemen puing tuntas, izin lingkungan, dan siap bangun ulang.",
    eyebrow: "KONTRAKTOR PEMBONGKARAN BERLISENSI",
    heroTitle: "Jasa Bongkar Bangunan",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Pembongkaran terstruktur untuk vila, hotel, dan bangunan komersial di seluruh Bali—lengkap dengan pengendalian debu, manajemen puing, dan perataan lahan siap bangun.",
    ctaLabel: "KONSULTASI SURVEI LOKASI",
    overviewTitle: "Pembongkaran Terkendali Tanpa Mengganggu Properti Sekitar",
    overviewBody:
      "Membongkar bangunan di kawasan padat seperti Seminyak, Canggu, atau Ubud menuntut perhitungan teknis yang ketat. Kami menggunakan metode top-down demolition, pengaman perimeter, serta pengangkutan puing terjadwal agar tidak mengganggu akses jalan maupun tamu properti di sebelah lokasi.",
    pillars: [
      {
        title: "SURVEI STRUKTUR & UTILITAS",
        description:
          "Pemetaan jalur listrik, pipa air, dan titik beban sebelum alat berat atau tim manual bekerja.",
      },
      {
        title: "PENGENDALIAN DEBU & BISING",
        description:
          "Pemasangan jaring pengaman (safety net), penyiraman berkala, dan jam kerja sesuai aturan Banjar.",
      },
      {
        title: "PEMBUANGAN PUING RESMI",
        description:
          "Pemilahan material besi, kayu, dan beton serta pengangkutan ke lokasi pembuangan berizin.",
      },
      {
        title: "LAHAN SIAP BANGUN",
        description:
          "Pembersihan hingga level elevasi nol atau galian pondasi awal untuk tahap konstruksi berikutnya.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Audit Lapangan & Izin",
        detail:
          "Pemeriksaan akses jalan (lebar gang/truk), koordinasi dengan Banjar setempat, dan pemutusan utilitas PLN/PDAM.",
      },
      {
        step: "02",
        title: "Soft Strip-Out",
        detail:
          "Pelepasan kusen, kaca, atap, plafon, dan perangkat MEP yang masih bernilai sebelum struktur utama dibongkar.",
      },
      {
        step: "03",
        title: "Pembongkaran Struktur",
        detail:
          "Eksekusi bertahap dari lantai atas ke bawah menggunakan breaker hidrolik, mini excavator, atau metode manual presisi.",
      },
      {
        step: "04",
        title: "Clearing & Handover",
        detail:
          "Pembersihan sisa pondasi lama, perataan tanah, dan serah terima lahan bersih siap ukur.",
      },
    ],
    baliSpecs: [
      { label: "Area Layanan", value: "Badung, Denpasar, Gianyar, Tabanan, Buleleng" },
      { label: "Akses Alat", value: "Mini Excavator 3–5 Ton hingga Excavator 20 Ton" },
      { label: "Standar K3", value: "APD Lengkap, Perimeter Hoarding & Safety Officer" },
      { label: "Opsi Lanjutan", value: "Integrasi langsung ke tahap renovasi atau bangun baru" },
    ],
    deepSections: [
      {
        title: "Pembongkaran Manual vs. Alat Berat",
        body: "Pemilihan metode bergantung pada lebar akses jalan dan kepadatan bangunan sekitar. Untuk gang sempit (2,5–3 meter) di kawasan Canggu atau Seminyak, kami menggunakan tim manual dengan jackhammer/breaker listrik dan truk engkel. Untuk lahan terbuka atau jalan utama, mini excavator hingga excavator 20 ton mempercepat pekerjaan secara signifikan.",
      },
      {
        title: "Penanganan Limbah Konstruksi & Salvage",
        body: "Material yang masih bernilai—seperti kayu ulin, jati, atap sirap, kusen, dan besi tulangan—dipisahkan terlebih dahulu pada tahap soft strip-out. Sisa puing beton dan batu diangkut menggunakan armada dump truck ke lokasi pembuangan resmi, bukan dibuang sembarangan.",
      },
      {
        title: "Koordinasi Lingkungan & Perizinan",
        body: "Sebelum alat masuk, kami membantu koordinasi dengan Banjar setempat mengenai jam kerja, jalur keluar-masuk truk, dan perlindungan dinding tetangga. Pemutusan utilitas PLN dan PDAM dipastikan tuntas sebelum pembobokan struktur dimulai.",
      },
    ],
    costFactors: [
      {
        title: "Luas & Jumlah Lantai",
        description:
          "Volume beton bertulang, ketebalan pelat lantai, dan ada tidaknya basement atau kolam renang.",
      },
      {
        title: "Lebar Akses Jalan",
        description:
          "Akses gang sempit membutuhkan tenaga manual dan truk kecil dengan ritase angkut lebih banyak.",
      },
      {
        title: "Jarak Pembuangan Puing",
        description:
          "Biaya transportasi dump truck bergantung pada jarak lokasi proyek ke area pembuangan resmi.",
      },
      {
        title: "Nilai Material Salvage",
        description:
          "Kayu, baja, atau perangkat MEP yang masih layak pakai dapat diperhitungkan dalam penawaran.",
      },
    ],
    faq: [
      {
        q: "Bagaimana cara menghitung estimasi biaya jasa bongkar bangunan di Bali?",
        a: "Biaya dihitung setelah survei lokasi berdasarkan volume struktur (m²), jenis konstruksi (beton bertulang vs. kayu/baja), lebar akses jalan untuk truk puing, serta apakah pembongkaran dilakukan hingga rata tanah atau termasuk pembobokan pondasi lama.",
      },
      {
        q: "Apakah biaya sudah termasuk pembersihan dan pengangkutan puing?",
        a: "Ya, pada skema borongan bersih, seluruh biaya sudah mencakup tenaga kerja, alat, penyiraman debu, pengangkutan puing keluar lokasi, hingga lahan rata siap ukur.",
      },
      {
        q: "Bagaimana melindungi bangunan tetangga yang menempel?",
        a: "Kami memasang jaring pengaman (safety net), pagar seng/hoarding, serta melakukan pemotongan manual pada bagian dinding yang berbatasan langsung agar getaran tidak merambat ke properti sebelah.",
      },
      {
        q: "Berapa lama waktu pembongkaran bangunan?",
        a: "Rata-rata rumah atau vila 1–2 lantai memakan waktu 7–21 hari kerja tergantung luas dan akses jalan. Bangunan komersial bertingkat disesuaikan dengan jadwal pada Method Statement.",
      },
    ],
    relatedSlugs: [
      "jasa-demolition-bali",
      "bongkar-villa-bali",
      "bongkar-hotel-bali",
      "structural-demolition-bali",
    ],
  },
  {
    slug: "jasa-demolition-bali",
    keyword: "Jasa Demolition Bali",
    lang: "id",
    category: "demolition",
    metaTitle: "Jasa Demolition Bali — Spesialis Villa, Hotel & Komersial",
    metaDescription:
      "Layanan jasa demolition Bali profesional dengan metode kerja terukur, dokumentasi progres, dan kesiapan transformasi bangunan.",
    eyebrow: "JASA BONGKAR & TRANSFORMASI",
    heroTitle: "Jasa Demolition",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Eksekusi pembongkaran bangunan skala menengah hingga besar di Bali dengan standar keselamatan kerja ketat, jadwal terukur, dan kesiapan lahan untuk proyek baru.",
    ctaLabel: "JADWALKAN INSPEKSI TEKNIS",
    overviewTitle: "Satu Kontraktor dari Pembongkaran hingga Transformasi",
    overviewBody:
      "Banyak pemilik properti menghadapi keterlambatan karena vendor bongkar dan kontraktor renovasi berjalan sendiri-sendiri. Kami menggabungkan keahlian jasa bongkar dan renovasi dalam satu tim sehingga transisi dari lahan bersih ke konstruksi berlangsung tanpa jeda.",
    pillars: [
      {
        title: "METODE KERJA TERTULIS",
        description:
          "Setiap proyek dilengkapi Method Statement dan jadwal harian yang dapat dipantau pemilik.",
      },
      {
        title: "PERLINDUNGAN ASET TETANGGA",
        description:
          "Inspeksi kondisi dinding batas sebelum kerja dan pemasangan penahan getaran bila diperlukan.",
      },
      {
        title: "SALVAGE & RECOVERY",
        description:
          "Identifikasi material kayu ulin, batu alam, atau baja yang dapat dipakai ulang pada desain baru.",
      },
      {
        title: "DOKUMENTASI HARIAN",
        description:
          "Laporan foto dan progres mingguan untuk pemilik properti di dalam maupun luar negeri.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Pre-Demolition Survey",
        detail:
          "Pemetaan struktur beton bertulang, titik septictank, dan jalur kabel tanam.",
      },
      {
        step: "02",
        title: "Isolasi & Pengamanan",
        detail:
          "Pemasangan pagar seng/hoarding, jaring debu, dan jalur keluar-masuk dump truck.",
      },
      {
        step: "03",
        title: "Pembongkaran Terkendali",
        detail:
          "Pembongkaran struktur kolom, balok, dan pelat lantai secara berurutan.",
      },
      {
        step: "04",
        title: "Site Grading",
        detail:
          "Pengangkutan puing tuntas dan perataan kontur tanah sesuai gambar kerja.",
      },
    ],
    baliSpecs: [
      { label: "Jenis Bangunan", value: "Villa, Hotel, Resor, Ruko, Gudang" },
      { label: "Sistem Kontrak", value: "Borongan Bersih atau Paket Bongkar + Bangun" },
      { label: "Pelaporan", value: "Laporan Progres Mingguan (ID / EN)" },
      { label: "Kepatuhan", value: "Koordinasi Banjar & Dinas Terkait" },
    ],
    relatedSlugs: [
      "jasa-bongkar-bangunan-bali",
      "villa-demolition-bali",
      "hotel-demolition-contractor-bali",
      "commercial-building-demolition-bali",
    ],
  },
  {
    slug: "bongkar-villa-bali",
    keyword: "Bongkar Villa Bali",
    lang: "id",
    category: "demolition",
    metaTitle: "Bongkar Villa Bali — Spesialis Akses Gang & Kawasan Padat",
    metaDescription:
      "Jasa bongkar villa di Bali (Canggu, Seminyak, Uluwatu, Ubud). Penanganan hati-hati di gang sempit, penyelamatan kayu/batu alam, dan bersih total.",
    eyebrow: "SPESIALIS PEMBONGKARAN VILA",
    heroTitle: "Bongkar Villa",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Penanganan pembongkaran vila lama di kawasan wisata padat seperti Canggu, Seminyak, dan Ubud—mengutamakan ketenangan lingkungan sekitar dan kebersihan lahan.",
    ctaLabel: "MINTA ESTIMASI BONGKAR VILA",
    overviewTitle: "Solusi Tepat untuk Vila di Lahan Terbatas",
    overviewBody:
      "Sebagian besar vila di Bali berada di jalan akses sempit yang bersebelahan langsung dengan vila aktif. Tim kami terbiasa bekerja dengan peralatan ringkas, pembongkaran manual terkendali, serta pengangkutan puing menggunakan truk engkel agar operasional tetangga tetap nyaman.",
    pillars: [
      {
        title: "AKSES GANG SEMPIT",
        description:
          "Penggunaan mini breaker dan armada angkut kecil yang mampu masuk ke jalan lingkungan sempit.",
      },
      {
        title: "PENYELAMATAN MATERIAL",
        description:
          "Pembongkaran rapi untuk atap sirap, kayu jati/ulin, dan ornamen batu Bali agar tetap utuh.",
      },
      {
        title: "KOLAM RENANG & SEPTICTANK",
        description:
          "Pembobokan atau pengurugan struktur kolam renang lama sesuai kebutuhan desain baru.",
      },
      {
        title: "SIAP RENOVASI TOTAL",
        description:
          "Dapat langsung dilanjutkan dengan pekerjaan struktur dan finishing vila baru.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Cek Akses & Tetangga",
        detail:
          "Koordinasi jadwal kerja dengan pengelola vila sekitar dan Banjar.",
      },
      {
        step: "02",
        title: "Pelepasan Interior & Atap",
        detail:
          "Pengamanan material kayu, sanitair, dan unit AC sebelum pembobokan.",
      },
      {
        step: "03",
        title: "Pembongkaran Dinding & Kolam",
        detail:
          "Eksekusi bertahap dengan penyiraman air untuk menekan debu.",
      },
      {
        step: "04",
        title: "Pembersihan Akhir",
        detail:
          "Pengangkutan seluruh puing hingga lahan siap ukur ulang.",
      },
    ],
    baliSpecs: [
      { label: "Lokasi Fokus", value: "Canggu, Seminyak, Umalas, Uluwatu, Ubud" },
      { label: "Durasi Rata-rata", value: "7–21 Hari Kerja (tergantung luas)" },
      { label: "Penanganan Kolam", value: "Bongkar total atau urug padat" },
      { label: "Layanan Lanjutan", value: "Jasa Renovasi Villa Bali" },
    ],
    relatedSlugs: [
      "villa-demolition-bali",
      "jasa-renovasi-villa-bali",
      "villa-complete-renovation-bali",
      "jasa-bongkar-bangunan-bali",
    ],
  },
  {
    slug: "bongkar-hotel-bali",
    keyword: "Bongkar Hotel Bali",
    lang: "id",
    category: "demolition",
    metaTitle: "Bongkar Hotel Bali — Kontraktor Pembongkaran Skala Besar",
    metaDescription:
      "Jasa bongkar hotel di Bali untuk bangunan bertingkat, resor, dan kondotel. Dilengkapi manajemen K3, alat berat, dan dokumentasi proyek.",
    eyebrow: "PEMBONGKARAN SKALA KOMERSIAL",
    heroTitle: "Bongkar Hotel",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Pembongkaran bangunan hotel bertingkat dan kawasan resor dengan perencanaan rekayasa struktur, manajemen K3 bersertifikat, dan armada alat berat lengkap.",
    ctaLabel: "HUBUNGI TIM PROYEK HOTEL",
    overviewTitle: "Rekayasa Pembongkaran untuk Aset Perhotelan",
    overviewBody:
      "Pembongkaran hotel atau resor memerlukan koordinasi teknis yang jauh lebih kompleks dibanding rumah tinggal—mulai dari pemutusan jaringan chiller, lift, genset, hingga pembongkaran pelat lantai bertingkat tanpa merusak struktur yang dipertahankan.",
    pillars: [
      {
        title: "STRIP-OUT MEP KOMPLEKS",
        description:
          "Pelepasan sistem HVAC, pipa utama, panel listrik tegangan menengah, dan lift.",
      },
      {
        title: "TOP-DOWN DEMOLITION",
        description:
          "Pembongkaran lantai demi lantai dengan perancah pengaman dan pengawasan insinyur.",
      },
      {
        title: "MANAJEMEN LOGISTIK",
        description:
          "Pengaturan siklus dump truck di kawasan wisata tanpa menimbulkan kemacetan.",
      },
      {
        title: "LAPORAN KEPATUHAN",
        description:
          "Dokumentasi K3 dan berita acara pembuangan limbah konstruksi untuk audit manajemen.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Engineering Assessment",
        detail:
          "Kajian gambar as-built dan penentuan zona bongkar total vs parsial.",
      },
      {
        step: "02",
        title: "Decommissioning Utilitas",
        detail:
          "Isolasi sistem mekanikal, elektrikal, dan tangki bahan bakar.",
      },
      {
        step: "03",
        title: "Structural Demolition",
        detail:
          "Pembongkaran struktur utama menggunakan excavator dan concrete breaker.",
      },
      {
        step: "04",
        title: "Crushing & Clearing",
        detail:
          "Pemisahan besi beton dan pengangkutan puing hingga lahan bersih.",
      },
    ],
    baliSpecs: [
      { label: "Kapasitas", value: "Boutique Hotel hingga Resor 100+ Kamar" },
      { label: "Zona Wisata", value: "Kuta, Nusa Dua, Jimbaran, Sanur, Seminyak" },
      { label: "Keselamatan", value: "Sertifikasi K3 & Asuransi Proyek" },
      { label: "Transisi", value: "Siap untuk Hotel Refurbishment / Rebuild" },
    ],
    relatedSlugs: [
      "hotel-demolition-bali",
      "hotel-demolition-contractor-bali",
      "hotel-renovation-bali",
      "hotel-refurbishment-bali",
    ],
  },
  {
    slug: "hotel-demolition-bali",
    keyword: "Hotel Demolition Bali",
    lang: "en",
    category: "demolition",
    metaTitle: "Hotel Demolition Bali — Licensed Resort & Multi-Storey Contractor",
    metaDescription:
      "Professional hotel demolition services in Bali. Full structural teardown, selective strip-out for refurbishment, and certified waste management.",
    eyebrow: "HOSPITALITY DEMOLITION SPECIALIST",
    heroTitle: "Hotel Demolition",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Engineered demolition for hotels, resorts, and hospitality complexes across Bali—delivering strict HSE compliance, dust suppression, and clean site handover.",
    ctaLabel: "REQUEST SITE ASSESSMENT",
    overviewTitle: "Precision Teardown for Hospitality Redevelopment",
    overviewBody:
      "Whether clearing an aging resort for a ground-up redevelopment or executing a selective structural strip-out for a brand repositioning, our engineering team manages every phase—from MEP decommissioning to final grading.",
    pillars: [
      {
        title: "SELECTIVE OR FULL TEARDOWN",
        description:
          "Preserve structural cores or clear the entire footprint based on your redevelopment plan.",
      },
      {
        title: "TOURISM-ZONE LOGISTICS",
        description:
          "Scheduled hauling and acoustic barriers to minimize disruption to neighboring resorts.",
      },
      {
        title: "HSE & SITE GOVERNANCE",
        description:
          "Dedicated safety officers, perimeter hoarding, and documented daily site logs.",
      },
      {
        title: "TURNKEY TRANSITION",
        description:
          "Seamless handoff into our hotel refurbishment and structural rebuild divisions.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Structural & MEP Audit",
        detail:
          "Review of as-built drawings, utility isolation, and local Banjar coordination.",
      },
      {
        step: "02",
        title: "Interior & Asset Strip-Out",
        detail:
          "Removal of FF&E, glazing, roofing, and salvageable timber or stone.",
      },
      {
        step: "03",
        title: "Pembongkaran Terkendali",
        detail:
          "Top-down structural dismantling with hydraulic breakers and shoring.",
      },
      {
        step: "04",
        title: "Debris Clearing & Grading",
        detail:
          "Rebar recovery, certified disposal, and compacted site handover.",
      },
    ],
    baliSpecs: [
      { label: "Coverage", value: "Nusa Dua, Kuta, Seminyak, Uluwatu, Ubud" },
      { label: "Reporting", value: "Weekly bilingual progress & photo reports" },
      { label: "Compliance", value: "Indonesian K3 safety & local permit alignment" },
      { label: "Next Step", value: "Hotel Refurbishment & Rebuild" },
    ],
    relatedSlugs: [
      "hotel-demolition-contractor-bali",
      "bongkar-hotel-bali",
      "hotel-renovation-bali",
      "hotel-refurbishment-bali",
    ],
  },
  {
    slug: "villa-renovation-bali",
    keyword: "Villa Renovation Bali",
    lang: "en",
    category: "villa-renovation",
    metaTitle: "Villa Renovation Bali — Structural Upgrade & Complete Transformation",
    metaDescription:
      "End-to-end villa renovation in Bali. From partial demolition and waterproofing fixes to full architectural transformation for private owners and investors.",
    eyebrow: "JASA BONGKAR & TRANSFORMASI",
    heroTitle: "Villa Renovation",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Transform aging Bali villas into high-performing tropical residences—combining selective demolition, structural reinforcement, and refined architectural finishes.",
    ctaLabel: "DISCUSS YOUR VILLA PROJECT",
    overviewTitle: "Built for Bali's Tropical Climate and Rental Market",
    overviewBody:
      "Renovating a villa in Bali requires solving hidden issues first: rising damp, failing pool waterproofing, outdated MEP, and termites. We strip back what fails, reinforce the structure, and deliver a modern finish built to last.",
    pillars: [
      {
        title: "STRUCTURAL & DAMP REMEDIATION",
        description:
          "Core slab repairs, waterproofing membranes, and proper drainage engineering.",
      },
      {
        title: "MEP & SMART UPGRADES",
        description:
          "Complete rewiring, pressurized plumbing, and concealed AC integration.",
      },
      {
        title: "POOL & HARDSCAPE REBUILD",
        description:
          "Pool resurfacing, deck reconstruction, and tropical landscape integration.",
      },
      {
        title: "TRANSPARENT BOQ",
        description:
          "Itemized Bill of Quantities with milestone-based payment schedules.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Technical Inspection",
        detail:
          "Moisture testing, structural check, and scope definition with clear BOQ.",
      },
      {
        step: "02",
        title: "Selective Strip-Out",
        detail:
          "Clean removal of damaged finishes, old roofs, and outdated MEP.",
      },
      {
        step: "03",
        title: "Core & MEP Works",
        detail:
          "Structural modifications, waterproofing, and new electrical/plumbing.",
      },
      {
        step: "04",
        title: "Architectural Finishing",
        detail:
          "Custom joinery, natural stone, glazing, and final commissioning.",
      },
    ],
    baliSpecs: [
      { label: "Typical Scope", value: "2–6 Bedroom Private & Rental Villas" },
      { label: "Key Areas", value: "Canggu, Pererenan, Seminyak, Uluwatu, Ubud" },
      { label: "Warranty", value: "Structured defect liability & waterproofing guarantee" },
      { label: "Management", value: "Dedicated site engineer & weekly owner updates" },
    ],
    relatedSlugs: [
      "villa-complete-renovation-bali",
      "jasa-renovasi-villa-bali",
      "villa-demolition-bali",
      "bongkar-villa-bali",
    ],
  },
  {
    slug: "hotel-renovation-bali",
    keyword: "Hotel Renovation Bali",
    lang: "en",
    category: "hotel-renovation",
    metaTitle: "Hotel Renovation Bali — Phased Refurbishment & Structural Upgrades",
    metaDescription:
      "Commercial hotel renovation contractor in Bali. Phased guestroom upgrades, lobby transformations, MEP overhauls, and minimal operational downtime.",
    eyebrow: "HOSPITALITY TRANSFORMATION",
    heroTitle: "Hotel Renovation",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Phased or full-property hotel renovations across Bali—engineered to upgrade guest experience, modernize MEP systems, and protect your operating schedule.",
    ctaLabel: "PLAN YOUR HOTEL UPGRADE",
    overviewTitle: "Phased Execution That Protects Revenue",
    overviewBody:
      "For operating hotels, closing the entire property isn't always an option. We structure renovation works by wing or floor with acoustic isolation, dust barriers, and strict material logistics so unaffected rooms stay bookable.",
    pillars: [
      {
        title: "WING-BY-WING PHASING",
        description:
          "Isolated work zones allowing partial hotel operations to continue safely.",
      },
      {
        title: "MEP & BACK-OF-HOUSE",
        description:
          "Upgrading chillers, hot water loops, fire safety, and commercial kitchens.",
      },
      {
        title: "GUESTROOM & LOBBY FIT-OUT",
        description:
          "Durable hospitality-grade finishes, custom millwork, and lighting.",
      },
      {
        title: "SCHEDULE CERTAINTY",
        description:
          "Critical-path scheduling aligned with your high-season reopening targets.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Phasing & BOQ",
        detail:
          "Mapping work zones, noise windows, and procurement lead times.",
      },
      {
        step: "02",
        title: "Controlled Strip-Out",
        detail:
          "Dust-sealed demolition of old bathrooms, partitions, and ceilings.",
      },
      {
        step: "03",
        title: "MEP & Waterproofing",
        detail:
          "Pressure-tested plumbing, electrical upgrades, and wet-area sealing.",
      },
      {
        step: "04",
        title: "Fit-Out & Handover",
        detail:
          "Snagging, commissioning, and room-by-room readiness sign-off.",
      },
    ],
    baliSpecs: [
      { label: "Property Types", value: "Boutique Hotels, Resorts, Beach Clubs" },
      { label: "Execution", value: "Full closure or phased live-site renovation" },
      { label: "Standards", value: "Hospitality-grade MEP & fire compliance" },
      { label: "Related", value: "Hotel Refurbishment & Demolition" },
    ],
    relatedSlugs: [
      "hotel-refurbishment-bali",
      "hotel-demolition-bali",
      "hotel-demolition-contractor-bali",
      "commercial-building-renovation-bali",
    ],
  },
  {
    slug: "jasa-renovasi-villa-bali",
    keyword: "Jasa Renovasi Villa Bali",
    lang: "id",
    category: "villa-renovation",
    metaTitle: "Jasa Renovasi Villa Bali — Bongkar, Struktur & Finishing",
    metaDescription:
      "Kontraktor jasa renovasi villa di Bali terpercaya. Penanganan atap bocor, perluasan ruang, renovasi kolam renang, hingga peremajaan total.",
    eyebrow: "KONTRAKTOR RENOVASI VILA BALI",
    heroTitle: "Jasa Renovasi Villa",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Peremajaan menyeluruh maupun renovasi sebagian untuk vila di Bali—mulai dari perbaikan struktur dan waterproofing hingga pembaruan fasad dan interior.",
    ctaLabel: "KONSULTASI RENOVASI VILA",
    overviewTitle: "Perbaikan Menyeluruh dari Struktur hingga Estetika",
    overviewBody:
      "Iklim tropis Bali membuat vila rentan terhadap kelembapan, kebocoran atap, dan korosi instalasi. Kami tidak sekadar mengecat ulang, tetapi membenahi akar masalah pada struktur, sistem pipa, dan kelistrikan sebelum masuk ke tahap finishing.",
    pillars: [
      {
        title: "PERBAIKAN KEBOCORAN & ATAP",
        description:
          "Penggantian rangka atap, waterproofing dak beton, dan perbaikan talang.",
      },
      {
        title: "PERLUASAN & TATA RUANG",
        description:
          "Pembongkaran dinding partisi, penambahan kamar, atau perluasan area living.",
      },
      {
        title: "RENOVASI KOLAM RENANG",
        description:
          "Perbaikan kebocoran, penggantian mozaik/batu sukabumi, dan sistem filtrasi.",
      },
      {
        title: "RAB TRANSPARAN",
        description:
          "Rincian anggaran biaya yang jelas dengan progres pembayaran bertahap.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Survei & RAB",
        detail:
          "Pengecekan kondisi eksisting dan penyusunan Rencana Anggaran Biaya.",
      },
      {
        step: "02",
        title: "Bongkar Selektif",
        detail:
          "Pembongkaran area rusak tanpa mengganggu struktur utama yang masih baik.",
      },
      {
        step: "03",
        title: "Pekerjaan Sipil & MEP",
        detail:
          "Perbaikan struktur, plesteran, instalasi air panas/dingin, dan kelistrikan.",
      },
      {
        step: "04",
        title: "Finishing & Serah Terima",
        detail:
          "Pemasangan batu alam, kayu, pengecatan, dan uji fungsi seluruh sistem.",
      },
    ],
    baliSpecs: [
      { label: "Layanan", value: "Renovasi Parsial hingga Renovasi Total" },
      { label: "Garansi", value: "Masa pemeliharaan & garansi kebocoran" },
      { label: "Tim Lapangan", value: "Mandor berpengalaman & pengawasan teknik" },
      { label: "Integrasi", value: "Tersedia paket Bongkar + Renovasi" },
    ],
    relatedSlugs: [
      "villa-renovation-bali",
      "villa-complete-renovation-bali",
      "bongkar-villa-bali",
      "villa-demolition-bali",
    ],
  },
  {
    slug: "commercial-building-renovation-bali",
    keyword: "Commercial Building Renovation Bali",
    lang: "en",
    category: "commercial",
    metaTitle: "Commercial Building Renovation Bali — Retail, Office & F&B",
    metaDescription:
      "Commercial building renovation contractor in Bali for restaurants, retail spaces, offices, and mixed-use buildings. Structural, MEP, and fit-out.",
    eyebrow: "COMMERCIAL & MIXED-USE",
    heroTitle: "Commercial Building Renovation",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Structural upgrades, facade modernization, and complete interior fit-outs for restaurants, retail spaces, offices, and commercial properties across Bali.",
    ctaLabel: "REQUEST COMMERCIAL QUOTE",
    overviewTitle: "Engineered for High-Traffic Commercial Spaces",
    overviewBody:
      "Commercial properties in Bali demand durable materials, reliable three-phase electrical capacity, and code-compliant grease traps, ventilation, and fire safety. We handle everything from shell-and-core demolition to final handover.",
    pillars: [
      {
        title: "FACADE & STRUCTURAL",
        description:
          "Modernizing storefronts, steel framing, and load-bearing modifications.",
      },
      {
        title: "COMMERCIAL MEP",
        description:
          "Three-phase power, exhaust/HVAC ducting, and commercial kitchen plumbing.",
      },
      {
        title: "FAST-TRACK FIT-OUT",
        description:
          "Coordinated scheduling to minimize lease downtime before opening.",
      },
      {
        title: "CODE & SAFETY",
        description:
          "Fire exits, emergency lighting, and clean site documentation.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Site & Code Review",
        detail:
          "Assessment of existing structure, power load, and spatial requirements.",
      },
      {
        step: "02",
        title: "Strip-Out & Demolition",
        detail:
          "Removal of previous tenant fit-out and non-structural partitions.",
      },
      {
        step: "03",
        title: "Core & Services",
        detail:
          "Slab cuts, steel reinforcement, HVAC, and electrical rough-in.",
      },
      {
        step: "04",
        title: "Fit-Out & Commissioning",
        detail:
          "Flooring, acoustic ceilings, lighting, and final inspection.",
      },
    ],
    baliSpecs: [
      { label: "Sectors", value: "F&B, Retail, Co-Working, Clinics, Offices" },
      { label: "Locations", value: "Canggu, Seminyak, Denpasar, Sanur, Ubud" },
      { label: "Deliverable", value: "Turnkey shell-to-launch execution" },
      { label: "Related", value: "Commercial Building Demolition Bali" },
    ],
    relatedSlugs: [
      "commercial-building-demolition-bali",
      "hotel-renovation-bali",
      "building-demolition-services-bali",
      "structural-demolition-bali",
    ],
  },
  {
    slug: "structural-demolition-bali",
    keyword: "Structural Demolition Bali",
    lang: "en",
    category: "demolition",
    metaTitle: "Structural Demolition Bali — Concrete, Steel & Load-Bearing",
    metaDescription:
      "Specialized structural demolition in Bali. Reinforced concrete cutting, slab removal, temporary shoring, and partial building teardown.",
    eyebrow: "ENGINEERED STRUCTURAL WORK",
    heroTitle: "Structural Demolition",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Precision dismantling of reinforced concrete frames, load-bearing walls, and multi-storey slabs—backed by temporary shoring and structural engineering.",
    ctaLabel: "CONSULT OUR ENGINEERS",
    overviewTitle: "Surgical Precision for Complex Structural Changes",
    overviewBody:
      "When a project requires removing load-bearing columns, cutting floor slabs for new staircases, or demolishing half of an existing building while keeping the rest intact, standard demolition crews aren't enough. We engineer the sequence first.",
    pillars: [
      {
        title: "TEMPORARY SHORING",
        description:
          "Heavy-duty steel propping to support adjacent spans during structural cuts.",
      },
      {
        title: "CONCRETE SAWING & BREAKING",
        description:
          "Low-vibration diamond cutting and controlled hydraulic breaking.",
      },
      {
        title: "RETAINED STRUCTURE PROTECTION",
        description:
          "Protecting existing foundations and columns earmarked for reuse.",
      },
      {
        title: "ENGINEERED SEQUENCE",
        description:
          "Step-by-step load-path verification before every cut.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Load-Path Analysis",
        detail:
          "Identifying load-bearing elements and designing temporary support.",
      },
      {
        step: "02",
        title: "Shoring Installation",
        detail:
          "Erecting steel props and needle beams prior to concrete cutting.",
      },
      {
        step: "03",
        title: "Controlled Dismantling",
        detail:
          "Sectional cutting and removal of concrete beams, slabs, and columns.",
      },
      {
        step: "04",
        title: "Tie-In Preparation",
        detail:
          "Exposing and cleaning rebar for seamless new structural connections.",
      },
    ],
    baliSpecs: [
      { label: "Scope", value: "Reinforced concrete, steel frames, retaining walls" },
      { label: "Methods", value: "Top-down, diamond wire/blade, hydraulic breaker" },
      { label: "Safety", value: "Engineered shoring & vibration monitoring" },
      { label: "Integration", value: "Direct handoff to structural rebuild" },
    ],
    relatedSlugs: [
      "jasa-demolition-bali",
      "building-demolition-services-bali",
      "commercial-building-demolition-bali",
      "hotel-demolition-contractor-bali",
    ],
  },
  {
    slug: "villa-demolition-bali",
    keyword: "Villa Demolition Bali",
    lang: "en",
    category: "demolition",
    metaTitle: "Villa Demolition Bali — Clean, Quiet & Narrow-Access Specialists",
    metaDescription:
      "Licensed villa demolition in Bali. Safe teardown in tight Canggu, Seminyak & Ubud lanes, material salvage, pool removal, and clean land handover.",
    eyebrow: "VILLA DEMOLITION SPECIALISTS",
    heroTitle: "Villa Demolition",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Controlled villa demolition across Canggu, Seminyak, Ubud, and Uluwatu—built for tight lane access, neighbor protection, and clean site handover.",
    ctaLabel: "GET A VILLA DEMOLITION QUOTE",
    overviewTitle: "Respectful Execution in Bali's Tightest Villa Lanes",
    overviewBody:
      "Most Bali villas sit down narrow gangways surrounded by active holiday rentals. We deploy compact machinery, manual precision crews, and small-footprint haulage trucks—plus full Banjar coordination—so your teardown stays on schedule without neighbor disputes.",
    pillars: [
      {
        title: "NARROW-LANE LOGISTICS",
        description:
          "Compact mini-excavators and small dump trucks suited for 2.5–3m access.",
      },
      {
        title: "TIMBER & STONE SALVAGE",
        description:
          "Careful recovery of teak, ironwood (ulin), and carved limestone.",
      },
      {
        title: "POOL & FOUNDATION REMOVAL",
        description:
          "Complete breakout or engineered backfilling of old swimming pools.",
      },
      {
        title: "READY FOR REBUILD",
        description:
          "Seamless transition into Villa Complete Renovation or new build.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Access & Utility Check",
        detail:
          "Banjar notification, PLN/PDAM disconnection, and perimeter hoarding.",
      },
      {
        step: "02",
        title: "Soft Strip & Salvage",
        detail:
          "Removing doors, roofing, AC units, and reusable hardwood.",
      },
      {
        step: "03",
        title: "Structural Teardown",
        detail:
          "Controlled dismantling of walls, slabs, and pool shell.",
      },
      {
        step: "04",
        title: "Site Clearing",
        detail:
          "Full debris haul-away and level grading ready for survey.",
      },
    ],
    baliSpecs: [
      { label: "Hotspots", value: "Canggu, Berawa, Seminyak, Uluwatu, Ubud" },
      { label: "Timeline", value: "1–3 Weeks depending on plot size" },
      { label: "Dust Control", value: "Shade-netting & scheduled water misting" },
      { label: "Next Step", value: "Villa Complete Renovation Bali" },
    ],
    relatedSlugs: [
      "bongkar-villa-bali",
      "villa-complete-renovation-bali",
      "villa-renovation-bali",
      "jasa-demolition-bali",
    ],
  },
  {
    slug: "hotel-demolition-contractor-bali",
    keyword: "Hotel Demolition Contractor Bali",
    lang: "en",
    category: "demolition",
    metaTitle: "Hotel Demolition Contractor Bali — Heavy Equipment & HSE",
    metaDescription:
      "Experienced hotel demolition contractor in Bali for multi-storey resorts and commercial hospitality assets. Full K3 compliance and debris management.",
    eyebrow: "COMMERCIAL HOSPITALITY CONTRACTOR",
    heroTitle: "Hotel Demolition Contractor",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Full-service hotel demolition contractor in Bali equipped for multi-storey concrete structures, complex MEP decommissioning, and strict timeline delivery.",
    ctaLabel: "REQUEST CONTRACTOR PROPOSAL",
    overviewTitle: "Accountable Contracting for Institutional & Resort Owners",
    overviewBody:
      "Hospitality asset owners and developers need a contractor who understands risk, schedule, and documentation. We provide formal method statements, insured site operations, and transparent debris manifests from day one.",
    pillars: [
      {
        title: "HEAVY FLEET & OPERATORS",
        description:
          "Excavators, hydraulic breakers, and high-capacity haulage.",
      },
      {
        title: "MULTI-STOREY SEQUENCING",
        description:
          "Engineered top-down demolition with perimeter catch-fans.",
      },
      {
        title: "ASSET & SCRAP ACCOUNTING",
        description:
          "Transparent tracking of salvaged steel, copper, and equipment.",
      },
      {
        title: "DOCUMENTED HANDOVER",
        description:
          "As-cleared site verification ready for piling or foundation works.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Pre-Construction & Permits",
        detail:
          "Method statement approval, safety plan, and local authority alignment.",
      },
      {
        step: "02",
        title: "MEP & Hazardous Strip",
        detail:
          "Safe removal of chillers, transformers, and interior fit-out.",
      },
      {
        step: "03",
        title: "Main Structure Teardown",
        detail:
          "Floor-by-floor demolition with continuous dust and noise control.",
      },
      {
        step: "04",
        title: "Sub-Grade Clearing",
        detail:
          "Removal of old footings and preparation for new foundation layout.",
      },
    ],
    baliSpecs: [
      { label: "Scale", value: "Multi-storey hotels, resorts & condotels" },
      { label: "Documentation", value: "Method Statement, HSE Plan, Weekly Reports" },
      { label: "Compliance", value: "Full K3 & local Banjar coordination" },
      { label: "Follow-on", value: "Hotel Refurbishment & New Construction" },
    ],
    relatedSlugs: [
      "hotel-demolition-bali",
      "bongkar-hotel-bali",
      "hotel-refurbishment-bali",
      "structural-demolition-bali",
    ],
  },
  {
    slug: "building-demolition-services-bali",
    keyword: "Building Demolition Services Bali",
    lang: "en",
    category: "demolition",
    metaTitle: "Building Demolition Services Bali — Residential & Commercial",
    metaDescription:
      "Comprehensive building demolition services in Bali. Safe teardown for villas, hotels, warehouses, and retail buildings with full debris removal.",
    eyebrow: "END-TO-END DEMOLITION",
    heroTitle: "Building Demolition Services",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Reliable building demolition services across Bali—handling everything from single-plot residential teardowns to multi-building commercial site clearances.",
    ctaLabel: "BOOK A SITE INSPECTION",
    overviewTitle: "One-Stop Site Clearance Across the Island",
    overviewBody:
      "From Denpasar commercial blocks to coastal hospitality plots in Jimbaran and Uluwatu, we deliver predictable demolition timelines, clean waste disposal, and a level site ready for your architect and structural team.",
    pillars: [
      {
        title: "ALL BUILDING TYPES",
        description:
          "Concrete, steel-frame, timber, and mixed-structure buildings.",
      },
      {
        title: "UTILITY DISCONNECTION",
        description:
          "Coordinated shutoff of power, water, and telecom lines.",
      },
      {
        title: "CERTIFIED DISPOSAL",
        description:
          "Sorted recycling of metal and clean fill disposal.",
      },
      {
        title: "FIXED-SCOPE PRICING",
        description:
          "Clear lump-sum quotes with no hidden haulage surcharges.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Site Survey",
        detail:
          "Measuring building volume, access width, and neighboring structures.",
      },
      {
        step: "02",
        title: "Site Preparation",
        detail:
          "Hoarding installation, dust netting, and utility isolation.",
      },
      {
        step: "03",
        title: "Demolition Execution",
        detail:
          "Mechanical or manual teardown with continuous supervision.",
      },
      {
        step: "04",
        title: "Final Grading",
        detail:
          "Debris removal, footing extraction, and site sign-off.",
      },
    ],
    baliSpecs: [
      { label: "Service Area", value: "All Bali Regencies" },
      { label: "Equipment", value: "Manual crews, mini-excavators & 20T excavators" },
      { label: "Pricing", value: "Transparent lump-sum or per-m² estimate" },
      { label: "Turnkey", value: "Optional transition to renovation/rebuild" },
    ],
    relatedSlugs: [
      "jasa-bongkar-bangunan-bali",
      "jasa-demolition-bali",
      "commercial-building-demolition-bali",
      "structural-demolition-bali",
    ],
  },
  {
    slug: "villa-complete-renovation-bali",
    keyword: "Villa Complete Renovation Bali",
    lang: "en",
    category: "villa-renovation",
    metaTitle: "Villa Complete Renovation Bali — Strip-Out to Turnkey Handover",
    metaDescription:
      "Complete villa renovation in Bali. Full strip-out, structural reconfiguration, new MEP, pool rebuild, and architectural finishing under one roof.",
    eyebrow: "JASA BONGKAR & TRANSFORMASI",
    heroTitle: "Villa Complete Renovation",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Full-scope villa transformation—combining selective demolition, layout reconfiguration, new MEP systems, and bespoke tropical finishes.",
    ctaLabel: "START YOUR VILLA TRANSFORMATION",
    overviewTitle: "Rebuilding Value Without Starting From Zero",
    overviewBody:
      "Many older Bali villas have prime land and solid structural bones but suffer from dated layouts, failing waterproofing, and tired finishes. Our complete renovation service strips the property back to its core and rebuilds it to modern luxury standards.",
    pillars: [
      {
        title: "LAYOUT RECONFIGURATION",
        description:
          "Opening up living spaces, adding en-suites, or enclosing open-plan areas.",
      },
      {
        title: "COMPLETE MEP OVERHAUL",
        description:
          "Brand-new electrical panels, concealed AC, and pressurized hot water.",
      },
      {
        title: "WATERPROOFING & ROOFING",
        description:
          "Zero-compromise wet-area membranes and new roof structures.",
      },
      {
        title: "SINGLE-POINT ACCOUNTABILITY",
        description:
          "One contract covering demolition, civil works, MEP, and finishing.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Audit & Design Alignment",
        detail:
          "Evaluating existing structure against your architectural plans and BOQ.",
      },
      {
        step: "02",
        title: "Strip-Out & Structural Cuts",
        detail:
          "Removing old finishes, partitions, and executing structural openings.",
      },
      {
        step: "03",
        title: "Civil, MEP & Pool",
        detail:
          "New masonry, waterproofing, plumbing, electrical, and pool works.",
      },
      {
        step: "04",
        title: "Finishes & Commissioning",
        detail:
          "Stone, timber, glazing, lighting, and full systems testing.",
      },
    ],
    baliSpecs: [
      { label: "Ideal For", value: "10+ year old villas & investment repositioning" },
      { label: "Timeline", value: "3–6 Months depending on scope" },
      { label: "Reporting", value: "Weekly photo, video & budget tracking" },
      { label: "Related", value: "Villa Demolition Bali & Villa Renovation Bali" },
    ],
    relatedSlugs: [
      "villa-renovation-bali",
      "jasa-renovasi-villa-bali",
      "villa-demolition-bali",
      "bongkar-villa-bali",
    ],
  },
  {
    slug: "hotel-refurbishment-bali",
    keyword: "Hotel Refurbishment Bali",
    lang: "en",
    category: "hotel-renovation",
    metaTitle: "Hotel Refurbishment Bali — Guestrooms, Lobbies & MEP Upgrades",
    metaDescription:
      "Specialized hotel refurbishment in Bali. Fast-track room upgrades, bathroom remodeling, public area fit-outs, and back-of-house MEP modernization.",
    eyebrow: "HOSPITALITY REFURBISHMENT",
    heroTitle: "Hotel Refurbishment",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Fast-track hotel refurbishment across Bali—modernizing guestrooms, bathrooms, lobbies, and back-of-house systems with minimal disruption to operations.",
    ctaLabel: "SCHEDULE A REFURBISHMENT BRIEF",
    overviewTitle: "Upgrading Guest Experience on a Tight Turnaround",
    overviewBody:
      "Repositioning a hotel or refreshing tired room inventory requires disciplined site management. We coordinate strip-out, waterproofing, MEP, and custom joinery in repeatable room-by-room sequences so floors return to service on time.",
    pillars: [
      {
        title: "MOCK-UP ROOM FIRST",
        description:
          "Building and signing off one prototype room before scaling across floors.",
      },
      {
        title: "WET-AREA WATERPROOFING",
        description:
          "Full bathroom strip-out, screed, and flood-tested waterproofing.",
      },
      {
        title: "ACOUSTIC & DUST CONTROL",
        description:
          "Sealed corridors and scheduled noisy works for live-hotel projects.",
      },
      {
        title: "CUSTOM MILLWORK & FF&E",
        description:
          "Built-in headboards, vanities, and hospitality-grade stone finishes.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Scope & Mock-Up",
        detail:
          "Finalizing BOQ, material samples, and prototype room approval.",
      },
      {
        step: "02",
        title: "Wing Isolation & Strip",
        detail:
          "Sealing work zones and removing old FF&E, tiles, and fixtures.",
      },
      {
        step: "03",
        title: "MEP & Wet-Area Rebuild",
        detail:
          "New plumbing risers, electrical, waterproofing, and tiling.",
      },
      {
        step: "04",
        title: "Joinery & Snagging",
        detail:
          "Installing millwork, lighting, sanitaryware, and final QA.",
      },
    ],
    baliSpecs: [
      { label: "Scope", value: "Guestrooms, Suites, Lobbies, Restaurants, Spas" },
      { label: "Phasing", value: "Floor-by-floor or full-property turnaround" },
      { label: "Quality", value: "Hospitality-grade materials & flood-test logs" },
      { label: "Related", value: "Hotel Renovation Bali & Hotel Demolition" },
    ],
    relatedSlugs: [
      "hotel-renovation-bali",
      "hotel-demolition-bali",
      "hotel-demolition-contractor-bali",
      "bongkar-hotel-bali",
    ],
  },
  {
    slug: "commercial-building-demolition-bali",
    keyword: "Commercial Building Demolition Bali",
    lang: "en",
    category: "commercial",
    metaTitle: "Commercial Building Demolition Bali — Retail, Office & Warehouse",
    metaDescription:
      "Commercial building demolition in Bali. Safe teardown of retail blocks, offices, warehouses, and restaurants with traffic management and clean handover.",
    eyebrow: "COMMERCIAL SITE CLEARANCE",
    heroTitle: "Commercial Building Demolition",
    heroHighlight: "Bali.",
    heroSubtitle:
      "Engineered demolition for commercial buildings, retail strips, offices, and warehouses in Bali—executed with traffic control, K3 safety, and full debris removal.",
    ctaLabel: "REQUEST COMMERCIAL CLEARANCE",
    overviewTitle: "Clearing High-Traffic Commercial Plots Safely",
    overviewBody:
      "Commercial plots along Bali's main corridors—Sunset Road, Bypass Ngurah Rai, Canggu, and Denpasar—require strict traffic management, night or off-peak hauling, and zero-compromise perimeter safety.",
    pillars: [
      {
        title: "CORRIDOR TRAFFIC CONTROL",
        description:
          "Coordinated truck staging and flagmen for main-road frontage.",
      },
      {
        title: "STEEL & CONCRETE TEARDOWN",
        description:
          "Dismantling wide-span steel warehouses and multi-storey concrete blocks.",
      },
      {
        title: "UTILITY & TANK REMOVAL",
        description:
          "Safe decommissioning of commercial transformers and underground tanks.",
      },
      {
        title: "DEVELOPMENT-READY",
        description:
          "Clean, compacted plot ready for new commercial construction.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Traffic & Safety Plan",
        detail:
          "Site hoarding, pedestrian protection, and hauling schedule.",
      },
      {
        step: "02",
        title: "Interior & Roof Strip",
        detail:
          "Removal of cladding, MEP systems, and non-structural walls.",
      },
      {
        step: "03",
        title: "Heavy Demolition",
        detail:
          "Mechanical dismantling of concrete frames and steel trusses.",
      },
      {
        step: "04",
        title: "Clearing & Handover",
        detail:
          "Foundation removal, scrap recovery, and level site delivery.",
      },
    ],
    baliSpecs: [
      { label: "Corridors", value: "Sunset Road, Bypass, Denpasar, Canggu, Kuta" },
      { label: "Structures", value: "Retail blocks, offices, warehouses, F&B" },
      { label: "Safety", value: "Full perimeter hoarding & K3 supervision" },
      { label: "Next Step", value: "Commercial Building Renovation Bali" },
    ],
    relatedSlugs: [
      "commercial-building-renovation-bali",
      "building-demolition-services-bali",
      "structural-demolition-bali",
      "jasa-bongkar-bangunan-bali",
    ],
  },
];

export function getKeywordPage(slug: string): KeywordPageData | undefined {
  return KEYWORD_PAGES.find((p) => p.slug === slug);
}

export function getRelatedPages(slugs: string[]): KeywordPageData[] {
  return slugs
    .map((s) => KEYWORD_PAGES.find((p) => p.slug === s))
    .filter((p): p is KeywordPageData => Boolean(p));
}
