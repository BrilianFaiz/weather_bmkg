import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { WeatherCard } from '../src/components/WeatherCard';
import { LocationHeader } from '../src/components/LocationHeader';
import { Colors, Spacing, FontSizes, BorderRadius } from '../src/constants/theme';
import { UserLocation, WeatherForecast, WeatherLocation } from '../src/types/weather';
import { getDefaultLocation, getCurrentLocation, requestLocationPermission, mapCoordinatesToAdm4 } from '../src/services/locationService';
import { fetchWeatherByAdm4, getLocationLabel, fetchWeatherLocation } from '../src/services/weatherService';

const DEFAULT_ADM4 = '33.74.01.1001';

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
      <View style={styles.content}>
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={handleRefresh}>
              <Text style={styles.retryText}>Coba Lagi</Text>
            </TouchableOpacity>
          </View>
        )}
        <WeatherCard forecast={weather} loading={loading} error={error} />
      </View>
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
