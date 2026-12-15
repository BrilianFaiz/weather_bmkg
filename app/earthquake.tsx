import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, FontSizes, BorderRadius } from '../src/constants/theme';
import { fetchLatestEarthquake } from '../src/services/earthquakeService';
import { LatestEarthquake } from '../src/types/earthquake';
import { MapPin, RefreshCw, AlertTriangle } from 'lucide-react-native';

export default function EarthquakeScreen() {
  const [latestEarthquake, setLatestEarthquake] = useState<LatestEarthquake | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadEarthquake();
  }, []);

  const loadEarthquake = async () => {
    setLoading(true);
    setError(null);
    const data = await fetchLatestEarthquake();
    if (data) {
      setLatestEarthquake(data);
    } else {
      setError('Gagal memuat data gempa. Coba lagi nanti.');
    }
    setLoading(false);
  };

  const handleRefresh = () => {
    loadEarthquake();
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Memuat data gempa...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Gempa Bumi Terkini</Text>
        <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
          <RefreshCw size={20} color={Colors.text.inverted} />
        </TouchableOpacity>
      </View>
      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleRefresh}>
            <Text style={styles.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      ) : latestEarthquake ? (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <AlertTriangle size={24} color={Colors.danger} />
            <Text style={styles.magnitude}>{latestEarthquake.Magnitude} SR</Text>
          </View>
          <View style={styles.infoRow}>
            <MapPin size={20} color={Colors.secondary} />
            <Text style={styles.infoText}>{latestEarthquake.Location}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Kedalaman:</Text>
            <Text style={styles.value}>{latestEarthquake.Depth} km</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Tanggal:</Text>
            <Text style={styles.value}>{latestEarthquake.Date} {latestEarthquake.Time}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Koordinat:</Text>
            <Text style={styles.value}>
              {latestEarthquake.Latitude.toFixed(2)}, {latestEarthquake.Longitude.toFixed(2)}
            </Text>
          </View>
          {latestEarthquake.Tsunami ? (
            <View style={styles.tsunamiBox}>
              <Text style={styles.tsunamiLabel}>Peringatan Tsunami:</Text>
              <Text style={styles.tsunamiText}>{latestEarthquake.Tsunami}</Text>
            </View>
          ) : null}
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Tidak ada data gempa tersedia</Text>
        </View>
      )}
      <View style={styles.footer}>
        <Text style={styles.source}>Sumber: BMKG - Badan Meteorologi, Klimatologi, dan Geofisika</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  refreshButton: {
    padding: Spacing.xs,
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
  card: {
    backgroundColor: Colors.card,
    margin: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  magnitude: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: Colors.danger,
    marginLeft: Spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSizes.md,
    fontWeight: '500',
    color: Colors.text.primary,
    marginRight: Spacing.sm,
  },
  value: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    flex: 1,
  },
  infoText: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  tsunamiBox: {
    marginTop: Spacing.lg,
    padding: Spacing.md,
    backgroundColor: Colors.warning,
    borderRadius: BorderRadius.sm,
  },
  tsunamiLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  tsunamiText: {
    fontSize: FontSizes.md,
    color: Colors.text.primary,
    marginTop: 2,
  },
  emptyContainer: {
    padding: Spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    fontStyle: 'italic',
  },
  footer: {
    padding: Spacing.lg,
    alignItems: 'center',
  },
  source: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
});
