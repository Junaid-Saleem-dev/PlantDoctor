// Weather service for risk calculation
// Uses OpenWeatherMap API (free tier)

export interface WeatherData {
  temperature: number; // Celsius
  humidity: number; // 0-100
  precipitation: number; // mm
  windSpeed: number; // m/s
  timestamp: string;
}

export async function getWeatherData(lat?: number, lon?: number): Promise<WeatherData | null> {
  // For now, return mock data
  // In production, call OpenWeatherMap API
  // const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
  // if (!apiKey) return null;
  
  // Mock weather data
  return {
    temperature: 22,
    humidity: 65,
    precipitation: 0,
    windSpeed: 5,
    timestamp: new Date().toISOString(),
  };
}

export function getCurrentSeason(): "spring" | "summer" | "fall" | "winter" {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "fall";
  return "winter";
}

