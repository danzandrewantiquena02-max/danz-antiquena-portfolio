export type ProjectCategory =
  | "GIS & Government"
  | "Full-Stack & Web"
  | "Desktop & Native"
  | "AI & Media"
  | "Business Automation"
  | "Mobile Applications"
  | "Personal Projects"
  | "Experimental Projects";

export type ProjectStatus =
  | "Deployed (LGU)"
  | "Completed · Open Source"
  | "In Development"
  | "Planned / Conceptual";

export interface ProjectScreenshot {
  id: string;
  url: string;
  caption: string;
  device: "desktop" | "mobile" | "architecture";
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  solution: string;
  responsibilities: string[];
  coreFeatures: string[];
  developmentProcess: { phase: string; summary: string }[];
  architectureNotes: string;
  challenges: { challenge: string; resolution: string }[];
  outcomes: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  confidential: boolean;
  sortOrder: number;
  year: string;
  role: string;
  clientOrContext: string;
  logoUrl?: string;
  coverImageUrl?: string;
  accentColor: string;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  screenshots: ProjectScreenshot[];
  caseStudy: ProjectCaseStudy;
}

export interface SkillItem {
  name: string;
  context: string;
  relatedProjects?: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  icon: string;
  description: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  period: string;
  location: string;
  current: boolean;
  summary: string;
  responsibilities: string[];
  contributions: string[];
  relatedProjects: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period?: string;
  location?: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface AchievementItem {
  id: string;
  label: string;
  value: string;
  description: string;
  verified: boolean;
}

export interface ServiceCapability {
  id: string;
  title: string;
  icon: string;
  summary: string;
  practicalValue: string;
  deliverables: string[];
}

export interface ProfileData {
  fullName: string;
  monogram: string;
  title: string;
  headlinePrimary: string;
  headlineAccent: string;
  supportingStatement: string;
  availabilityLabel: string;
  availabilityOpen: boolean;
  location: string;
  email: string;
  secondaryEmail?: string;
  githubUrl: string;
  githubUsername: string;
  linkedinUrl: string;
  websiteUrl: string;
  portraitUrl: string;
  resumePdfUrl: string;
  languages: string[];
  targetRoles: string[];
  workArrangements: string[];
}

export interface AboutData {
  narrative: string;
  bio: string;
  currentFocus: string;
  philosophy: string;
  careerInterests: string[];
  technicalInterests: string[];
  values: string[];
}

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  ogImageUrl: string;
  primaryAccent: string;
  secondaryAccent: string;
  defaultTheme: "dark" | "light";
  showAchievementsSection: boolean;
  showCertificationsSection: boolean;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  opportunityType: string;
  subject: string;
  message: string;
  createdAt: string;
  status: "new" | "read" | "replied" | "archived";
  emailDelivered: boolean;
}

export interface PortfolioData {
  profile: ProfileData;
  about: AboutData;
  projects: Project[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  services: ServiceCapability[];
  settings: SiteSettings;
  inquiries: ContactInquiry[];
  updatedAt: string;
}

