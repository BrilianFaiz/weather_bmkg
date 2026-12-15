export interface WeatherLocation {
  adm4?: string;
  kabupaten?: string;
  kecamatan?: string;
  desa?: string;
  latitude?: number;
  longitude?: number;
}

export interface WeatherForecastItem {
  local_datetime: string;
  utc_datetime: string;
  t: number;
  hu: number;
  weather_desc: string;
  weather_desc_en: string;
  ws: number;
  wd: string;
  tp: number;
  tcc: number;
  vs_text: string;
  image: string;
}

export interface WeatherForecast {
  local_datetime: string;
  utc_datetime: string;
  t: number;
  hu: number;
  weather_desc: string;
  weather_desc_en: string;
  ws: number;
  wd: string;
  tp: number;
  tcc: number;
  vs_text: string;
  image: string;
}

export interface WeatherApiResponseData {
  lokasi: WeatherLocation;
  cuaca: WeatherForecastItem[];
}

export interface WeatherApiResponse {
  lokasi?: WeatherLocation;
  data?: WeatherApiResponseData[];
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  adm4?: string;
  label?: string;
}

export interface WeatherDataResponse {
  location: WeatherLocation;
  forecasts: WeatherForecast[];
}
