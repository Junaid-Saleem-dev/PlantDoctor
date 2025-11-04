// ===== Scan & Batch Triage =====
export type ScanMode = "single" | "batch";

export interface BatchScan {
  id: string;
  plantTag?: string; // User-assigned name/tag
  imageUrl: string;
  timestamp: string;
  priority: number; // Calculated: severity + time-to-act
  processed: boolean;
}

export interface TriageItem {
  scanId: string;
  plantTag?: string;
  severity: "low" | "medium" | "high";
  timeToAct: number; // hours
  priority: number; // Calculated from severity + timeToAct
}

export interface ScanContext {
  wateringFrequency?: string; // e.g., "Every 7 days"
  lightHours?: number; // Hours of direct sunlight per day
  recentMove?: boolean;
  symptoms?: string[]; // User-reported symptoms
  environment?: "indoor" | "outdoor" | "greenhouse";
}

// ===== Enhanced Diagnosis =====
export interface VisualCue {
  description: string; // e.g., "Yellowing leaves with brown edges"
  confidence: number; // 0-1
  location?: "leaves" | "stem" | "roots" | "flowers" | "general";
}

export interface AlternativeDiagnosis {
  type: string;
  confidence: number; // 0-1
  reasoning?: string;
}

export interface Diagnosis {
  id: string;
  type: "Pests" | "Overwatering" | "Nutrient Deficiency" | "Fungal" | "Healthy" | string;
  confidence: number; // 0-1
  date: string;
  notes?: string;
  visualCues?: VisualCue[]; // 2-3 visual cues explaining the diagnosis
  alternatives?: AlternativeDiagnosis[]; // Alternative hypotheses
  userCorrected?: boolean; // Whether user provided correction
  userFeedback?: string;
}

// ===== Treatment System =====
export type Constraint = "no-chemicals" | "pet-safe" | "budget" | "no-purchase" | "organic-only";

export interface TreatmentStep {
  id: string;
  day: number; // Day 0, 2, 7, 14, etc.
  title: string;
  description: string;
  duration?: string; // e.g., "5 minutes"
  alternatives?: TreatmentStep[]; // Swappable equivalents
  products?: string[]; // Product IDs if needed
  reminderCreated?: boolean;
}

export interface TreatmentPlan {
  id: string;
  diagnosisId: string;
  plantId: string;
  steps: TreatmentStep[];
  constraints: Constraint[];
  estimatedDuration: number; // days
  createdAt: string;
}

export type ToxicityLevel = "safe" | "caution" | "toxic" | "unknown";

export interface Product {
  id: string;
  name: string;
  genericName: string; // e.g., "Neem oil" instead of brand name
  category: "fungicide" | "pesticide" | "fertilizer" | "soil" | "pot" | "other";
  toxicity: ToxicityLevel;
  petSafe: boolean;
  regionAvailable?: string[]; // ISO country codes
  priceRange?: "low" | "medium" | "high";
  affiliateLink?: never; // Explicitly no affiliate links
}

export interface TreatmentOption {
  id: string;
  name: string;
  description: string;
  type: "home-remedy" | "natural" | "product-based";
  steps: string[];
  products?: Product[];
  toxicity: ToxicityLevel;
  effectiveness: "low" | "medium" | "high";
}

// ===== Risk Guardian =====
export type RiskLevel = "low" | "medium" | "high";

export interface PlantRisk {
  plantId: string;
  level: RiskLevel;
  score: number; // 0-100
  factors: {
    weather: number; // Contribution from weather
    light: number; // Contribution from light exposure
    seasonality: number; // Contribution from season
    history: number; // Contribution from past issues
  };
  predictedIssues: string[]; // e.g., ["Powdery mildew", "Aphids"]
  lastCalculated: string;
}

export interface PreventiveTask {
  id: string;
  plantId: string;
  title: string;
  description: string;
  type: "spray" | "move" | "water" | "fertilize" | "check";
  dueDate: string;
  riskLevel: RiskLevel;
  completed: boolean;
  createdAt: string;
}

// ===== Inventory & Logistics =====
export interface InventoryItem {
  id: string;
  name: string;
  category: "fungicide" | "pesticide" | "fertilizer" | "soil" | "pot" | "tool" | "other";
  quantity: number;
  unit?: string; // e.g., "ml", "kg", "pieces"
  expiryDate?: string;
  lastUsed?: string;
}

export interface ShoppingListItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  treatmentWindow?: string; // When it's needed for a treatment
  priority: "low" | "medium" | "high";
}

export interface ShoppingList {
  id: string;
  items: ShoppingListItem[];
  groupedByWindow: boolean;
  createdAt: string;
}

// ===== Season & Space Planning =====
export interface Placement {
  windowOrientation?: "north" | "south" | "east" | "west";
  distanceFromWindow?: number; // meters
  lightLevel: "low" | "medium" | "high" | "bright-indirect";
  temperature?: "cool" | "moderate" | "warm";
  humidity?: "low" | "moderate" | "high";
}

export interface SeasonalCare {
  season: "spring" | "summer" | "fall" | "winter";
  wateringFrequency: string;
  lightRequirements: string;
  temperatureRange?: string;
  specialNotes?: string;
}

export interface PlantPassport {
  plantId: string;
  idealPlacement: Placement;
  seasonalCare: SeasonalCare[];
  repotWindows: string[]; // ISO dates when repotting is recommended
  dynamicCadence: boolean; // Whether watering cadence auto-adjusts
  lastRepot?: string;
}

// ===== Community Verification =====
export interface CommunityVote {
  id: string;
  diagnosisId: string;
  userId?: string; // Optional for privacy
  vote: "option-a" | "option-b" | "abstain";
  timestamp: string;
}

export interface VoteResult {
  diagnosisId: string;
  optionA: {
    label: string;
    count: number;
    percentage: number;
  };
  optionB: {
    label: string;
    count: number;
    percentage: number;
  };
  totalVotes: number;
  confidence: number; // 0-1, based on vote distribution
}

export interface ContributionBadge {
  userId: string;
  type: "helper" | "expert" | "validator";
  count: number; // Number of contributions
  earnedAt: string;
}

// ===== Enhanced Plant Interface =====
export interface Plant {
  id: string;
  name: string;
  imageUrl: string;
  healthScore: number; // 0-100
  hydration: number; // 0-100
  sunlight: number; // 0-100
  wateringCadenceDays: number;
  nextWatering: string; // e.g., "2 days"
  status: "Healthy" | "Needs Care";
  history: Diagnosis[];
  healthHistory?: Array<{ date: string; value: number }>; // last 30d
  hydrationHistory?: Array<{ date: string; value: number }>; // last 7d
  dynamicCadence?: boolean; // Auto-adjust watering based on weather/light
  passport?: PlantPassport;
  risk?: PlantRisk;
}

// ===== Enhanced Reminder =====
export interface Reminder {
  id: string;
  plantId: string;
  type: "Water" | "Prune" | "Fertilize" | "Spray" | "Check" | "Move";
  dueAt: string; // ISO
  done: boolean;
  treatmentStepId?: string; // If created from treatment composer
  preventive?: boolean; // If from risk guardian
}


