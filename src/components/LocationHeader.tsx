import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { UserLocation } from '../types/weather';
import { Colors, Spacing, FontSizes } from '../constants/theme';
import { MapPin, Settings } from 'lucide-react-native';

interface LocationHeaderProps {
  location: UserLocation | null;
  onPressChangeLocation: () => void;
  onPressPermission: () => void;
  loading: boolean;
}

export const LocationHeader: React.FC<LocationHeaderProps> = ({
  location,
  onPressChangeLocation,
  onPressPermission,
  loading,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.locationRow}>
        <MapPin size={20} color={Colors.primary} />
        <Text style={styles.locationText}>
          {loading ? 'Memuat lokasi...' : location?.label || 'Pilih lokasi'}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.settingsButton}
        onPress={onPressPermission}
        disabled={loading}
      >
        <Settings size={20} color={Colors.text.secondary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text.primary,
    marginLeft: Spacing.sm,
  },
  settingsButton: {
    padding: Spacing.xs,
  },
});
