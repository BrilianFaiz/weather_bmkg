import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Activity } from 'lucide-react-native';
import { Colors } from '../constants/theme';

interface EarthquakeAnimationProps {
  color?: string;
  size?: number;
}

export const EarthquakeAnimation: React.FC<EarthquakeAnimationProps> = ({
  color = Colors.danger,
  size = 24,
}) => {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1400,
        useNativeDriver: true,
      }),
    );

    animation.start();
    return () => animation.stop();
  }, [pulse]);

  const ringScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.65, 1.65],
  });
  const ringOpacity = pulse.interpolate({
    inputRange: [0, 0.65, 1],
    outputRange: [0.45, 0, 0],
  });
  const iconScale = pulse.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.92, 1.12, 0.92],
  });

  return (
    <View pointerEvents='none' style={[styles.container, { width: size + 16, height: size + 16 }]}>
      <Animated.View
        style={[
          styles.ring,
          {
            borderColor: color,
            opacity: ringOpacity,
            transform: [{ scale: ringScale }],
          },
        ]}
      />
      <Animated.View style={{ transform: [{ scale: iconScale }] }}>
        <Activity size={size} color={color} strokeWidth={2.2} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
  },
});
