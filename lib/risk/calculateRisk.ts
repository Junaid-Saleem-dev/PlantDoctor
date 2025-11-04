import { PlantRisk, RiskLevel, Plant } from "@/lib/types";
import { getWeatherData, getCurrentSeason } from "./weatherService";

export async function calculatePlantRisk(
  plant: Plant,
  lightHours?: number
): Promise<PlantRisk> {
  const weather = await getWeatherData();
  const season = getCurrentSeason();
  
  // Calculate risk factors (0-100 each)
  const weatherRisk = calculateWeatherRisk(weather, season);
  const lightRisk = calculateLightRisk(lightHours, plant.sunlight);
  const seasonRisk = calculateSeasonRisk(season, plant);
  const historyRisk = calculateHistoryRisk(plant);
  
  // Weighted average
  const totalRisk =
    weatherRisk * 0.3 +
    lightRisk * 0.25 +
    seasonRisk * 0.25 +
    historyRisk * 0.2;
  
  // Determine risk level
  let level: RiskLevel = "low";
  if (totalRisk >= 70) level = "high";
  else if (totalRisk >= 40) level = "medium";
  
  // Predict likely issues
  const predictedIssues = predictIssues(weather, season, plant, totalRisk);
  
  return {
    plantId: plant.id,
    level,
    score: Math.round(totalRisk),
    factors: {
      weather: Math.round(weatherRisk),
      light: Math.round(lightRisk),
      seasonality: Math.round(seasonRisk),
      history: Math.round(historyRisk),
    },
    predictedIssues,
    lastCalculated: new Date().toISOString(),
  };
}

function calculateWeatherRisk(
  weather: { temperature: number; humidity: number; precipitation: number } | null,
  season: string
): number {
  if (!weather) return 30; // Default moderate risk
  
  let risk = 0;
  
  // Temperature risk
  if (weather.temperature > 30 || weather.temperature < 10) risk += 30;
  else if (weather.temperature > 25 || weather.temperature < 15) risk += 15;
  
  // Humidity risk (too high = fungal risk, too low = dehydration)
  if (weather.humidity > 80) risk += 25; // Fungal risk
  else if (weather.humidity < 30) risk += 20; // Dehydration risk
  
  // Precipitation risk
  if (weather.precipitation > 10) risk += 20; // Overwatering risk
  
  return Math.min(risk, 100);
}

function calculateLightRisk(lightHours: number | undefined, plantSunlight: number): number {
  if (lightHours === undefined) return 30; // Unknown = moderate risk
  
  const idealHours = (plantSunlight / 100) * 12; // Assume 12h max ideal
  const diff = Math.abs(lightHours - idealHours);
  
  if (diff > 4) return 60;
  if (diff > 2) return 30;
  return 10;
}

function calculateSeasonRisk(season: string, plant: Plant): number {
  // Some plants are more sensitive to seasonal changes
  // This is a simplified calculation
  if (season === "winter" && plant.sunlight > 70) return 40; // High light plants in winter
  if (season === "summer" && plant.hydration < 50) return 50; // Low hydration in summer
  return 20;
}

function calculateHistoryRisk(plant: Plant): number {
  // Higher risk if plant has history of issues
  const recentIssues = plant.history.filter(
    (d) => new Date(d.date).getTime() > Date.now() - 30 * 24 * 3600 * 1000
  );
  
  if (recentIssues.length >= 3) return 70;
  if (recentIssues.length >= 2) return 50;
  if (recentIssues.length >= 1) return 30;
  return 10;
}

function predictIssues(
  weather: { temperature: number; humidity: number; precipitation: number } | null,
  season: string,
  plant: Plant,
  totalRisk: number
): string[] {
  const issues: string[] = [];
  
  if (!weather) return ["Unknown conditions"];
  
  if (weather.humidity > 80) issues.push("Powdery mildew risk");
  if (weather.humidity < 30) issues.push("Dehydration");
  if (weather.precipitation > 10) issues.push("Overwatering risk");
  if (weather.temperature > 30) issues.push("Heat stress");
  if (weather.temperature < 10) issues.push("Cold damage");
  
  if (totalRisk > 60) {
    issues.push("General plant stress");
  }
  
  return issues.length > 0 ? issues : ["No immediate concerns"];
}

