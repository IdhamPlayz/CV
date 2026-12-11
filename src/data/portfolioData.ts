export type Language = 'id' | 'en';

export type ProjectCategory = 'all' | 'bi' | 'ml' | 'quant';

export interface ProjectItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  typeLabel: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  summary: Record<Language, string>;
  highlights: Record<Language, string[]>;
  impact: Record<Language, string>;
  tools: string[];
  workflowSteps: Record<Language, { stage: string; detail: string }[]>;
}

export interface CompetencyGroup {
  id: string;
  index: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: Record<Language, string>;
  context: Record<Language, string>;
  highlights: Record<Language, string[]>;
}

export interface EducationItem {
  id: string;
  period: Record<Language, string>;
  institution: string;
  degree: Record<Language, string>;
  details: Record<Language, { title: string; description: string }[]>;
}

export const PROFILE = {
  brand: 'Teuku Idham',
  fullName: 'Teuku Muhammad Idham Khalid',
  role: {
    id: 'Information Systems & Data Analysis Specialist',
    en: 'Information Systems & Data Analysis Specialist',
  },
  statusText: {
    id: 'Open to Work / Internship · Serang, Banten',
    en: 'Open to Work / Internship · Serang, Banten',
  },
  heroHeadline: {
    id: 'Mengubah data mentah menjadi insight bisnis yang akurat dan terukur.',
    en: 'Translating raw datasets into actionable business insights.',
  },
  summary: {
    id: 'Mahasiswa Sistem Informasi yang berdedikasi dengan keahlian teknis di bidang Data Analysis menggunakan SQL, Python, Tableau, dan Power BI. Berpengalaman dalam melakukan query database, membangun model klasifikasi prediktif, dan merancang dashboard interaktif untuk mengubah data mentah menjadi insight bisnis yang dapat ditindaklanjuti. Terampil dalam technical troubleshooting, problem-solving, dan pembelajaran berkelanjutan untuk mendukung pengambilan keputusan berbasis data.',
    en: 'Dedicated Information Systems student with specialized technical expertise in Data Analysis using SQL, Python, Tableau, and Power BI. Experienced in querying databases, building predictive classification models, and constructing interactive dashboards to translate raw datasets into actionable business insights. Adept at technical troubleshooting, problem-solving, and continuous learning to support data-driven decision-making.',
  },
  contact: {
    phone: '081282845709',
    phoneHref: 'tel:+6281282845709',
    whatsappHref: 'https://wa.me/6281282845709',
    email: 'idhamajjall22@gmail.com',
    linkedinHref: 'https://www.linkedin.com/in/teuku-muhammad-idham-khalid-49066b1b1/',
    githubHref: 'https://github.com/IdhamPlayz',
    location: 'Permata Safira Regency, Block F7 No. 1 (Serang, Banten)',
    photoPath: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_u39b02u39b02u39b_8e31ad1c.jpeg`,
    cvPdfPath: `${import.meta.env.BASE_URL}assets/aistudio/Teuku_Muhammad_Idham_Khalid_-_Resume_5604bfd7.pdf`,
    cvFilename: 'Teuku_Muhammad_Idham_Khalid_-_Resume.pdf',
  },
};

export const ROTATING_ROLES: string[] = [
  'Information Systems Specialist',
  'Data Analyst (SQL & Python)',
  'BI Dashboard Builder',
  'Systems & Network Engineer',
];

export const HERO_COUNTERS: {
  target: number;
  suffix?: string;
  label: Record<Language, string>;
  sub: Record<Language, string>;
}[] = [
  {
    target: 3,
    suffix: '+',
    label: { id: 'Proyek Data & BI', en: 'Data & BI Projects' },
    sub: { id: 'Power BI · Python ML · MT5', en: 'Power BI · Python ML · MT5' },
  },
  {
    target: 18,
    suffix: '+',
    label: { id: 'Keahlian & Teknologi', en: 'Technical & Soft Skills' },
    sub: { id: 'Python · C++ · Java · JS · SQL', en: 'Python · C++ · Java · JS · SQL' },
  },
  {
    target: 4,
    label: { id: 'Domain Kompetensi', en: 'Competency Domains' },
    sub: { id: 'Data · Code · IT · Leadership', en: 'Data · Code · IT · Leadership' },
  },
  {
    target: 2025,
    label: { id: 'Mahasiswa Sistem Informasi', en: 'Information Systems' },
    sub: { id: 'UNBAJA · Serang, Banten', en: 'UNBAJA · Serang, Banten' },
  },
];

export const QUICK_STATS = HERO_COUNTERS;

export const TECH_STACK_MARQUEE: string[] = [
  'SQL',
  'Python',
  'C++',
  'Java',
  'JavaScript',
  'TypeScript',
  'PHP',
  'HTML5',
  'CSS3',
  'Power BI',
  'Tableau',
  'scikit-learn',
  'pandas',
  'NumPy',
  'MetaTrader 5',
  'Cisco LAN/WAN',
  'Visual Studio Code',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bi-dashboards',
    index: '01',
    category: 'bi',
    categoryLabel: { id: 'BI & Visualisasi', en: 'BI & Visualization' },
    typeLabel: 'Tableau & Power BI',
    title: {
      id: 'Data Visualization & BI Dashboards',
      en: 'Data Visualization & BI Dashboards',
    },
    subtitle: {
      id: 'Arsitektur pelaporan interaktif & pemodelan basis data relasional',
      en: 'Interactive reporting architecture & relational database modeling',
    },
    summary: {
      id: 'Merancang dan memublikasikan dashboard Business Intelligence interaktif di Power BI dan Tableau untuk melacak metrik utama serta tren performa secara terstruktur.',
      en: 'Designed and published interactive business intelligence dashboards in Power BI and Tableau to track key metrics and performance trends.',
    },
    highlights: {
      id: [
        'Merancang dan memublikasikan dashboard Business Intelligence interaktif di Power BI dan Tableau untuk melacak metrik utama dan tren performa.',
        'Membersihkan, mentransformasi, dan memodelkan tabel database relasional menggunakan SQL queries dan Power Query untuk integrasi data yang efisien.',
      ],
      en: [
        'Designed and published interactive business intelligence dashboards in Power BI and Tableau to track key metrics and performance trends.',
        'Cleaned, transformed, and modeled relational database tables using SQL queries and Power Query for efficient data integration.',
      ],
    },
    impact: {
      id: 'Mengintegrasikan tabel relasional bersih menjadi visualisasi KPI siap-pantau untuk evaluasi tren performa.',
      en: 'Unified cleaned relational tables into monitor-ready KPI visualizations for tracking performance trends.',
    },
    tools: ['SQL', 'Power BI', 'Tableau', 'Power Query', 'Relational Modeling'],
    workflowSteps: {
      id: [
        {
          stage: '01. Ekstraksi & Pembersihan SQL',
          detail: 'Menulis query SQL untuk mengekstrak tabel relasional, menormalisasi tipe data, dan menangani inkonsistensi rekaman.',
        },
        {
          stage: '02. Transformasi Power Query',
          detail: 'Membersihkan dan memodelkan relasi antar tabel menggunakan Power Query guna memastikan integrasi data yang efisien.',
        },
        {
          stage: '03. Publikasi Dashboard Interaktif',
          detail: 'Merancang tampilan interaktif pada Power BI dan Tableau untuk memantau metrik utama dan tren performa bisnis.',
        },
      ],
      en: [
        {
          stage: '01. SQL Extraction & Cleansing',
          detail: 'Authored SQL queries to extract relational tables, normalize data types, and resolve inconsistencies.',
        },
        {
          stage: '02. Power Query Modeling',
          detail: 'Transformed and modeled clean relational table relationships using Power Query for efficient integration.',
        },
        {
          stage: '03. Interactive Dashboard Publication',
          detail: 'Designed and published Power BI and Tableau views to monitor core metrics and performance trajectories.',
        },
      ],
    },
  },
  {
    id: 'graduation-classifier',
    index: '02',
    category: 'ml',
    categoryLabel: { id: 'Machine Learning', en: 'Machine Learning' },
    typeLabel: 'Python Machine Learning',
    title: {
      id: 'Student Graduation Path Predictive Classifier',
      en: 'Student Graduation Path Predictive Classifier',
    },
    subtitle: {
      id: 'Pipeline klasifikasi end-to-end berbasis rekam akademik mahasiswa',
      en: 'End-to-end classification pipeline built on academic records',
    },
    summary: {
      id: 'Membangun pipeline Machine Learning end-to-end dengan Python untuk memprediksi ketepatan waktu kelulusan mahasiswa berdasarkan rekam akademik.',
      en: 'Engineered an end-to-end Machine Learning pipeline using Python to predict student graduation timelines based on academic records.',
    },
    highlights: {
      id: [
        'Membangun pipeline Machine Learning end-to-end menggunakan Python (scikit-learn, pandas, numpy, joblib) untuk memprediksi ketepatan waktu kelulusan mahasiswa berdasarkan rekam akademik.',
        'Mengevaluasi, melakukan fine-tuning, dan menyimpan model klasifikasi guna mendukung keputusan berbasis data dalam bimbingan akademik.',
      ],
      en: [
        'Engineered an end-to-end Machine Learning pipeline using Python (scikit-learn, pandas, numpy, joblib) to predict student graduation timelines based on academic records.',
        'Evaluated, fine-tuned, and saved classification models to support data-driven decisions in academic advising.',
      ],
    },
    impact: {
      id: 'Menghasilkan model klasifikasi terkalibrasi yang tersimpan rapi via joblib untuk mendukung bimbingan akademik berbasis data.',
      en: 'Delivered a fine-tuned, joblib-persisted classifier to support data-driven academic advising workflows.',
    },
    tools: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'joblib'],
    workflowSteps: {
      id: [
        {
          stage: '01. Pengolahan Rekam Akademik',
          detail: 'Mempersiapkan dan membersihkan dataset rekam akademik mahasiswa menggunakan pandas dan NumPy.',
        },
        {
          stage: '02. Evaluasi & Fine-Tuning Model',
          detail: 'Melatih algoritma klasifikasi dengan scikit-learn serta melakukan evaluasi dan fine-tuning parameter.',
        },
        {
          stage: '03. Penyimpanan Model (joblib)',
          detail: 'Menyimpan model klasifikasi final menggunakan joblib agar dapat dipakai langsung dalam proses bimbingan akademik.',
        },
      ],
      en: [
        {
          stage: '01. Academic Record Preprocessing',
          detail: 'Structured and preprocessed academic record features using pandas and NumPy.',
        },
        {
          stage: '02. Classification Training & Tuning',
          detail: 'Trained, evaluated, and fine-tuned supervised classification models with scikit-learn.',
        },
        {
          stage: '03. Artifact Persistence with joblib',
          detail: 'Serialized the validated classifier via joblib to support academic advising workflows.',
        },
      ],
    },
  },
  {
    id: 'mt5-technical-analysis',
    index: '03',
    category: 'quant',
    categoryLabel: { id: 'Kuantitatif', en: 'Quantitative' },
    typeLabel: 'MetaTrader 5',
    title: {
      id: 'Financial Market Technical Indicator Analysis',
      en: 'Financial Market Technical Indicator Analysis',
    },
    subtitle: {
      id: 'Konfigurasi dan analisis dataset keuangan kuantitatif dengan 8-period RSI',
      en: 'Quantitative market dataset analysis via customized 8-period RSI',
    },
    summary: {
      id: 'Mengonfigurasi dan menganalisis dataset keuangan kuantitatif menggunakan indikator kustom (8-period RSI) untuk mengevaluasi pola harga dan momentum pasar.',
      en: 'Configured and analyzed quantitative financial datasets using customized indicators (8-period RSI) to evaluate price patterns and market momentum.',
    },
    highlights: {
      id: [
        'Mengonfigurasi dan menganalisis dataset keuangan kuantitatif menggunakan indikator kustom (8-period RSI) untuk mengevaluasi pola harga dan momentum pasar.',
      ],
      en: [
        'Configured and analyzed quantitative financial datasets using customized indicators (8-period RSI) to evaluate price patterns and market momentum.',
      ],
    },
    impact: {
      id: 'Menyediakan pembacaan sensitivitas momentum jangka pendek yang terstruktur untuk evaluasi pola pergerakan harga.',
      en: 'Established structured short-term momentum sensitivity readings to evaluate price movement patterns.',
    },
    tools: ['MetaTrader 5', 'MT5 Analytics', '8-Period RSI', 'Quantitative Evaluation'],
    workflowSteps: {
      id: [
        {
          stage: '01. Konfigurasi Dataset Pasar',
          detail: 'Menyiapkan dataset harga historis pada platform MetaTrader 5 untuk analisis kuantitatif terstruktur.',
        },
        {
          stage: '02. Kalibrasi 8-Period RSI',
          detail: 'Mengonfigurasi indikator Relative Strength Index 8-periode untuk menangkap dinamika momentum yang lebih responsif.',
        },
        {
          stage: '03. Evaluasi Pola & Momentum',
          detail: 'Mengevaluasi struktur pola harga serta ambang momentum jenuh beli dan jenuh jual.',
        },
      ],
      en: [
        {
          stage: '01. Market Time-Series Setup',
          detail: 'Configured historical price datasets inside MetaTrader 5 for structured pattern inspection.',
        },
        {
          stage: '02. 8-Period RSI Calibration',
          detail: 'Applied customized 8-period Relative Strength Index configuration to capture responsive momentum shifts.',
        },
        {
          stage: '03. Price Pattern & Momentum Review',
          detail: 'Evaluated overbought/oversold thresholds and price structure alignment across sessions.',
        },
      ],
    },
  },
];

export const COMPETENCIES: CompetencyGroup[] = [
  {
    id: 'data-bi',
    index: '01',
    title: { id: 'Data Analysis & BI', en: 'Data Analysis & BI' },
    description: {
      id: 'Query database relasional, pemodelan statistik prediktif, serta visualisasi dashboard KPI.',
      en: 'Relational database querying, predictive classification modeling, and interactive BI dashboards.',
    },
    items: [
      'SQL',
      'Python (pandas, scikit-learn, NumPy)',
      'Tableau',
      'Power BI',
      'Data Visualization',
      'Predictive Modeling',
    ],
  },
  {
    id: 'tools',
    index: '02',
    title: { id: 'Programming, Web & Tools', en: 'Programming, Web & Tools' },
    description: {
      id: 'Bahasa pemrograman inti, pengembangan antarmuka web modern, editor kode, serta perangkat analitik.',
      en: 'Core programming languages, modern web frontend, code tooling, and analytical software.',
    },
    items: [
      'C++',
      'Java',
      'JavaScript & TypeScript',
      'PHP',
      'HTML5 & CSS3',
      'Visual Studio Code',
      'Microsoft Excel',
      'Microsoft Word',
      'MetaTrader 5 (MT5 Analytics)',
    ],
  },
  {
    id: 'tech-it',
    index: '03',
    title: { id: 'Technical & IT', en: 'Technical & IT' },
    description: {
      id: 'Penanganan troubleshooting teknis cepat, pemeliharaan sistem operasional, serta rekayasa jaringan.',
      en: 'Rapid technical fault troubleshooting, operational system maintenance, and network engineering.',
    },
    items: [
      'Technical Troubleshooting',
      'System Maintenance',
      'Network Engineering (LAN/WAN)',
      'Cisco Routing & Switching',
    ],
  },
  {
    id: 'soft-skills',
    index: '04',
    title: { id: 'Soft Skills', en: 'Soft Skills' },
    description: {
      id: 'Pengambilan keputusan strategis, kepemimpinan, komunikasi publik, manajemen waktu, dan dokumentasi.',
      en: 'Strategic decision-making, leadership spirit, public speaking, time management, and technical documentation.',
    },
    items: [
      'Strategic Decision-Making',
      'Leadership Spirit',
      'Public Speaking',
      'Wise Time Management',
      'Technical Documentation',
    ],
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance-operator',
    period: '2024 – 2025',
    role: {
      id: 'Freelance Systems & Data Operator',
      en: 'Freelance Systems & Data Operator',
    },
    context: {
      id: 'Operasional Data & Pemeliharaan Sistem',
      en: 'Operational Data & Systems Maintenance',
    },
    highlights: {
      id: [
        'Melakukan pengecekan data operasional secara sistematis dan verifikasi perangkat untuk memastikan produktivitas optimal serta pencatatan yang akurat.',
        'Menangani technical troubleshooting secara cepat untuk mencegah kerusakan perangkat dan downtime operasional.',
        'Berkolaborasi dengan tim lintas fungsi dan membantu proses onboarding staf baru demi kelancaran alur kerja.',
      ],
      en: [
        'Performed systematic operational data checks and equipment verification to ensure optimal productivity and accurate record-keeping.',
        'Executed prompt technical troubleshooting tasks to prevent equipment breakdowns and operational downtime.',
        'Collaborated with cross-functional team members and assisted in onboarding new staff to maintain smooth operational workflows.',
      ],
    },
  },
];

export const EDUCATION_AND_ORGS: EducationItem[] = [
  {
    id: 'unbaja',
    period: { id: '2025 – Sekarang', en: '2025 – Present' },
    institution: 'Universitas Banten Jaya (UNBAJA)',
    degree: {
      id: 'S1 Sistem Informasi',
      en: "Bachelor's Degree in Information Systems",
    },
    details: {
      id: [
        {
          title: 'Anggota HIMASI UNBAJA (Divisi Komunikasi & Informasi)',
          description:
            'Mengelola alur informasi internal, dokumentasi media, dan konten digital kegiatan organisasi.',
        },
        {
          title: 'Anggota UNBAJA Computer Community',
          description:
            'Berkolaborasi dalam sesi pembelajaran software, jaringan, dan proyek teknologi komunitas.',
        },
      ],
      en: [
        {
          title: 'Member — HIMASI UNBAJA (Communication & Information Division)',
          description:
            'Managed internal information flow, media documentation, and digital content for organizational activities.',
        },
        {
          title: 'Member — UNBAJA Computer Community',
          description:
            'Collaborated on software, networking, and technology learning sessions and community projects.',
        },
      ],
    },
  },
  {
    id: 'smk-informatika',
    period: { id: 'Lulus', en: 'Graduated' },
    institution: 'SMK Informatika',
    degree: {
      id: 'Teknik Komputer & Jaringan',
      en: 'Computer & Network Engineering',
    },
    details: {
      id: [
        {
          title: 'Fondasi IT & Infrastruktur Jaringan',
          description:
            'Mempelajari dasar-dasar IT, perakitan hardware, instalasi OS, jaringan dasar (LAN/WAN), IP addressing, serta konfigurasi router/switch Cisco.',
        },
      ],
      en: [
        {
          title: 'IT Fundamentals & Network Engineering',
          description:
            'Studied IT fundamentals, hardware assembly, OS installation, basic networking (LAN/WAN), IP addressing, and Cisco router/switch configuration.',
        },
      ],
    },
  },
];

export const UI_COPY = {
  nav: {
    about: { id: 'About', en: 'About' },
    projects: { id: 'Projects', en: 'Projects' },
    skills: { id: 'Skills', en: 'Skills' },
    experience: { id: 'Experience', en: 'Experience' },
    education: { id: 'Education', en: 'Education' },
    downloadCv: { id: 'Download CV', en: 'Download CV' },
    hireMe: { id: 'Hire Me', en: 'Hire Me' },
  },
  hero: {
    exploreProjects: { id: 'Lihat Proyek', en: 'Explore Projects' },
    whatsappCta: { id: 'Hubungi via WhatsApp', en: 'Contact via WhatsApp' },
    previewCv: { id: 'Pratinjau CV', en: 'Preview CV' },
    portraitCaption: {
      id: 'Berbasis di Serang, Banten · Siap berkontribusi dalam Data Analysis & Systems Operations',
      en: 'Based in Serang, Banten · Ready for Data Analysis & Systems Operations roles',
    },
  },
  projects: {
    kicker: { id: '', en: '' },
    heading: { id: 'Proyek Utama (Data Analysis & BI)', en: 'Data Analysis & BI Projects' },
    lead: {
      id: 'Implementasi SQL, Python Machine Learning, visualisasi Business Intelligence, dan analisis teknikal kuantitatif.',
      en: 'Applied work spanning SQL relational modeling, Python machine learning pipelines, BI dashboards, and quantitative market evaluation.',
    },
    filters: {
      all: { id: 'Semua', en: 'All' },
      bi: { id: 'BI & SQL', en: 'BI & SQL' },
      ml: { id: 'Machine Learning', en: 'Machine Learning' },
      quant: { id: 'Kuantitatif', en: 'Quantitative' },
    },
    inspectButton: { id: 'Detail Studi Kasus', en: 'Case Study Details' },
    toolsUsed: { id: 'Tech Stack', en: 'Tech Stack' },
    workflowHeading: { id: 'Alur Kerja Teknis', en: 'Technical Workflow' },
    highlightsHeading: { id: 'Cakupan & Dampak Proyek', en: 'Scope & Impact' },
  },
  skills: {
    kicker: { id: 'Pemetaan Kompetensi', en: 'Competency Matrix' },
    heading: { id: 'Kategori Keahlian & Perangkat', en: 'Skills & Technical Stack' },
    searchPlaceholder: {
      id: 'Cari keahlian (mis. SQL, Python, Cisco, Power BI)...',
      en: 'Filter skills (e.g., SQL, Python, Cisco, Power BI)...',
    },
    clearFilter: { id: 'Reset', en: 'Reset' },
    noResults: {
      id: 'Tidak ada keahlian yang cocok dengan kata kunci tersebut.',
      en: 'No matching competencies found for that query.',
    },
  },
  experience: {
    kicker: { id: 'Rekam Jejak Profesional & Akademik', en: 'Career & Academic Timeline' },
    heading: { id: 'Pengalaman Kerja & Pendidikan', en: 'Experience & Education' },
    workHeading: { id: 'Pengalaman Kerja', en: 'Work Experience' },
    eduHeading: { id: 'Pendidikan & Organisasi', en: 'Education & Organizations' },
  },
  contact: {
    kicker: { id: 'Ajakan Kolaborasi', en: 'Collaboration & Hiring' },
    heading: { id: 'Mari Diskusikan Kebutuhan Data & Sistem Anda', en: 'Let’s Discuss Your Data & Systems Needs' },
    lead: {
      id: 'Terbuka untuk peluang magang, posisi junior data analyst, Business Intelligence, serta operasional dan pemeliharaan sistem IT.',
      en: 'Open to internships, junior data analyst opportunities, business intelligence projects, and IT systems operations.',
    },
    emailLabel: { id: 'Email', en: 'Email' },
    phoneLabel: { id: 'WhatsApp / Telepon', en: 'WhatsApp / Phone' },
    locationLabel: { id: 'Domisili', en: 'Location' },
    copy: { id: 'Salin', en: 'Copy' },
    copied: { id: 'Tersalin', en: 'Copied' },
    openWhatsapp: { id: 'Chat WhatsApp', en: 'WhatsApp Chat' },
    socialTitle: { id: 'Profil Eksternal', en: 'External Profiles' },
    socialNotice: {
      id: 'Tautan profil eksternal belum ditautkan pada CV. Silakan hubungi via WhatsApp atau Email untuk informasi lanjutan.',
      en: 'External profile URL has not been linked yet. Please reach out via WhatsApp or Email for further details.',
    },
    formTitle: { id: 'Kirim Pesan Cepat', en: 'Compose a Quick Message' },
    nameLabel: { id: 'Nama / Perusahaan', en: 'Name / Company' },
    namePlaceholder: { id: 'Nama Anda atau instansi HRD', en: 'Your name or organization' },
    subjectLabel: { id: 'Topik', en: 'Subject' },
    subjectPlaceholder: {
      id: 'Undangan wawancara atau diskusi proyek data',
      en: 'Interview invitation or data project inquiry',
    },
    messageLabel: { id: 'Pesan', en: 'Message' },
    messagePlaceholder: {
      id: 'Tuliskan pesan singkat Anda di sini...',
      en: 'Write your message here...',
    },
    sendEmail: { id: 'Buka Draft Email', en: 'Open Email Draft' },
    copyMessage: { id: 'Salin Teks Pesan', en: 'Copy Message' },
    draftReady: {
      id: 'Draft pesan siap dikirim melalui aplikasi email Anda atau telah disalin.',
      en: 'Message draft opened in your email client or copied to clipboard.',
    },
  },
  cvModal: {
    title: { id: 'Curriculum Vitae — Teuku Muhammad Idham Khalid', en: 'Curriculum Vitae — Teuku Muhammad Idham Khalid' },
    download: { id: 'Download PDF', en: 'Download PDF' },
    close: { id: 'Tutup', en: 'Close' },
  },
};
