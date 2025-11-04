import { TreatmentOption, Product, ToxicityLevel } from "@/lib/types";

export const treatmentOptions: TreatmentOption[] = [
  {
    id: "neem-oil",
    name: "Neem Oil Spray",
    description: "Natural insecticide and fungicide",
    type: "natural",
    steps: [
      "Mix 1 tsp neem oil with 1 quart warm water",
      "Add a few drops of dish soap as emulsifier",
      "Spray on affected areas",
      "Repeat every 7-10 days",
    ],
    products: [
      {
        id: "neem-oil-1",
        name: "100% Cold Pressed Neem Oil",
        genericName: "Neem oil",
        category: "pesticide",
        toxicity: "caution" as ToxicityLevel,
        petSafe: true,
        priceRange: "low",
      },
    ],
    toxicity: "caution",
    effectiveness: "high",
  },
  {
    id: "baking-soda",
    name: "Baking Soda Fungicide",
    description: "Home remedy for powdery mildew",
    type: "home-remedy",
    steps: [
      "Mix 1 tbsp baking soda with 1 gallon water",
      "Add 1 tsp liquid soap",
      "Spray on affected leaves",
      "Apply weekly until resolved",
    ],
    toxicity: "safe",
    effectiveness: "medium",
  },
  {
    id: "hydrogen-peroxide",
    name: "Hydrogen Peroxide Solution",
    description: "Antifungal treatment for root rot",
    type: "home-remedy",
    steps: [
      "Mix 1 part 3% hydrogen peroxide with 2 parts water",
      "Water plant with solution",
      "Allow soil to dry between treatments",
    ],
    toxicity: "caution",
    effectiveness: "high",
  },
];

export const products: Product[] = [
  {
    id: "neem-oil-1",
    name: "100% Cold Pressed Neem Oil",
    genericName: "Neem oil",
    category: "pesticide",
    toxicity: "caution",
    petSafe: true,
    priceRange: "low",
  },
  {
    id: "copper-fungicide",
    name: "Copper Fungicide",
    genericName: "Copper-based fungicide",
    category: "fungicide",
    toxicity: "toxic",
    petSafe: false,
    priceRange: "medium",
  },
];

export function getTreatmentOptions(diagnosis: string): TreatmentOption[] {
  // Match treatments to diagnosis types
  const lowerDiagnosis = diagnosis.toLowerCase();
  
  if (lowerDiagnosis.includes("fungal") || lowerDiagnosis.includes("mildew")) {
    return [treatmentOptions[1], treatmentOptions[0]]; // Baking soda, neem
  }
  if (lowerDiagnosis.includes("pest")) {
    return [treatmentOptions[0]]; // Neem oil
  }
  if (lowerDiagnosis.includes("rot")) {
    return [treatmentOptions[2]]; // Hydrogen peroxide
  }
  
  return treatmentOptions;
}

