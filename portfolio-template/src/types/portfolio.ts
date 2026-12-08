/**
 * Definisi tipe untuk seluruh konten portofolio.
 * File ini menjaga agar `src/data/portfolioData.ts` selalu konsisten
 * antara versi Bahasa Indonesia (`id`) dan English (`en`).
 */

/** Kode bahasa yang didukung. */
export type Locale = "id" | "en";

/** ID section yang dipakai untuk navigasi smooth-scroll (atribut `id` di HTML). */
export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "certifications"
  | "services"
  | "contact";

/** Warna aksen yang tersedia di sistem desain (lihat `src/app/globals.css`). */
export type AccentColor = "sun" | "pink" | "sky" | "mint" | "tangerine" | "grape";

/** Nama ikon yang bisa dipakai di konfigurasi (dipetakan ke Lucide di `src/lib/icons.ts`). */
export type IconName =
  | "award"
  | "book-open"
  | "box"
  | "briefcase"
  | "brush"
  | "camera"
  | "code"
  | "cpu"
  | "database"
  | "gamepad"
  | "globe"
  | "graduation-cap"
  | "heart"
  | "layers"
  | "lightbulb"
  | "link"
  | "mail"
  | "message-circle"
  | "monitor"
  | "palette"
  | "pen-tool"
  | "puzzle"
  | "rocket"
  | "server"
  | "smartphone"
  | "smile"
  | "sparkles"
  | "star"
  | "target"
  | "terminal"
  | "trophy"
  | "users"
  | "wrench"
  | "zap";

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface SectionHeading {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface SiteMeta {
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  targetId: SectionId;
}

export interface LanguageOption {
  code: Locale;
  label: string;
}

export interface NavbarContent {
  brand: string;
  links: NavLink[];
  languageOptions: LanguageOption[];
  languageSwitcherLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface FloatingBadge {
  label: string;
  icon: IconName;
  color: AccentColor;
}

export interface HeroHeadline {
  before: string;
  highlight: string;
  after: string;
}

export interface HeroContent {
  greetingBadge: string;
  statusBadge: string;
  headline: HeroHeadline;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
  avatar: ImageAsset;
  floatingBadges: FloatingBadge[];
  dragHint: string;
}

export interface HighlightCard {
  value: string;
  label: string;
  icon: IconName;
  color: AccentColor;
}

export interface AboutContent {
  heading: SectionHeading;
  paragraphs: string[];
  highlights: HighlightCard[];
}

export interface SkillItem {
  name: string;
  icon: IconName;
}

export interface SkillCategory {
  name: string;
  icon: IconName;
  color: AccentColor;
  items: SkillItem[];
}

export interface SkillsContent {
  heading: SectionHeading;
  categories: SkillCategory[];
}

export interface Project {
  /** ID unik & sama di kedua bahasa (dipakai agar modal tetap terbuka saat ganti bahasa). */
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  techStack: string[];
  thumbnail: ImageAsset;
  color: AccentColor;
  /** Kosongkan ("") untuk menyembunyikan tombol Live Demo. */
  liveDemoUrl: string;
  /** Kosongkan ("") untuk menyembunyikan tombol Source Code. */
  sourceCodeUrl: string;
}

export interface ProjectModalLabels {
  closeLabel: string;
  descriptionTitle: string;
  highlightsTitle: string;
  techStackTitle: string;
  liveDemoLabel: string;
  sourceCodeLabel: string;
}

export interface ProjectsContent {
  heading: SectionHeading;
  allCategoryLabel: string;
  filterLabel: string;
  viewDetailsLabel: string;
  modal: ProjectModalLabels;
  items: Project[];
}

export interface TimelineItem {
  role: string;
  organization: string;
  period: string;
  typeLabel: string;
  icon: IconName;
  color: AccentColor;
  points: string[];
}

export interface ExperienceContent {
  heading: SectionHeading;
  items: TimelineItem[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  credentialUrl: string;
  icon: IconName;
  color: AccentColor;
}

export interface CertificationsContent {
  heading: SectionHeading;
  viewCredentialLabel: string;
  items: Certification[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: IconName;
  color: AccentColor;
  deliverables: string[];
}

export interface ServicesContent {
  heading: SectionHeading;
  deliverablesTitle: string;
  items: ServiceItem[];
}

export interface SocialLink {
  label: string;
  url: string;
  icon: IconName;
}

export interface ContactContent {
  heading: SectionHeading;
  email: string;
  emailCaption: string;
  copyEmailLabel: string;
  copiedLabel: string;
  sendEmailLabel: string;
  toastCopied: string;
  toastCopyFailed: string;
  socialTitle: string;
  socials: SocialLink[];
}

export interface FooterContent {
  copyright: string;
  tagline: string;
  /** Label aksesibilitas untuk grup tautan di footer. */
  linksLabel: string;
  /** Tautan ikon di footer (mis. itch.io). Kosongkan array `[]` untuk menyembunyikan. */
  links: SocialLink[];
  scrollToTopLabel: string;
}

/** Skema lengkap konten untuk SATU bahasa. */
export interface PortfolioContent {
  meta: SiteMeta;
  navbar: NavbarContent;
  hero: HeroContent;
  about: AboutContent;
  skills: SkillsContent;
  projects: ProjectsContent;
  experience: ExperienceContent;
  certifications: CertificationsContent;
  services: ServicesContent;
  contact: ContactContent;
  footer: FooterContent;
}

/** Data portofolio untuk semua bahasa — skema `id` dan `en` WAJIB identik. */
export type PortfolioData = Record<Locale, PortfolioContent>;
