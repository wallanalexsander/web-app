// ===== Athlete / User =====
export type PlanType = "free" | "starter" | "pro" | "elite";

export interface Athlete {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  coverPhoto: string;
  birthDate: string;
  age: number;
  nationality: string;
  city: string;
  state: string;
  position: string;
  preferredFoot: "Direito" | "Esquerdo" | "Ambidestro";
  height: number; // cm
  weight: number; // kg
  currentClub: string;
  plan: PlanType;
  bio: string;
  instagram: string;
  scoutScore: number;
  gallery: GalleryImage[];
  signature: string | null;
}

export interface GalleryImage {
  id: string;
  url: string;
  order: number;
}

// ===== Arts =====
export type ArtType =
  | "game"
  | "training"
  | "achievement"
  | "birthday"
  | "transfer"
  | "match_day";

export interface ArtTemplate {
  id: string;
  type: ArtType;
  name: string;
  thumbnail: string;
  premium: boolean;
}

export interface Art {
  id: string;
  type: ArtType;
  templateId: string;
  title: string;
  thumbnail: string;
  createdAt: string;
  shared: boolean;
}

// ===== Physical Tests =====
export interface PhysicalTest {
  id: string;
  date: string;
  speed10m: number;
  speed30m: number;
  agility: number;
  jumpHeight: number;
  stamina: number;
  strength: number;
  flexibility: number;
  overall: number;
}

// ===== Training =====
export type TrainingType =
  | "tecnico"
  | "tatico"
  | "fisico"
  | "jogo"
  | "academia";

export interface Training {
  id: string;
  date: string;
  type: TrainingType;
  title: string;
  duration: number; // minutes
  intensity: "baixa" | "media" | "alta";
  notes: string;
}

// ===== Club =====
export interface Club {
  id: string;
  name: string;
  logo: string;
  city: string;
  state: string;
  category: string;
  membersCount: number;
}

// ===== Athlete Site =====
export interface AthleteSite {
  slug: string;
  published: boolean;
  template: "modern" | "classic" | "minimal";
  primaryColor: string;
  showGallery: boolean;
  showStats: boolean;
  showContact: boolean;
  views: number;
}

// ===== Activity Feed =====
export type ActivityType =
  | "art_created"
  | "test_completed"
  | "training_logged"
  | "profile_updated"
  | "site_published"
  | "club_joined";

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  date: string;
}

// ===== Dashboard Stats =====
export interface DashboardStats {
  totalArts: number;
  totalTests: number;
  totalTrainings: number;
  siteViews: number;
  scoutScore: number;
  weeklyTrainingMinutes: number;
}

// ===== Support =====
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// ===== Settings =====
export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  training_reminders: boolean;
  new_features: boolean;
}

// ===== Quick Action =====
export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  href: string;
  premium: boolean;
}

// ===== Plan Details =====
export interface PlanDetails {
  name: string;
  type: PlanType;
  price: number;
  features: string[];
  maxArts: number;
  maxPhotos: number;
  hasSite: boolean;
  hasTests: boolean;
  hasTraining: boolean;
}
