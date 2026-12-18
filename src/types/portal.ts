export type Specialty =
  | "All Specialties"
  | "Cardiology"
  | "Oncology"
  | "Neurology"
  | "Internal Medicine"
  | "Infectious Disease"
  | "AI & Digital Health"
  | "Healthcare Policy";

export type ArticleBadge =
  | "BREAKING"
  | "FDA ALERT"
  | "PHASE III"
  | "PEER-REVIEWED"
  | "GUIDELINE UPDATE";

export interface AuthorProfile {
  name: string;
  credentials: string;
  role: string;
  affiliation: string;
  bio: string;
}

export interface ArticleReference {
  citation: string;
  journal: string;
  doi: string;
}

export interface MedicalArticle {
  id: string;
  title: string;
  deck: string;
  specialty: Exclude<Specialty, "All Specialties">;
  badge?: ArticleBadge;
  sourceTag: string;
  author: AuthorProfile;
  medicallyReviewedBy: {
    name: string;
    credentials: string;
    affiliation: string;
  };
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  image: string;
  imageAlt: string;
  takeaway30Sec: string;
  clinicalImplications: string[];
  bodyParagraphs: string[];
  references: ArticleReference[];
  placement: "hero-lead" | "hero-secondary" | "digest";
}

export interface TickerAlert {
  id: string;
  tag: "FDA ALERT" | "CDC ADVISORY" | "LANCET STUDY" | "CMS RULE" | "NEJM FAST-TRACK";
  isUrgent: boolean;
  text: string;
  articleId: string;
}

export interface MorningRoundItem {
  number: string;
  headline: string;
  summary: string;
  specialty: Exclude<Specialty, "All Specialties">;
  articleId: string;
}

export interface FdaWatchItem {
  id: string;
  agency: "FDA" | "CDC / ACIP" | "ACC / AHA" | "USPSTF";
  status: "APPROVED" | "SAFETY UPDATE" | "GUIDELINE" | "DRAFT REC";
  title: string;
  date: string;
  articleId: string;
}

export interface CaseOption {
  id: string;
  label: string;
  shortTitle: string;
  detail: string;
  votes: number;
  isCorrect: boolean;
}

export interface CaseChallenge {
  id: string;
  weekLabel: string;
  specialty: Exclude<Specialty, "All Specialties">;
  title: string;
  patientVignette: string;
  vitalSigns: { label: string; value: string }[];
  question: string;
  options: CaseOption[];
  explanation: string;
  keyTakeaway: string;
  reference: string;
}

export interface ClinicalBriefing {
  id: string;
  format: "PODCAST" | "VIDEO BRIEFING";
  duration: string;
  title: string;
  speaker: string;
  specialty: Exclude<Specialty, "All Specialties">;
  summary: string;
  keyPoints: string[];
  publishedAt: string;
}

export interface CmeModule {
  id: string;
  title: string;
  specialty: Exclude<Specialty, "All Specialties">;
  credits: string;
  mocEligible: boolean;
  duration: string;
  faculty: string;
  objectives: string[];
  expiresOn: string;
}

export interface MedicalConference {
  id: string;
  acronym: string;
  name: string;
  dates: string;
  location: string;
  specialty: Exclude<Specialty, "All Specialties">;
  highlights: string;
  registrationStatus: string;
}

export interface AdvisoryMember {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  title: string;
  affiliation: string;
  image: string;
  focus: string;
}
