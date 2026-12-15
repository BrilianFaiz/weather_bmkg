import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  ArrowDown,
  Clock3,
  MapPin,
  Navigation,
  Radio,
  ShieldAlert,
} from 'lucide-react-native';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import { EarthquakeData } from '../types/earthquake';
import { EarthquakeAnimation } from './EarthquakeAnimation';

interface EarthquakeCardProps {
  earthquake: EarthquakeData;
  isMock?: boolean;
}

interface EarthquakeDetailProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const EarthquakeDetail: React.FC<EarthquakeDetailProps> = ({ icon, label, value }) => (
  <View style={styles.detailItem}>
    <View style={styles.detailIcon}>{icon}</View>
    <View style={styles.detailTextGroup}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  </View>
);

export const EarthquakeCard: React.FC<EarthquakeCardProps> = ({ earthquake, isMock = false }) => {
  const magnitude = earthquake.magnitude !== null ? earthquake.magnitude.toFixed(1) : 'Tidak tersedia';
  const depth = earthquake.depthText ?? (earthquake.depthKm !== null ? `${earthquake.depthKm} km` : 'Tidak tersedia');
  const dateTime = [earthquake.date, earthquake.time].filter(Boolean).join(' ') || 'Tidak tersedia';
  const coordinates =
    earthquake.coordinates?.latitude !== null &&
    earthquake.coordinates?.longitude !== null &&
    earthquake.coordinates !== null
      ? `${earthquake.coordinates.latitude.toFixed(2)}, ${earthquake.coordinates.longitude.toFixed(2)}`
      : earthquake.coordinates?.raw || 'Tidak tersedia';

  return (
    <View style={styles.card}>
      <View style={styles.topAccent} />
      <View style={styles.header}>
        <View style={styles.headerTitleGroup}>
          <View style={styles.headerIcon}>
            <EarthquakeAnimation color={Colors.danger} size={22} />
          </View>
          <View>
            <Text style={styles.title}>Gempa Bumi Terkini</Text>
            <Text style={styles.subtitle}>Ringkasan informasi gempa</Text>
          </View>
        </View>
        {isMock && (
          <View style={styles.mockBadge}>
            <Text style={styles.mockBadgeText}>DATA SIMULASI</Text>
          </View>
        )}
      </View>

      <View style={styles.magnitudePanel}>
        <Text style={styles.magnitudeLabel}>MAGNITUDO</Text>
        <Text style={styles.magnitudeValue}>
          {magnitude}
          {earthquake.magnitude !== null && <Text style={styles.magnitudeUnit}> SR</Text>}
        </Text>
        <View style={styles.regionRow}>
          <MapPin size={18} color={Colors.danger} />
          <Text style={styles.regionText}>{earthquake.region || 'Wilayah tidak tersedia'}</Text>
        </View>
      </View>

      <View style={styles.detailGrid}>
        <EarthquakeDetail
          icon={<ArrowDown size={20} color={Colors.primary} />}
          label='Kedalaman'
          value={depth}
        />
        <EarthquakeDetail
          icon={<Clock3 size={20} color={Colors.secondary} />}
          label='Waktu'
          value={dateTime}
        />
        <EarthquakeDetail
          icon={<Navigation size={20} color={Colors.primary} />}
          label='Koordinat'
          value={coordinates}
        />
        <EarthquakeDetail
          icon={<Radio size={20} color={Colors.secondary} />}
          label='Dirasakan'
          value={earthquake.felt || 'Tidak dilaporkan'}
        />
      </View>

      {earthquake.potential && (
        <View style={styles.potentialBox}>
          <ShieldAlert size={22} color={Colors.warning} />
          <View style={styles.potentialTextGroup}>
            <Text style={styles.potentialLabel}>POTENSI</Text>
            <Text style={styles.potentialText}>{earthquake.potential}</Text>
          </View>
        </View>
      )}

      <Text style={styles.source}>Sumber data: BMKG</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  topAccent: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    height: 5,
    backgroundColor: Colors.danger,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  headerTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    width: 46,
    height: 46,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fef2f2',
    marginRight: Spacing.sm,
  },
  title: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  subtitle: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  mockBadge: {
    backgroundColor: '#fef3c7',
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    marginLeft: Spacing.sm,
  },
  mockBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#92400e',
    letterSpacing: 0.5,
  },
  magnitudePanel: {
    backgroundColor: '#fff7ed',
    borderColor: '#fed7aa',
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginTop: Spacing.lg,
  },
  magnitudeLabel: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: Colors.text.secondary,
    letterSpacing: 1,
  },
  magnitudeValue: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.danger,
    marginTop: 2,
  },
  magnitudeUnit: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
  },
  regionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: Spacing.sm,
  },
  regionText: {
    flex: 1,
    fontSize: FontSizes.sm,
    color: Colors.text.primary,
    lineHeight: 20,
    marginLeft: Spacing.xs,
  },
  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: Spacing.sm,
  },
  detailItem: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Spacing.sm,
    paddingRight: Spacing.sm,
  },
  detailIcon: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    marginRight: Spacing.sm,
  },
  detailTextGroup: {
    flex: 1,
  },
  detailLabel: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
  },
  detailValue: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.text.primary,
    marginTop: 2,
  },
  potentialBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginTop: Spacing.sm,
  },
  potentialTextGroup: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  potentialLabel: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: Colors.text.secondary,
    letterSpacing: 0.8,
  },
  potentialText: {
    fontSize: FontSizes.sm,
    color: Colors.text.primary,
    lineHeight: 20,
    marginTop: 2,
  },
  source: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Spacing.lg,
  },
});
