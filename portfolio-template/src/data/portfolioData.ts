import type { PortfolioData } from "@/types/portfolio";

/* ============================================================================
 *  PORTFOLIO DATA — SATU-SATUNYA FILE YANG PERLU ANDA EDIT
 * ----------------------------------------------------------------------------
 *  Semua teks, label, tautan, dan path gambar di website dibaca dari file ini.
 *  - `id` = konten Bahasa Indonesia (bahasa default)
 *  - `en` = konten English
 *  Kedua objek WAJIB punya struktur yang sama (dijaga otomatis oleh TypeScript).
 *
 *  Tips:
 *  - Data yang sama untuk kedua bahasa (email, URL, path gambar) ditaruh di
 *    konstanta `SHARED` di bawah, jadi cukup diedit sekali.
 *  - Ikon yang tersedia: lihat tipe `IconName` di `src/types/portfolio.ts`.
 *  - Warna aksen yang tersedia: "sun" | "pink" | "sky" | "mint" | "tangerine" | "grape".
 *  - Untuk mengganti gambar: timpa file di `public/images/` atau ubah path-nya.
 * ========================================================================== */

const SHARED = {
  // EDIT DI SINI: Nama lengkap / brand Anda (dipakai di navbar, meta, dan footer).
  name: "Nyoman Bayu Surapati",
  // EDIT DI SINI: Alamat email utama untuk tombol Salin Email & mailto.
  email: "nyomanbayu.surapati@gmail.com",
  // EDIT DI SINI: Path foto/avatar Anda (simpan file di folder `public/images/`).
  avatar: "/images/avatar-nyoman-bayu.jpg",
  // EDIT DI SINI: Path thumbnail tiap proyek (rasio 3:2 disarankan, mis. 1200x800).
  projectImages: {
    project01: "/images/bersihinrumah-thumbnail.png",
    project02: "/images/nasikotak-thumbnail.png",
    project03: "/images/ri45-thumbnail.png",
    project04: "/images/rocco-thumbnail.png",
    project05: "/images/crazydoctor-thumbnail.png",
    project06: "/images/komogos-thumbnail.png",
  },
  // EDIT DI SINI: Tautan Live Demo & Source Code. Isi "" (kosong) untuk menyembunyikan tombolnya.
  projectLinks: {
    project01: { demo: "https://jeanmeme.itch.io/bersihin-rumah", source: "https://github.com/shabriafrizal/bersihin-rumah" },
    project02: { demo: "https://jeanmeme.itch.io/nasi-kotak-jumat-berkah", source: "https://github.com/BayuSurapati/nasikotak-jumatberkah" },
    project03: { demo: "https://jeanmeme.itch.io/ri-45", source: "https://github.com/BayuSurapati/mage12" },
    project04: { demo: "https://jeanmeme.itch.io/rocco-and-the-haunted-forest", source: "" },
    project05: { demo: "https://jeanmeme.itch.io/crazy-doctor-mayhem", source: "" },
    project06: { demo: "https://siiojann.itch.io/komogos", source: "" },
  },
  // EDIT DI SINI: Tautan kredensial sertifikat.
  credentialLinks: {
    cert01: "https://drive.google.com/file/d/1RRLCeG47HfStI-GiYr671Tri14ZACRwl/view?usp=sharing",
    cert02: "https://drive.google.com/file/d/1pxdhjbjuV0MgX2Wwmh_ELHtPbasBH7ov/view?usp=sharing",
    cert03: "https://drive.google.com/file/d/1FnHWtFFYLKeJQHHvlBaym1ZWQjCFBIGn/view?usp=sharing",
  },
  // EDIT DI SINI: Tautan media sosial / kontak.
  socialLinks: {
    github: "https://github.com/BayuSurapati",
    linkedin: "https://www.linkedin.com/in/nyoman-bayu-surapati/",
    instagram: "https://www.instagram.com/bayusurapati123/",
    whatsapp: "https://wa.me/6287761574626",
    website: "https://www.miraiistudio.com/",
    // EDIT DI SINI: Halaman itch.io Anda (tampil sebagai tombol di footer).
    itch: "https://jeanmeme.itch.io",
  },
} as const;

export const portfolioData: PortfolioData = {
  /* ==========================================================================
   *  BAHASA INDONESIA
   * ======================================================================== */
  id: {
    meta: {
      // EDIT DI SINI: Judul tab browser & hasil pencarian Google.
      title: `${SHARED.name} — [Role / Headline Utama]`,
      // EDIT DI SINI: Deskripsi singkat untuk SEO (± 150 karakter).
      description: "[Deskripsi singkat website portofolio Anda untuk mesin pencari...]",
    },

    navbar: {
      // EDIT DI SINI: Teks logo/brand di kiri navbar.
      brand: "Nyoman's Portfolio",
      // EDIT DI SINI: Label menu navigasi. `targetId` harus sesuai ID section.
      links: [
        { label: "Tentang", targetId: "about" },
        { label: "Keahlian", targetId: "skills" },
        { label: "Proyek", targetId: "projects" },
        { label: "Pengalaman", targetId: "experience" },
        { label: "Sertifikasi", targetId: "certifications" },
        { label: "Layanan", targetId: "services" },
        { label: "Kontak", targetId: "contact" },
      ],
      // EDIT DI SINI: Label tombol pengalih bahasa.
      languageOptions: [
        { code: "id", label: "ID" },
        { code: "en", label: "EN" },
      ],
      // EDIT DI SINI: Label aksesibilitas (dibaca screen reader).
      languageSwitcherLabel: "Pilih bahasa",
      openMenuLabel: "Buka menu",
      closeMenuLabel: "Tutup menu",
    },

    hero: {
      // EDIT DI SINI: Lencana sapaan di atas headline.
      greetingBadge: "👋 Halo, saya Bayu Surapati",
      // EDIT DI SINI: Status Anda saat ini (mis. "Terbuka untuk magang").
      statusBadge: "Tersedia untuk Magang",
      // EDIT DI SINI: Headline utama. `highlight` akan diberi efek stabilo.
      headline: {
        before: "Seorang Game Designer",
        highlight: "yang siap",
        after: "belajar hal baru",
      },
      // EDIT DI SINI: Paragraf perkenalan singkat (1–2 kalimat).
      intro: "Saya Bayu Surapati, Mahasiswa D4 Teknologi Game dari PENS",
      // EDIT DI SINI: Teks tombol CTA.
      primaryCta: "Lihat Proyek",
      secondaryCta: "Hubungi Saya",
      // EDIT DI SINI: Foto/avatar & teks alternatifnya.
      avatar: { src: SHARED.avatar, alt: "Foto Nyoman Bayu Surapati di Department of Multimedia Design, National Formosa University" },
      // EDIT DI SINI: Lencana melayang di sekitar avatar (bisa di-drag pengunjung).
      floatingBadges: [
        { label: "Game Design", icon: "sparkles", color: "pink" },
        { label: "Level Design", icon: "code", color: "sky" },
        { label: "3D Generalist", icon: "palette", color: "mint" },
      ],
      // EDIT DI SINI: Petunjuk kecil di bawah avatar.
      dragHint: "Coba geser stikernya!",
    },

    about: {
      heading: {
        // EDIT DI SINI: Label kecil, judul, dan subjudul section.
        eyebrow: "Tentang Saya",
        title: "Merancang pengalaman bermain, dari level hingga sistem",
        subtitle: "Mahasiswa Teknologi Game di PENS dengan pengalaman magang sebagai Game Designer.",
      },
      // EDIT DI SINI: Paragraf bio. Paragraf pertama tampil lebih besar.
      paragraphs: [
        "Nama saya Nyoman Bayu Surapati. Saat ini saya berkuliah di Politeknik Elektronika Negeri Surabaya, program studi Teknologi Game.",
        "Saya memiliki keahlian di bidang Public Speaking dan Game Development, serta mampu membangun tim dan kolaborasi yang solid.",
      ],
      // EDIT DI SINI: Kartu sorotan/metrik (Bento).
      highlights: [
        { value: "Mahir", label: "Game Design", icon: "puzzle", color: "sun" },
        { value: "Hobi", label: "Bermain game", icon: "gamepad", color: "pink" },
        { value: "D4", label: "Teknologi Game, PENS", icon: "graduation-cap", color: "sky" },
      ],
    },

    skills: {
      heading: {
        eyebrow: "Keahlian",
        title: "Tools & keahlian yang saya pakai",
        subtitle: "Dari merancang konsep dan dokumen desain, sampai membangun level langsung di game engine.",
      },
      // EDIT DI SINI: Kelompok keahlian beserta item-nya.
      categories: [
        {
          name: "Game Design",
          icon: "puzzle",
          color: "pink",
          items: [
            { name: "Miro", icon: "lightbulb" },
            { name: "Figma", icon: "pen-tool" },
            { name: "Notion", icon: "book-open" },
          ],
        },
        {
          name: "Programming",
          icon: "code",
          color: "sky",
          items: [
            { name: "C#", icon: "terminal" },
            { name: "C++", icon: "cpu" },
          ],
        },
        {
          name: "Level Design",
          icon: "gamepad",
          color: "mint",
          items: [
            { name: "Unity", icon: "layers" },
            { name: "Unreal Engine", icon: "monitor" },
          ],
        },
        {
          name: "3D Generalist",
          icon: "box",
          color: "tangerine",
          items: [{ name: "Blender 3D", icon: "brush" }],
        },
      ],
    },
    projects: {
      heading: {
        eyebrow: "Proyek",
        title: "Gamedev Project",
        subtitle: "Semua Project Games saya",
      },
      // EDIT DI SINI: Label tab filter & teks kecil di kartu.
      allCategoryLabel: "Semua",
      filterLabel: "Filter kategori proyek",
      viewDetailsLabel: "Lihat detail",
      // EDIT DI SINI: Label di dalam pop-up modal detail proyek.
      modal: {
        closeLabel: "Tutup detail proyek",
        descriptionTitle: "Tentang Proyek",
        highlightsTitle: "Fitur Utama",
        techStackTitle: "Tech Stack",
        liveDemoLabel: "Live Demo",
        sourceCodeLabel: "Source Code",
      },
      // EDIT DI SINI: Daftar proyek. Kategori tab filter dibuat OTOMATIS dari field `category`.
      items: [
        {
          id: "project-01",
          title: "Bersihin Rumah",
          category: "[Kategori A]",
          summary: "Game edukasi sederhana tentang pilah sampah",
          description:
            "Game ini dibuat untuk mengedukasi siswa-siswa SD terkait pentingnya memilah sampah di lingkup rumah.",
          highlights: ["3D Gameplay", "Fitur Buku Edukasi", "Fun"],
          techStack: ["Unity 5", "Blender 3D", "Figma"],
          thumbnail: { src: SHARED.projectImages.project01, alt: "[Pratinjau Proyek 01]" },
          color: "sky",
          liveDemoUrl: SHARED.projectLinks.project01.demo,
          sourceCodeUrl: SHARED.projectLinks.project01.source,
        },
        {
          id: "project-02",
          title: "Nasi Kotak Jumat Berkah",
          category: "[Kategori B]",
          summary: "Game Edukasi tentang kepedulian sosial",
          description:
            "Game ini adalah game edukasi dengan tema kepedulian sosial di lingkungan desa kita",
          highlights: ["3D Gameplay", "Edukasi Sosial"],
          techStack: ["Unity 5", "Blender 3D", "Figma"],
          thumbnail: { src: SHARED.projectImages.project02, alt: "[Pratinjau Proyek 02]" },
          color: "pink",
          liveDemoUrl: SHARED.projectLinks.project02.demo,
          sourceCodeUrl: SHARED.projectLinks.project02.source,
        },
        {
          id: "project-03",
          title: "RI-45",
          category: "[Kategori A]",
          summary: "Game simulasi pengelolaan kota",
          description:
            "RI-45 adalah game kasual 2D berbasis kartu yang menempatkan Anda sebagai seorang Walikota baru dengan mandat besar.",
          highlights: ["Card Games", "Simulasi", "Cozy Games"],
          techStack: ["Unity 5", "Figma", "Miro", "C#"],
          thumbnail: { src: SHARED.projectImages.project03, alt: "[Pratinjau Proyek 03]" },
          color: "mint",
          liveDemoUrl: SHARED.projectLinks.project03.demo,
          sourceCodeUrl: SHARED.projectLinks.project03.source,
        },
        {
          id: "project-04",
          title: "Rocco and The Haunted Forest",
          category: "[Kategori A]",
          summary: "Game tower defense horror comedy",
          description:
            "Rocco and the Haunted Forest adalah gim tower defense bergaya seni piksel 2,5D dengan tema horor komedi. Dalam gim ini, pemain berperan sebagai seekor anjing penakut yang bertugas melindungi rumah pemiliknya dari hantu dan monster. Gim ini berlatar di sebuah hutan lebat yang dipenuhi pepohonan rapat.",
          highlights: ["Tower Defense", "2.5D", "Horror Comedy"],
          techStack: ["Unity 5", "Figma", "Miro", "C#"],
          thumbnail: { src: SHARED.projectImages.project04, alt: "[Pratinjau Proyek 04]" },
          color: "mint",
          liveDemoUrl: SHARED.projectLinks.project04.demo,
          sourceCodeUrl: SHARED.projectLinks.project04.source,
        },
        {
          id: "project-05",
          title: "Crazy Doctor",
          category: "[Kategori A]",
          summary: "Game endless runner",
          description:
            "Ini adalah gim endless runner yang menyertakan berbagai gim mini yang harus Anda selesaikan. Selamatkan nyawa pasien dengan menuntaskan gim-gim mini tersebut.",
          highlights: ["2D Platformer", "Mini Games", "Endless Runner"],
          techStack: ["Unity 5", "Figma", "Miro", "C#"],
          thumbnail: { src: SHARED.projectImages.project05, alt: "[Pratinjau Proyek 05]" },
          color: "mint",
          liveDemoUrl: SHARED.projectLinks.project05.demo,
          sourceCodeUrl: SHARED.projectLinks.project05.source,
        },
        {
          id: "project-06",
          title: "KOMOGOS",
          category: "[Kategori A]",
          summary: "Game Co-Op 2D",
          description:
            "RI-45 adalah game kasual 2D berbasis kartu yang menempatkan Anda sebagai seorang Walikota baru dengan mandat besar.",
          highlights: ["2D Platformer", "Co-Op", "Puzzle"],
          techStack: ["Unity 5", "Figma", "Miro", "C#"],
          thumbnail: { src: SHARED.projectImages.project06, alt: "[Pratinjau Proyek 06]" },
          color: "mint",
          liveDemoUrl: SHARED.projectLinks.project06.demo,
          sourceCodeUrl: SHARED.projectLinks.project06.source,
        },
      ],
    },

    experience: {
      heading: {
        eyebrow: "Pengalaman",
        title: "Pengalaman Selama Berkuliah",
        subtitle: "Ini adalah pengalaman saya selama berkuliah",
      },
      // EDIT DI SINI: Item linimasa (urutkan dari yang terbaru).
      items: [
        {
          role: "D4 Teknologi Game",
          organization: "Politeknik Elektronika Negeri Surabaya",
          period: "2024 — 2028 (Expected)",
          typeLabel: "Pendidikan",
          icon: "graduation-cap",
          color: "sky",
          points: ["Juara 1 HOLOGY 8.0 Gamedev Competition", "Juara 2 ICONLAB Gamedev Competition", "Juara 2 IT-CAS Gamedev Competition", "Juara 3 MAGE XII Gamedev Competition", "Juara Kategori KMIPN VII Gamedev Competition"],
        },
        {
          role: "Game Designer",
          organization: "Shireishi Studio, Kota Malang",
          period: "Oktober 2023 — April 2024",
          typeLabel: "Magang",
          icon: "briefcase",
          color: "sun",
          points: ["Membuat Desain Level di Game HOW TO DIE", "Belajar dasar-dasar game design", "Membuat riset decosntruct dan analisis"],
        },
        {
          role: "Student Internship",
          organization: "National Formosa University, Taiwan",
          period: "September 2024 — Januari 2027",
          typeLabel: "Magang",
          icon: "rocket",
          color: "pink",
          points: ["Belajar matakuliah multimedia dan riset", "Membuat game edukasi untuk riset tentang pilah sampah"],
        },
        {
          role: "Ketua Bidang Data dan Informasi",
          organization: "PC KMHDI Surabaya",
          period: "2025 — 2027",
          typeLabel: "Organisasi",
          icon: "users",
          color: "mint",
          points: ["Mengelola sosial media organisasi", "Menjadi tim dokumentasi di setiap acara organisasi"],
        },
        {
          role: "Ketua Bidang Hipster",
          organization: "UKM Software Development PENS",
          period: "2025 — 2026",
          typeLabel: "Organisasi",  
          icon: "monitor",
          color: "grape",
          points: ["Menyiapkan materi dan pembelajaran berkaitan dengan UI/UX","Menjadi pemateri tentang UI/UX"],
        },
      ],
    },

    certifications: {
      heading: {
        eyebrow: "Sertifikat Pengalaman",
        title: "Beberapa Sertifikat Pengalaman Saya",
        subtitle: "Sertifikat Lomba",
      },
      // EDIT DI SINI: Teks tombol kredensial.
      viewCredentialLabel: "Lihat Kredensial",
      // EDIT DI SINI: Daftar sertifikasi.
      items: [
        {
          title: "Juara 1 HOLOGY 8.0 Gamedev Competition",
          issuer: "Fakultas Ilmu Komputer, Universitas Brawijaya",
          year: "2025",
          credentialUrl: SHARED.credentialLinks.cert01,
          icon: "award",
          color: "sun",
        },
        {
          title: "Juara 1 Diklat Kewirausahaan KMHDI",
          issuer: "Lembaga Ekonomi Kreatif, PP KMHDI",
          year: "2025",
          credentialUrl: SHARED.credentialLinks.cert02,
          icon: "trophy",
          color: "grape",
        },
        {
          title: "Juara Kategori KMIPN VII",
          issuer: "Politeknik Negeri Padang",
          year: "2025",
          credentialUrl: SHARED.credentialLinks.cert03,
          icon: "star",
          color: "tangerine",
        },
      ],
    },

    services: {
      heading: {
        eyebrow: "Layanan",
        title: "Layanan Saya",
        subtitle: "Jasa yang saya tawarkan!",
      },
      // EDIT DI SINI: Judul kecil di atas daftar deliverables.
      deliverablesTitle: "Yang Anda dapatkan",
      // EDIT DI SINI: Daftar layanan.
      items: [
        {
          title: "Developing Game",
          description: "Saya bisa membuatkan anda game!",
          icon: "palette",
          color: "pink",
          deliverables: ["Prototype Game", "Game Design", "Playable Game"],
        },
      ],
    },

    contact: {
      heading: {
        eyebrow: "Kontak",
        title: "Kontak Saya untuk Kerjasama!",
        subtitle: "Mari cari peluang bersama!",
      },
      email: SHARED.email,
      // EDIT DI SINI: Teks kecil di atas alamat email.
      emailCaption: "Email saya",
      // EDIT DI SINI: Label tombol.
      copyEmailLabel: "Salin Email",
      copiedLabel: "Tersalin!",
      sendEmailLabel: "Kirim Email",
      // EDIT DI SINI: Pesan notifikasi toast.
      toastCopied: "Email berhasil disalin ke clipboard ✨",
      toastCopyFailed: "Gagal menyalin. Silakan salin email secara manual.",
      // EDIT DI SINI: Judul kecil di atas tombol media sosial.
      socialTitle: "Temukan saya di",
      // EDIT DI SINI: Tombol media sosial / kontak (tambah atau hapus sesuai kebutuhan).
      socials: [
        { label: "GitHub", url: SHARED.socialLinks.github, icon: "code" },
        { label: "LinkedIn", url: SHARED.socialLinks.linkedin, icon: "briefcase" },
        { label: "Instagram", url: SHARED.socialLinks.instagram, icon: "camera" },
        { label: "WhatsApp", url: SHARED.socialLinks.whatsapp, icon: "message-circle" },
        { label: "Website", url: SHARED.socialLinks.website, icon: "globe" },
      ],
    },

    footer: {
      // EDIT DI SINI: Teks hak cipta & tagline footer.
      copyright: `© 2026 ${SHARED.name}. Hak cipta dilindungi.`,
      tagline: "Dibuat dengan ☕ dan banyak rasa penasaran.",
      // EDIT DI SINI: Tautan ikon di footer. Tambah item lain dengan format yang sama.
      linksLabel: "Tautan lainnya",
      links: [{ label: "itch.io", url: SHARED.socialLinks.itch, icon: "gamepad" }],
      scrollToTopLabel: "Kembali ke atas",
    },
  },

  /* ==========================================================================
   *  ENGLISH
   * ======================================================================== */
  en: {
    meta: {
      // EDIT DI SINI: Judul tab browser versi English.
      title: `${SHARED.name} — Game Designer`,
      // EDIT DI SINI: Deskripsi SEO versi English.
      description:
        "Portfolio of Nyoman Bayu Surapati, a Game Technology student at PENS focusing on game design and level design.",
    },

    navbar: {
      brand: "Nyoman's Portfolio",
      links: [
        { label: "About", targetId: "about" },
        { label: "Skills", targetId: "skills" },
        { label: "Projects", targetId: "projects" },
        { label: "Experience", targetId: "experience" },
        { label: "Certificates", targetId: "certifications" },
        { label: "Services", targetId: "services" },
        { label: "Contact", targetId: "contact" },
      ],
      languageOptions: [
        { code: "id", label: "ID" },
        { code: "en", label: "EN" },
      ],
      languageSwitcherLabel: "Choose language",
      openMenuLabel: "Open menu",
      closeMenuLabel: "Close menu",
    },

    hero: {
      greetingBadge: "👋 Hi, I'm Bayu Surapati",
      statusBadge: "Open to Internships",
      headline: {
        before: "A Game Designer",
        highlight: "ready to",
        after: "learn new things",
      },
      intro: "I'm Bayu Surapati, a D4 Game Technology student at PENS.",
      primaryCta: "View Projects",
      secondaryCta: "Contact Me",
      avatar: { src: SHARED.avatar, alt: "Photo of Nyoman Bayu Surapati at the Department of Multimedia Design, National Formosa University" },
      floatingBadges: [
        { label: "Game Design", icon: "sparkles", color: "pink" },
        { label: "Level Design", icon: "code", color: "sky" },
        { label: "3D Generalist", icon: "palette", color: "mint" },
      ],
      dragHint: "Try dragging the stickers!",
    },

    about: {
      heading: {
        eyebrow: "About Me",
        title: "Designing play experiences, from levels to systems",
        subtitle: "Game Technology student at PENS with experience as a Game Designer intern.",
      },
      paragraphs: [
        "My name is Nyoman Bayu Surapati. I am currently studying at the Surabaya State Electronics Polytechnic, taking the Game Technology study program.",
        "I have expertise in the fields of Public Speaking and Game Development, and I am able to build solid teams and collaborations.",
      ],
      highlights: [
        { value: "Skilled", label: "in Game Design", icon: "puzzle", color: "sun" },
        { value: "Hobby", label: "Playing games", icon: "gamepad", color: "pink" },
        { value: "D4", label: "Game Technology, PENS", icon: "graduation-cap", color: "sky" },
      ],
    },

    skills: {
      heading: {
        eyebrow: "Skills",
        title: "Tools & skills I work with",
        subtitle: "From shaping concepts and design documents to building levels directly in the engine.",
      },
      categories: [
        {
          name: "Game Design",
          icon: "puzzle",
          color: "pink",
          items: [
            { name: "Miro", icon: "lightbulb" },
            { name: "Figma", icon: "pen-tool" },
            { name: "Notion", icon: "book-open" },
          ],
        },
        {
          name: "Programming",
          icon: "code",
          color: "sky",
          items: [
            { name: "C#", icon: "terminal" },
            { name: "C++", icon: "cpu" },
          ],
        },
        {
          name: "Level Design",
          icon: "gamepad",
          color: "mint",
          items: [
            { name: "Unity", icon: "layers" },
            { name: "Unreal Engine", icon: "monitor" },
          ],
        },
        {
          name: "3D Generalist",
          icon: "box",
          color: "tangerine",
          items: [{ name: "Blender 3D", icon: "brush" }],
        },
      ],
    },

    projects: {
      heading: {
        eyebrow: "Projects",
        title: "Game Dev Projects",
        subtitle: "All of my game projects",
      },
      allCategoryLabel: "All",
      filterLabel: "Filter project categories",
      viewDetailsLabel: "View details",
      modal: {
        closeLabel: "Close project details",
        descriptionTitle: "About the Project",
        highlightsTitle: "Key Features",
        techStackTitle: "Tech Stack",
        liveDemoLabel: "Live Demo",
        sourceCodeLabel: "Source Code",
      },
      items: [
        {
          id: "project-01",
          title: "Bersihin Rumah",
          category: "[Category A]",
          summary: "A simple educational game about sorting waste",
          description:
            "This game was made to teach elementary school students why it is important to sort waste at home.",
          highlights: ["3D Gameplay", "Educational Book Feature", "Fun"],
          techStack: ["Unity 5", "Blender 3D", "Figma"],
          thumbnail: { src: SHARED.projectImages.project01, alt: "Bersihin Rumah preview" },
          color: "sky",
          liveDemoUrl: SHARED.projectLinks.project01.demo,
          sourceCodeUrl: SHARED.projectLinks.project01.source,
        },
        {
          id: "project-02",
          title: "Nasi Kotak Jumat Berkah",
          category: "[Category B]",
          summary: "An educational game about social care",
          description: "An educational game themed around social care within our village community.",
          highlights: ["3D Gameplay", "Social Education"],
          techStack: ["Unity 5", "Blender 3D", "Figma"],
          thumbnail: { src: SHARED.projectImages.project02, alt: "Nasi Kotak Jumat Berkah preview" },
          color: "pink",
          liveDemoUrl: SHARED.projectLinks.project02.demo,
          sourceCodeUrl: SHARED.projectLinks.project02.source,
        },
        {
          id: "project-03",
          title: "RI-45",
          category: "[Category A]",
          summary: "A city management simulation game",
          description:
            "RI-45 is a casual 2D card-based game that puts you in the role of a newly appointed Mayor with a big mandate.",
          highlights: ["Card Game", "Simulation", "Cozy Game"],
          techStack: ["Unity 5", "Figma", "Miro", "C#"],
          thumbnail: { src: SHARED.projectImages.project03, alt: "RI-45 preview" },
          color: "mint",
          liveDemoUrl: SHARED.projectLinks.project03.demo,
          sourceCodeUrl: SHARED.projectLinks.project03.source,
        },
        {
          id: "project-04",
          title: "Rocco and The Haunted Forest",
          category: "[Kategori A]",
          summary: "Game tower defense horror comedy",
          description:
            "Rocco and the Haunted Forest is a 2.5D pixel art tower defense game with a horror comedy theme. In this game, players play as a timid dog, tasked with protecting the owner's house from ghosts and monsters. The game is set in a dense forest filled with dense trees.",
          highlights: ["Tower Defense", "2.5D", "Horror Comedy"],
          techStack: ["Unity 5", "Figma", "Miro", "C#"],
          thumbnail: { src: SHARED.projectImages.project04, alt: "[Pratinjau Proyek 04]" },
          color: "mint",
          liveDemoUrl: SHARED.projectLinks.project04.demo,
          sourceCodeUrl: SHARED.projectLinks.project04.source,
        },
        {
          id: "project-05",
          title: "Crazy Doctor",
          category: "[Kategori A]",
          summary: "Game endless runner",
          description:
            "This is a endless runner game that have a mini games you need to completed. Save the patient's life by doing the mini games.",
          highlights: ["2D Platformer", "Mini Games", "Endless Runner"],
          techStack: ["Unity 5", "Figma", "Miro", "C#"],
          thumbnail: { src: SHARED.projectImages.project05, alt: "[Pratinjau Proyek 05]" },
          color: "mint",
          liveDemoUrl: SHARED.projectLinks.project05.demo,
          sourceCodeUrl: SHARED.projectLinks.project05.source,
        },
        {
          id: "project-06",
          title: "KOMOGOS",
          category: "[Kategori A]",
          summary: "Game Co-Op 2D",
          description:
            "RI-45 adalah game kasual 2D berbasis kartu yang menempatkan Anda sebagai seorang Walikota baru dengan mandat besar.",
          highlights: ["2D Platformer", "Co-Op", "Puzzle"],
          techStack: ["Unity 5", "Figma", "Miro", "C#"],
          thumbnail: { src: SHARED.projectImages.project06, alt: "[Pratinjau Proyek 06]" },
          color: "mint",
          liveDemoUrl: SHARED.projectLinks.project06.demo,
          sourceCodeUrl: SHARED.projectLinks.project06.source,
        },
      ],
    },

    experience: {
      heading: {
        eyebrow: "Experience",
        title: "Experience During My Studies",
        subtitle: "The experience I have gained throughout my studies",
      },
      items: [
        {
          role: "D4 Game Technology",
          organization: "Politeknik Elektronika Negeri Surabaya",
          period: "2024 — 2028 (Expected)",
          typeLabel: "Education",
          icon: "graduation-cap",
          color: "sky",
          points: [
            "1st Place, HOLOGY 8.0 Game Dev Competition",
            "2nd Place, ICONLAB Game Dev Competition",
            "2nd Place, IT-CAS Game Dev Competition",
            "3rd Place, MAGE XII Game Dev Competition",
            "Category Winner, KMIPN VII Game Dev Competition",
          ],
        },
        {
          role: "Game Designer",
          organization: "Shireishi Studio, Malang",
          period: "October 2023 — April 2024",
          typeLabel: "Internship",
          icon: "briefcase",
          color: "sun",
          points: [
            "Designed levels for the game HOW TO DIE",
            "Learned the fundamentals of game design",
            "Wrote deconstruction research and analysis",
          ],
        },
        {
          role: "Student Internship",
          organization: "National Formosa University, Taiwan",
          period: "September 2024 — January 2027",
          typeLabel: "Internship",
          icon: "rocket",
          color: "pink",
          points: [
            "Took courses in multimedia and research",
            "Developed an educational waste-sorting game for research",
          ],
        },
        {
          role: "Head of Data and Information Division",
          organization: "PC KMHDI Surabaya",
          period: "2025 — 2027",
          typeLabel: "Organization",
          icon: "users",
          color: "mint",
          points: [
            "Managed the organization's social media",
            "Served on the documentation team at every organization event",
          ],
        },
        {
          role: "Head of Hipster Division",
          organization: "UKM Software Development PENS",
          period: "2025 — 2026",
          typeLabel: "Organisasi",  
          icon: "monitor",
          color: "grape",
          points: ["Prepare material course about UI/UX","Become a speaker about UI/UX Course"],
        },
      ],
    },

    certifications: {
      heading: {
        eyebrow: "Certificates",
        title: "Some of My Certificates",
        subtitle: "Competition certificates",
      },
      viewCredentialLabel: "View Credential",
      items: [
        {
          title: "1st Place, HOLOGY 8.0 Game Dev Competition",
          issuer: "Faculty of Computer Science, Universitas Brawijaya",
          year: "2025",
          credentialUrl: SHARED.credentialLinks.cert01,
          icon: "award",
          color: "sun",
        },
        {
          title: "1st Place, KMHDI Entrepreneurship Training",
          issuer: "Lembaga Ekonomi Kreatif, PP KMHDI",
          year: "2025",
          credentialUrl: SHARED.credentialLinks.cert02,
          icon: "trophy",
          color: "grape",
        },
        {
          title: "Category Winner, KMIPN VII",
          issuer: "Politeknik Negeri Padang",
          year: "2025",
          credentialUrl: SHARED.credentialLinks.cert03,
          icon: "star",
          color: "tangerine",
        },
      ],
    },

    services: {
      heading: {
        eyebrow: "Services",
        title: "My Services",
        subtitle: "Services I offer!",
      },
      deliverablesTitle: "What you get",
      items: [
        {
          title: "Game Development",
          description: "I can build a game for you!",
          icon: "palette",
          color: "pink",
          deliverables: ["Game Prototype", "Game Design", "Playable Game"],
        },
      ],
    },

    contact: {
      heading: {
        eyebrow: "Contact",
        title: "Contact Me to Collaborate!",
        subtitle: "Let's explore opportunities together!",
      },
      email: SHARED.email,
      emailCaption: "My email",
      copyEmailLabel: "Copy Email",
      copiedLabel: "Copied!",
      sendEmailLabel: "Send Email",
      toastCopied: "Email copied to clipboard ✨",
      toastCopyFailed: "Couldn't copy. Please copy the email manually.",
      socialTitle: "Find me on",
      socials: [
        { label: "GitHub", url: SHARED.socialLinks.github, icon: "code" },
        { label: "LinkedIn", url: SHARED.socialLinks.linkedin, icon: "briefcase" },
        { label: "Instagram", url: SHARED.socialLinks.instagram, icon: "camera" },
        { label: "WhatsApp", url: SHARED.socialLinks.whatsapp, icon: "message-circle" },
        { label: "Website", url: SHARED.socialLinks.website, icon: "globe" },
      ],
    },

    footer: {
      copyright: `© 2026 ${SHARED.name}. All rights reserved.`,
      tagline: "Made with ☕ and lots of curiosity.",
      linksLabel: "More links",
      links: [{ label: "itch.io", url: SHARED.socialLinks.itch, icon: "gamepad" }],
      scrollToTopLabel: "Back to top",
    },
  },
};
