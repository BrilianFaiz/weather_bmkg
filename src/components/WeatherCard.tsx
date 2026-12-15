import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WeatherForecast } from '../types/weather';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import { Thermometer, Droplets, Cloud, Wind } from 'lucide-react-native';

interface WeatherCardProps {
  forecast: WeatherForecast | null;
  loading: boolean;
  error: string | null;
}

const DEGREE_CELSIUS = '\u00B0C';

export const WeatherCard: React.FC<WeatherCardProps> = ({ forecast, loading, error }) => {
  if (loading) {
    return (
      <View style={styles.card}>
        <Text style={styles.title}>Cuaca</Text>
        <Text style={styles.loadingText}>Memuat data cuaca...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.card}>
        <Text style={styles.title}>Cuaca</Text>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!forecast) {
    return (
      <View style={styles.card}>
        <Text style={styles.title}>Cuaca</Text>
        <Text style={styles.placeholderText}>Tidak ada data cuaca</Text>
      </View>
    );
  }

  const temperature = forecast.t ?? 0;
  const humidity = forecast.hu ?? 0;
  const windSpeed = forecast.ws ?? 0;
  const description = forecast.weather_desc ?? 'Tidak tersedia';
  const datetime = forecast.local_datetime ?? 'Tidak tersedia';

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Cuaca</Text>
      <View style={styles.temperatureRow}>
        <Thermometer size={32} color={Colors.primary} />
        <Text style={styles.temperature}>
          {temperature}
          {DEGREE_CELSIUS}
        </Text>
      </View>
      <View style={styles.row}>
        <Cloud size={20} color={Colors.secondary} />
        <Text style={styles.description}>{description}</Text>
      </View>
      <View style={styles.row}>
        <Droplets size={20} color={Colors.secondary} />
        <Text style={styles.humidity}>
          Kelembaban: {humidity}
          {'%'}
        </Text>
      </View>
      <View style={styles.row}>
        <Wind size={20} color={Colors.secondary} />
        <Text style={styles.wind}>
          Angin: {windSpeed}
          {' km/h'}
        </Text>
      </View>
      <Text style={styles.timestamp}>Dipublikasikan: {datetime}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  temperatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  temperature: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginLeft: Spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
  },
  humidity: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
  },
  wind: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
  },
  timestamp: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    marginTop: Spacing.md,
    fontStyle: 'italic',
  },
  loadingText: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    fontStyle: 'italic',
  },
  errorText: {
    fontSize: FontSizes.md,
    color: Colors.danger,
    fontStyle: 'italic',
  },
  placeholderText: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    fontStyle: 'italic',
  },
});
