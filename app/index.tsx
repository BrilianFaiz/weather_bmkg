import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { WeatherCard } from '../src/components/WeatherCard';
import { EarthquakeCard } from '../src/components/EarthquakeCard';
import { EarthquakeHistoryCard } from '../src/components/EarthquakeHistoryCard';
import { LocationHeader } from '../src/components/LocationHeader';
import { Colors, Spacing, FontSizes, BorderRadius } from '../src/constants/theme';
import { UserLocation, WeatherForecast, WeatherLocation } from '../src/types/weather';
import { EarthquakeData } from '../src/types/earthquake';
import { getDefaultLocation, getCurrentLocation, requestLocationPermission, mapCoordinatesToAdm4 } from '../src/services/locationService';
import { fetchWeatherByAdm4, getLocationLabel, fetchWeatherLocation } from '../src/services/weatherService';

const DEFAULT_ADM4 = '33.74.01.1001';
const MOCK_EARTHQUAKE: EarthquakeData = {
  date: '15 Des 2026',
  time: '18:51:58 WIB',
  dateTime: '2026-12-15T11:51:58+00:00',
  coordinates: {
    latitude: -0.95,
    longitude: 120.34,
    raw: '-0.95,120.34',
  },
  latitudeText: '0.95 LS',
  longitudeText: '120.34 BT',
  magnitude: 3.0,
  depthText: '5 km',
  depthKm: 5,
  region: 'Pusat gempa berada di laut 68 km Barat Laut Poso',
  potential: 'Gempa ini dirasakan untuk diteruskan pada masyarakat',
  felt: 'II-III Parigi',
  shakemapUrl: 'https://static.bmkg.go.id/20261215185158.mmi.jpg',
};

const createMockHistoricalEarthquake = (
  date: string,
  time: string,
  magnitude: number,
  depthKm: number,
  region: string,
): EarthquakeData => ({
  date,
  time,
  dateTime: null,
  coordinates: null,
  latitudeText: null,
  longitudeText: null,
  magnitude,
  depthText: `${depthKm} km`,
  depthKm,
  region,
  potential: null,
  felt: null,
  shakemapUrl: null,
});

const MOCK_EARTHQUAKE_HISTORY: EarthquakeData[] = [
  createMockHistoricalEarthquake('12 Des 2026', '18:20:37 WIB', 5.4, 10, '111 km Tenggara MELONGUANE-SULUT'),
  createMockHistoricalEarthquake('12 Des 2026', '16:27:48 WIB', 5.5, 178, '169 km BaratLaut PULAUKARATUNG-SULUT'),
  createMockHistoricalEarthquake('11 Des 2026', '23:24:55 WIB', 5.3, 43, '92 km TimurLaut TAHUNA-KEP.SANGIHE-SULUT'),
  createMockHistoricalEarthquake('10 Des 2026', '01:01:21 WIB', 5.3, 10, '87 km Tenggara PACITAN-JATIM'),
  createMockHistoricalEarthquake('09 Des 2026', '18:07:17 WIB', 5.3, 534, '270 km BaratLaut TAHUNA-KEP.SANGIHE-SULUT'),
];

export default function WeatherDashboard() {
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [weather, setWeather] = useState<WeatherForecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    setLoading(true);
    setError(null);
    const permissionGranted = await requestLocationPermission();
    const defaultLoc = getDefaultLocation();
    
    if (permissionGranted) {
      const currentLocation = await getCurrentLocation();
      if (currentLocation) {
        const adm4 = mapCoordinatesToAdm4(currentLocation.latitude, currentLocation.longitude) ?? defaultLoc.adm4 ?? DEFAULT_ADM4;
        const apiLocation = await fetchWeatherLocation(adm4);
        const label = apiLocation?.desa || apiLocation?.kecamatan || apiLocation?.kabupaten || getLocationLabel(adm4) || 'Lokasi';
        setLocation({
          latitude: currentLocation.latitude,
          longitude: currentLocation.longitude,
          adm4,
          label,
        });
        await fetchWeatherData(adm4);
      } else {
        setLocation(defaultLoc);
        await fetchWeatherData(defaultLoc.adm4 ?? DEFAULT_ADM4);
      }
    } else {
      setLocation(defaultLoc);
      await fetchWeatherData(defaultLoc.adm4 ?? DEFAULT_ADM4);
    }
    setLoading(false);
  };

  const fetchWeatherData = async (adm4Code: string) => {
    setError(null);
    if (!adm4Code) {
      setError('ADM4 kode tidak valid');
      return;
    }
    console.log('fetchWeatherData: Fetching for adm4:', adm4Code);
    const forecast = await fetchWeatherByAdm4(adm4Code);
    console.log('fetchWeatherData: Got forecast:', forecast);
    if (forecast) {
      setWeather(forecast);
    } else {
      setError('Gagal memuat data cuaca. Coba lagi nanti.');
    }
  };

  const handleRefresh = () => {
    if (location?.adm4) {
      fetchWeatherData(location.adm4);
    }
  };

  const handleLocationPress = () => {
    Alert.alert(
      'Pilih Lokasi',
      'Anda bisa pilih lokasi manual atau gunakan GPS standar.',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Gunakan GPS', onPress: () => initializeApp() },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Memuat data cuaca...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <LocationHeader
        location={location}
        onPressChangeLocation={handleLocationPress}
        onPressPermission={handleRefresh}
        loading={loadingLocation}
      />
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={handleRefresh}>
              <Text style={styles.retryText}>Coba Lagi</Text>
            </TouchableOpacity>
          </View>
        )}
        <WeatherCard forecast={weather} loading={loading} error={error} />
        <EarthquakeCard earthquake={MOCK_EARTHQUAKE} isMock />
        <EarthquakeHistoryCard earthquakes={MOCK_EARTHQUAKE_HISTORY} isMock />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: Spacing.xl,
  },
  loadingText: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  errorContainer: {
    padding: Spacing.lg,
    alignItems: 'center',
  },
  errorText: {
    fontSize: FontSizes.md,
    color: Colors.danger,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  retryButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  retryText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text.inverted,
  },
});
