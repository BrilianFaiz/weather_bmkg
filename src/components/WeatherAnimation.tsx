import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Cloud } from 'lucide-react-native';

export type WeatherAnimationType = 'cloudy' | 'rain';

interface WeatherAnimationProps {
  type: WeatherAnimationType;
}

export const WeatherAnimation: React.FC<WeatherAnimationProps> = ({ type }) => {
  const cloudDrift = useRef(new Animated.Value(0)).current;
  const secondCloudDrift = useRef(new Animated.Value(0)).current;
  const raindrops = useRef(Array.from({ length: 6 }, () => new Animated.Value(0))).current;

  useEffect(() => {
    const cloudAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(cloudDrift, {
          toValue: 1,
          duration: 6500,
          useNativeDriver: true,
        }),
        Animated.timing(cloudDrift, {
          toValue: 0,
          duration: 6500,
          useNativeDriver: true,
        }),
      ]),
    );
    const secondCloudAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(secondCloudDrift, {
          toValue: 1,
          duration: 5200,
          useNativeDriver: true,
        }),
        Animated.timing(secondCloudDrift, {
          toValue: 0,
          duration: 5200,
          useNativeDriver: true,
        }),
      ]),
    );
    const rainAnimations = raindrops.map((raindrop, index) =>
      Animated.loop(
        Animated.timing(raindrop, {
          toValue: 1,
          duration: 950,
          delay: index * 120,
          useNativeDriver: true,
        }),
      ),
    );

    cloudAnimation.start();
    secondCloudAnimation.start();

    if (type === 'rain') {
      rainAnimations.forEach((animation) => animation.start());
    }

    return () => {
      cloudAnimation.stop();
      secondCloudAnimation.stop();
      rainAnimations.forEach((animation) => animation.stop());
    };
  }, [cloudDrift, raindrops, secondCloudDrift, type]);

  const cloudTranslateX = cloudDrift.interpolate({
    inputRange: [0, 1],
    outputRange: [-18, 18],
  });
  const secondCloudTranslateX = secondCloudDrift.interpolate({
    inputRange: [0, 1],
    outputRange: [14, -14],
  });

  return (
    <View pointerEvents='none' style={styles.container}>
      <Animated.View
        style={[styles.cloud, styles.primaryCloud, { transform: [{ translateX: cloudTranslateX }] }]}
      >
        <Cloud size={86} color='#e0f2fe' fill='#e0f2fe' opacity={0.3} />
      </Animated.View>
      <Animated.View
        style={[styles.cloud, styles.secondaryCloud, { transform: [{ translateX: secondCloudTranslateX }] }]}
      >
        <Cloud size={58} color='#e0f2fe' fill='#e0f2fe' opacity={0.24} />
      </Animated.View>
      {type === 'rain' &&
        raindrops.map((raindrop, index) => {
          const translateY = raindrop.interpolate({
            inputRange: [0, 1],
            outputRange: [-12, 88],
          });
          const opacity = raindrop.interpolate({
            inputRange: [0, 0.2, 0.8, 1],
            outputRange: [0, 1, 1, 0],
          });

          return (
            <Animated.View
              key={index}
              style={[
                styles.raindrop,
                { left: 20 + index * 14, opacity, transform: [{ translateY }] },
              ]}
            />
          );
        })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
  },
  cloud: {
    position: 'absolute',
  },
  primaryCloud: {
    top: 46,
    left: -18,
  },
  secondaryCloud: {
    top: 92,
    right: -12,
  },
  raindrop: {
    position: 'absolute',
    top: 54,
    width: 3,
    height: 13,
    borderRadius: 2,
    backgroundColor: '#bae6fd',
  },
});
