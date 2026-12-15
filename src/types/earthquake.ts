export interface Earthquake { Tanggal: string; Jam: string; DateTime: string; Coordinates: string; Lintang: string; Bujur: string; Magnitude: string; Kedalaman: string; Wilayah: string; Potensi?: string; Dirasakan?: string; Shakemap?: string; } export interface EarthquakeApiResponse { Infogempa: { gempa: Earthquake | Earthquake[]; }; } export interface LatestEarthquake { Magnitude: number; Depth: number; Latitude: number; Longitude: number; Location: string; Date: string; Time: string; Tsunami?: string; }

export interface EarthquakeCoordinates {
  latitude: number | null;
  longitude: number | null;
  raw: string | null;
}

export interface EarthquakeData {
  date: string | null;
  time: string | null;
  dateTime: string | null;
  coordinates: EarthquakeCoordinates | null;
  latitudeText: string | null;
  longitudeText: string | null;
  magnitude: number | null;
  depthText: string | null;
  depthKm: number | null;
  region: string | null;
  potential: string | null;
  felt: string | null;
  shakemapUrl: string | null;
}
