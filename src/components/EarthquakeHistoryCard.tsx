import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ArrowDown, Clock3, MapPin } from 'lucide-react-native';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import { EarthquakeData } from '../types/earthquake';
import { EarthquakeAnimation } from './EarthquakeAnimation';

interface EarthquakeHistoryCardProps {
  earthquakes: EarthquakeData[];
  isMock?: boolean;
}

export const EarthquakeHistoryCard: React.FC<EarthquakeHistoryCardProps> = ({
  earthquakes,
  isMock = false,
}) => {
  if (earthquakes.length === 0) {
    return null;
  }

  return (
    <View style={styles.card}>
      <View style={styles.topAccent} />
      <View style={styles.header}>
        <View style={styles.headerTitleGroup}>
          <View style={styles.headerIcon}>
            <EarthquakeAnimation color={Colors.secondary} size={22} />
          </View>
          <View>
            <Text style={styles.title}>Riwayat Gempa</Text>
            <Text style={styles.subtitle}>{earthquakes.length} gempa signifikan terbaru</Text>
          </View>
        </View>
        {isMock && (
          <View style={styles.mockBadge}>
            <Text style={styles.mockBadgeText}>DATA SIMULASI</Text>
          </View>
        )}
      </View>

      <View style={styles.timeline}>
        {earthquakes.map((earthquake, index) => (
          <View key={`${earthquake.date}-${earthquake.time}-${index}`} style={styles.timelineRow}>
            <View style={styles.timelineRail}>
              <View style={styles.timelineDot} />
              {index < earthquakes.length - 1 && <View style={styles.timelineLine} />}
            </View>

            <View style={styles.eventCard}>
              <View style={styles.eventHeader}>
                <View style={styles.dateTimeGroup}>
                  <Text style={styles.eventDate}>{earthquake.date || 'Tanggal tidak tersedia'}</Text>
                  <View style={styles.timeRow}>
                    <Clock3 size={13} color={Colors.text.secondary} />
                    <Text style={styles.eventTime}>{earthquake.time || 'Waktu tidak tersedia'}</Text>
                  </View>
                </View>
                <View style={styles.magnitudeBadge}>
                  <Text style={styles.magnitudeText}>
                    {earthquake.magnitude !== null ? earthquake.magnitude.toFixed(1) : '-'}
                  </Text>
                  <Text style={styles.magnitudeLabel}>SR</Text>
                </View>
              </View>

              <View style={styles.regionRow}>
                <MapPin size={15} color={Colors.danger} />
                <Text style={styles.regionText}>{earthquake.region || 'Wilayah tidak tersedia'}</Text>
              </View>

              <View style={styles.depthRow}>
                <ArrowDown size={14} color={Colors.primary} />
                <Text style={styles.depthText}>
                  Kedalaman {earthquake.depthText || 'tidak tersedia'}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.source}>Data simulasi untuk preview UI - struktur field mengikuti BMKG</Text>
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
    backgroundColor: Colors.secondary,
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
    backgroundColor: '#f0fdfa',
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
  timeline: {
    marginTop: Spacing.lg,
  },
  timelineRow: {
    flexDirection: 'row',
  },
  timelineRail: {
    width: 24,
    alignItems: 'center',
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.secondary,
    borderWidth: 3,
    borderColor: '#ccfbf1',
    marginTop: Spacing.md,
    zIndex: 1,
  },
  timelineLine: {
    position: 'absolute',
    top: Spacing.xl,
    bottom: -Spacing.md,
    width: 2,
    backgroundColor: Colors.border,
  },
  eventCard: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginLeft: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  dateTimeGroup: {
    flex: 1,
  },
  eventDate: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  eventTime: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    marginLeft: Spacing.xs,
  },
  magnitudeBadge: {
    flexDirection: 'row',
    alignItems: 'baseline',
    backgroundColor: '#fef2f2',
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    marginLeft: Spacing.sm,
  },
  magnitudeText: {
    fontSize: FontSizes.lg,
    fontWeight: '800',
    color: Colors.danger,
  },
  magnitudeLabel: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: Colors.danger,
    marginLeft: 2,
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
    lineHeight: 19,
    marginLeft: Spacing.xs,
  },
  depthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  depthText: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    marginLeft: Spacing.xs,
  },
  source: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});
