import * as Location from 'expo-location';
import { UserLocation } from '../types/weather';

const DEFAULT_LOCATION: UserLocation = {
  latitude: -6.9025,
  longitude: 107.6145,
  adm4: '33.74.01.1001',
  label: 'Jakarta Pusat, Indonesia',
};

const ADM4_COORDINATES: Record<string, { lat: number; lon: number; label: string }> = {
  '33.74.01.1001': { lat: -6.2088, lon: 106.8456, label: 'Jakarta Pusat' },
  '33.74.02.1001': { lat: -6.2147, lon: 106.8329, label: 'Jakarta Barat' },
  '33.74.03.1001': { lat: -6.2224, lon: 106.8123, label: 'Jakarta Selatan' },
  '33.74.04.1001': { lat: -6.2297, lon: 106.8342, label: 'Jakarta Timur' },
  '33.74.05.1001': { lat: -6.1925, lon: 106.8833, label: 'Jakarta Utara' },
};

const SEMARANG_ADM4 = '33.74.01.1001';

export async function requestLocationPermission(): Promise<boolean> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === 'granted';
}

export async function getLocationPermissionStatus(): Promise<Location.PermissionStatus> {
  const { status } = await Location.getForegroundPermissionsAsync();
  return status;
}

export async function getCurrentLocation(): Promise<UserLocation | null> {
  const permissionStatus = await getLocationPermissionStatus();
  if (permissionStatus !== 'granted') {
    return null;
  }
  const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High, });
  if (!coords) {
    return null;
  }
  return {
    latitude: coords.latitude,
    longitude: coords.longitude,
  };
}

export function getDefaultLocation(): UserLocation {
  return DEFAULT_LOCATION;
}

export function mapCoordinatesToAdm4(latitude: number, longitude: number): string | null {
  const distances = Object.entries(ADM4_COORDINATES).map(([adm4, coord]) => {
    const distance = Math.sqrt(Math.pow(latitude - coord.lat, 2) + Math.pow(longitude - coord.lon, 2));
    return { adm4, distance, label: coord.label };
  });
  distances.sort((a, b) => a.distance - b.distance);
  const nearest = distances[0];
  return nearest.distance < 1.0 ? nearest.adm4 : SEMARANG_ADM4;
}
