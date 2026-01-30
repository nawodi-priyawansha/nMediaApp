import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';

interface AnimatedLogoProps {
  size?: number;
  color?: string;
}

const AnimatedLogo: React.FC<AnimatedLogoProps> = ({
  size = 120,
  color = '#FFFFFF',
}) => {
  const scale = size / 120;
  
  // Use refs for animated values
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start rotation animation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 8000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Start pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Fade in animation (one-time)
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, []);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View 
      style={[
        styles.container, 
        { 
          width: size, 
          height: size,
          opacity: fadeAnim,
        }
      ]}
    >
      {/* Outer pulse ring */}
      <Animated.View
        style={[
          styles.outerRing,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: 3 * scale,
            borderColor: color,
            opacity: 0.3,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      />
      
      {/* Middle static ring */}
      <View
        style={[
          styles.middleRing,
          {
            width: size * 0.8,
            height: size * 0.8,
            borderRadius: (size * 0.8) / 2,
            borderWidth: 2 * scale,
            borderColor: color,
            opacity: 0.4,
          },
        ]}
      />
      
      {/* Rotating inner circle */}
      <Animated.View
        style={[
          styles.innerCircle,
          {
            width: size * 0.6,
            height: size * 0.6,
            borderRadius: (size * 0.6) / 2,
            backgroundColor: `${color}20`,
            borderWidth: 2 * scale,
            borderColor: `${color}40`,
            transform: [{ rotate: rotateInterpolate }],
          },
        ]}
      >
        {/* N Symbol - static */}
        <View
          style={[
            styles.nSymbol,
            {
              width: 30 * scale,
              height: 45 * scale,
              backgroundColor: 'transparent',
              borderLeftWidth: 8 * scale,
              borderRightWidth: 8 * scale,
              borderLeftColor: color,
              borderRightColor: color,
              transform: [{ rotate: '45deg' }],
            },
          ]}
        >
          <View
            style={[
              styles.nSymbolInner,
              {
                position: 'absolute',
                width: 8 * scale,
                height: 45 * scale,
                backgroundColor: color,
                left: 11 * scale,
                transform: [{ rotate: '-45deg' }],
              },
            ]}
          />
        </View>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  outerRing: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  middleRing: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  nSymbol: {
    position: 'relative',
  },
  nSymbolInner: {
    borderRadius: 1,
  },
});

export default AnimatedLogo;