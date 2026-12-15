import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WeatherForecast } from '../types/weather';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import {
  Cloud,
  CloudRain,
  Droplets,
  Moon,
  Sun,
  Sunrise,
  Sunset,
  Thermometer,
  Wind,
} from 'lucide-react-native';
import { DayPeriod, getWeatherIndicators } from '../utils/weatherUtils';
import { WeatherAnimation, WeatherAnimationType } from './WeatherAnimation';

interface WeatherCardProps {
  forecast: WeatherForecast | null;
  loading: boolean;
  error: string | null;
}

const DEGREE_CELSIUS = '\u00B0C';

function getHeroColors(period: DayPeriod, isRaining: boolean) {
  if (isRaining) {
    return { background: '#0369a1', iconBackground: 'rgba(255, 255, 255, 0.18)' };
  }

  const colors: Record<DayPeriod, string> = {
    morning: '#b45309',
    noon: '#0369a1',
    afternoon: '#c2410c',
    night: '#1e293b',
    unknown: '#475569',
  };

  return {
    background: colors[period],
    iconBackground: 'rgba(255, 255, 255, 0.18)',
  };
}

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
  const indicators = getWeatherIndicators({
    temperature,
    precipitation: forecast.tp ?? 0,
    description,
    descriptionEn: forecast.weather_desc_en ?? '',
    localDatetime: datetime,
  });
  const heroColors = getHeroColors(indicators.period, indicators.isRaining);
  const PeriodIcon =
    indicators.period === 'morning'
      ? Sunrise
      : indicators.period === 'afternoon'
        ? Sunset
        : indicators.period === 'night'
          ? Moon
          : Sun;
  const HeroIcon = indicators.isRaining
    ? CloudRain
    : indicators.isCloudy
      ? Cloud
    : indicators.period === 'morning'
      ? Sunrise
      : indicators.period === 'afternoon'
        ? Sunset
        : indicators.period === 'night'
          ? Moon
          : Sun;
  const animationType: WeatherAnimationType | null = indicators.isRaining
    ? 'rain'
    : indicators.isCloudy
      ? 'cloudy'
      : null;

  return (
    <View style={styles.card}>
      <View style={[styles.hero, { backgroundColor: heroColors.background }]}>
        {animationType && <WeatherAnimation type={animationType} />}
        <View style={styles.heroHeader}>
          <View style={styles.heroTitleGroup}>
            <Text style={styles.eyebrow}>CUACA SEKARANG</Text>
            <Text style={styles.periodText}>{indicators.periodLabel}</Text>
          </View>
          <View style={[styles.heroIcon, { backgroundColor: heroColors.iconBackground }]}>
            <HeroIcon size={38} color={Colors.text.inverted} strokeWidth={1.8} />
          </View>
        </View>
        <View style={styles.temperatureRow}>
          <View style={styles.temperatureGroup}>
            <Thermometer size={24} color={Colors.text.inverted} strokeWidth={2} />
            <Text style={styles.temperature}>
              {temperature}
              {DEGREE_CELSIUS}
            </Text>
          </View>
          <Text style={styles.description} numberOfLines={2}>
            {description}
          </Text>
        </View>
        <Text style={styles.timestamp}>Pembaruan: {datetime}</Text>
      </View>

      <View style={styles.statusGrid}>
        <View style={styles.statusBadge}>
          {indicators.isRaining ? (
            <CloudRain size={22} color={Colors.primary} />
          ) : (
            <Cloud size={22} color={Colors.text.secondary} />
          )}
          <Text style={styles.statusLabel}>Hujan</Text>
          <Text style={styles.statusValue}>{indicators.rainLabel}</Text>
        </View>
        <View style={styles.statusBadge}>
          <Sun size={22} color={Colors.warning} />
          <Text style={styles.statusLabel}>Suhu</Text>
          <Text style={styles.statusValue}>{indicators.heatLabel}</Text>
        </View>
        <View style={styles.statusBadge}>
          <PeriodIcon size={22} color={Colors.secondary} />
          <Text style={styles.statusLabel}>Waktu</Text>
          <Text style={styles.statusValue}>{indicators.periodLabel}</Text>
        </View>
      </View>

      <View style={styles.detailsCard}>
        <View style={styles.detailItem}>
          <Droplets size={22} color={Colors.primary} />
          <View>
            <Text style={styles.detailLabel}>Kelembaban</Text>
            <Text style={styles.detailValue}>{humidity}%</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailItem}>
          <Wind size={22} color={Colors.secondary} />
          <View>
            <Text style={styles.detailLabel}>Angin</Text>
            <Text style={styles.detailValue}>{windSpeed} km/h</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hero: {
    padding: Spacing.lg,
    overflow: 'hidden',
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  heroTitleGroup: {
    flex: 1,
  },
  eyebrow: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.78)',
    letterSpacing: 1.2,
  },
  periodText: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text.inverted,
    marginTop: Spacing.xs,
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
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
    justifyContent: 'space-between',
    marginTop: Spacing.xl,
    gap: Spacing.md,
  },
  temperatureGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  temperature: {
    fontSize: 38,
    fontWeight: 'bold',
    color: Colors.text.inverted,
    marginLeft: Spacing.xs,
  },
  description: {
    fontSize: FontSizes.md,
    color: 'rgba(255, 255, 255, 0.92)',
    flex: 1,
    textAlign: 'right',
  },
  timestamp: {
    fontSize: FontSizes.xs,
    color: 'rgba(255, 255, 255, 0.72)',
    marginTop: Spacing.lg,
    fontStyle: 'italic',
  },
  statusGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
    padding: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  statusBadge: {
    flex: 1,
    minHeight: 92,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.xs,
  },
  statusLabel: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  statusValue: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: Colors.text.primary,
    marginTop: 2,
    textAlign: 'center',
  },
  detailsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.background,
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  detailLabel: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
  },
  detailValue: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.text.primary,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.md,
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
