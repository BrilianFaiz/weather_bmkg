export const HOT_TEMPERATURE_THRESHOLD = 30;

export type DayPeriod = 'morning' | 'noon' | 'afternoon' | 'night' | 'unknown';

export interface WeatherIndicatorInput {
  temperature: number;
  precipitation: number;
  description: string;
  descriptionEn: string;
  localDatetime: string;
}

export interface WeatherIndicators {
  isRaining: boolean;
  isCloudy: boolean;
  isHot: boolean;
  period: DayPeriod;
  rainLabel: string;
  heatLabel: string;
  periodLabel: string;
}

const RAIN_PATTERNS = ['hujan', 'rain', 'gerimis', 'shower', 'thunderstorm', 'badai'];
const NO_RAIN_PATTERNS = ['tidak hujan', 'no rain'];
const CLOUDY_PATTERNS = ['berawan', 'mostly cloudy', 'cloudy'];

export function isRainingWeather(
  description: string,
  precipitation: number,
  descriptionEn = '',
): boolean {
  const normalizedDescription = description.trim().toLowerCase();
  const normalizedDescriptionEn = descriptionEn.trim().toLowerCase();

  if (NO_RAIN_PATTERNS.some((pattern) => normalizedDescription.includes(pattern))) {
    return false;
  }

  return (
    precipitation > 0 ||
    RAIN_PATTERNS.some(
      (pattern) =>
        normalizedDescription.includes(pattern) || normalizedDescriptionEn.includes(pattern),
    )
  );
}

export function isCloudyWeather(description: string, descriptionEn = ''): boolean {
  const normalizedDescription = description.trim().toLowerCase();
  const normalizedDescriptionEn = descriptionEn.trim().toLowerCase();

  return CLOUDY_PATTERNS.some(
    (pattern) =>
      normalizedDescription.includes(pattern) || normalizedDescriptionEn.includes(pattern),
  );
}

export function isHotTemperature(temperature: number): boolean {
  return temperature >= HOT_TEMPERATURE_THRESHOLD;
}

export function getDayPeriod(localDatetime: string): DayPeriod {
  const hourText = localDatetime.match(/(?:T|\s)(\d{1,2}):\d{2}/)?.[1];

  if (!hourText) {
    return 'unknown';
  }

  const hour = Number(hourText);

  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 15) return 'noon';
  if (hour >= 15 && hour < 18) return 'afternoon';
  return 'night';
}

export function getWeatherIndicators(input: WeatherIndicatorInput): WeatherIndicators {
  const isRaining = isRainingWeather(
    input.description,
    input.precipitation,
    input.descriptionEn,
  );
  const isCloudy = isCloudyWeather(input.description, input.descriptionEn);
  const isHot = isHotTemperature(input.temperature);
  const period = getDayPeriod(input.localDatetime);

  const periodLabels: Record<DayPeriod, string> = {
    morning: 'Pagi',
    noon: 'Siang',
    afternoon: 'Sore',
    night: 'Malam',
    unknown: 'Waktu tidak tersedia',
  };

  return {
    isRaining,
    isCloudy,
    isHot,
    period,
    rainLabel: isRaining ? 'Hujan' : 'Tidak Hujan',
    heatLabel: isHot ? 'Panas' : 'Tidak Panas',
    periodLabel: periodLabels[period],
  };
}
