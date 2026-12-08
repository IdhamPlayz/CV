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
    kicker: { id: 'Fokus Utama Screening HRD', en: 'Featured Portfolio Works' },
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
