import { WeatherForecast, WeatherApiResponse, WeatherLocation, WeatherForecastItem, WeatherDataResponse, UserLocation } from '../types/weather';

const BMKG_WEATHER_API_BASE = 'https://www.bmkg.go.id/publik/cuaca';

const ADM4_TO_COORDINATES: Record<string, string> = {
  '33.74.01.1001': 'Jakarta Pusat',
  '33.74.02.1001': 'Jakarta Barat',
  '33.74.03.1001': 'Jakarta Selatan',
  '33.74.04.1001': 'Jakarta Timur',
  '33.74.05.1001': 'Jakarta Utara',
};

function normalizeForecast(item: WeatherForecastItem | undefined): WeatherForecast | null {
  if (!item) return null;

  return {
    local_datetime: item.local_datetime ?? '',
    utc_datetime: item.utc_datetime ?? '',
    t: item.t ?? 0,
    hu: item.hu ?? 0,
    weather_desc: item.weather_desc ?? '',
    weather_desc_en: item.weather_desc_en ?? '',
    ws: item.ws ?? 0,
    wd: item.wd ?? '',
    tp: item.tp ?? 0,
    tcc: item.tcc ?? 0,
    vs_text: item.vs_text ?? '',
    image: item.image ?? '',
  };
}

function flattenForecasts(input: unknown): WeatherForecastItem[] {
  const result: WeatherForecastItem[] = [];
  
  if (!input) return result;
  
  const arr = Array.isArray(input) ? input : [input];
  
  for (const item of arr) {
    if (Array.isArray(item)) {
      for (const subItem of item) {
        if (subItem && typeof subItem === 'object' && !Array.isArray(subItem)) {
          result.push(subItem as WeatherForecastItem);
        }
      }
    } else if (item && typeof item === 'object') {
      result.push(item as WeatherForecastItem);
    }
  }
  
  return result;
}

export async function fetchWeatherLocation(adm4: string): Promise<WeatherLocation | null> {
  const url = BMKG_WEATHER_API_BASE + '/' + adm4;
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
      redirect: 'follow',
    });

    clearTimeout(timeoutId);

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    if (!isJson || !response.ok) {
      return null;
    }

    const data: WeatherApiResponse = await response.json();
    
    const location = data.data?.[0]?.lokasi;
    if (location && location.desa) {
      return location;
    }
    
    return { adm4 };
  } catch (error) {
    return null;
  }
}

export async function fetchWeatherByAdm4(adm4: string): Promise<WeatherForecast | null> {
  const url = BMKG_WEATHER_API_BASE + '/' + adm4;
  console.log('fetchWeatherByAdm4: Fetching from URL:', url);
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
      redirect: 'follow',
    });

    clearTimeout(timeoutId);

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    if (!isJson) {
      console.error('Weather API: Invalid content-type, expected JSON, got:', contentType, 'URL:', response.url || url);
      return null;
    }

    if (!response.ok) {
      console.error('Weather API request failed:', response.status, response.statusText, 'URL:', response.url || url);
      return null;
    }

    const rawData = await response.json();
    console.log('fetchWeatherByAdm4: Raw response:', JSON.stringify(rawData, null, 2).substring(0, 1000));

    const data: WeatherApiResponse = rawData;
    
    let forecasts: WeatherForecastItem[] = [];
    
    if (data.data?.[0]?.cuaca) {
      const cuacaArray = data.data[0].cuaca;
      console.log('Found data.data[0].cuaca, type:', Array.isArray(cuacaArray) ? 'array' : typeof cuacaArray);
      
      forecasts = flattenForecasts(cuacaArray);
    }

    if (!forecasts || forecasts.length === 0) {
      console.error('Invalid weather response: no forecast data', 'URL:', response.url || url);
      console.log('Available data keys:', Object.keys(data));
      return null;
    }

    const firstForecast = forecasts[0];
    console.log('First forecast item:', JSON.stringify(firstForecast, null, 2));

    const normalized = normalizeForecast(firstForecast);
    if (!normalized) {
      console.error('Failed to normalize forecast');
      return null;
    }

    return normalized;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorName = error instanceof Error ? error.name : 'Unknown';

    if (error instanceof DOMException && error.name === 'AbortError') {
      console.error('Weather fetch timeout after 10s:', url);
    } else if (errorMessage.toLowerCase().includes('ssl') || errorMessage.toLowerCase().includes('handshake')) {
      console.error('Weather fetch SSL error:', errorMessage, 'URL:', url);
    } else if (error instanceof TypeError) {
      console.error('Weather fetch network error:', errorMessage, 'URL:', url);
    } else {
      console.error('Weather fetch error:', errorName, errorMessage, 'URL:', url);
    }

    return null;
  }
}

export function getLocationLabel(adm4: string): string {
  return ADM4_TO_COORDINATES[adm4] || 'Indonesia';
}
