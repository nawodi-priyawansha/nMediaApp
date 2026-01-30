import React from 'react';
import { View, StyleSheet } from 'react-native';

interface SplashLogoProps {
  size?: number;
  color?: string;
}

const SplashLogo: React.FC<SplashLogoProps> = ({
  size = 120,
  color = '#FFFFFF',
}) => {
  const scale = size / 120;
  
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Outer ring */}
      <View
        style={[
          styles.outerRing,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: 3 * scale,
            borderColor: color,
            opacity: 0.3,
          },
        ]}
      />
      
      {/* Middle ring */}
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
      
      {/* Inner circle */}
      <View
        style={[
          styles.innerCircle,
          {
            width: size * 0.6,
            height: size * 0.6,
            borderRadius: (size * 0.6) / 2,
            backgroundColor: `${color}20`,
            borderWidth: 2 * scale,
            borderColor: `${color}40`,
            transform: [{ rotate: '45deg' }],
          },
        ]}
      >
        {/* N Symbol */}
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
      </View>
    </View>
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

export default SplashLogo;