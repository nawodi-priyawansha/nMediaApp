import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface LogoProps {
  size?: 'small' | 'medium' | 'large' | number;
  type?: 'icon' | 'text' | 'full';
  color?: string;
  style?: ViewStyle;
}

const logo: React.FC<LogoProps> = ({
  size = 'medium',
  type = 'icon',
  color = '#FFFFFF',
}) => {
  const getSize = () => {
    if (typeof size === 'number') return size;
    switch (size) {
      case 'small': return 24;
      case 'medium': return 48;
      case 'large': return 96;
      default: return 48;
    }
  };

  const logoSize = getSize();
  
  if (type === 'icon') {
    return <LogoIcon size={logoSize} color={color} />;
  }
  
  if (type === 'text') {
    return <LogoText size={logoSize} color={color} />;
  }
  
  return <LogoFull size={logoSize} color={color} />;
};

interface LogoPartProps {
  size: number;
  color: string;
}

const LogoIcon: React.FC<LogoPartProps> = ({ size, color }) => {
  const scale = size / 48;
  
  return (
    <View style={[styles.iconContainer, { width: size, height: size }]}>
      {/* N Shape - Modern and stylish */}
      <View style={[
        styles.nShape,
        {
          width: 24 * scale,
          height: 36 * scale,
          backgroundColor: 'transparent',
          borderLeftWidth: 8 * scale,
          borderRightWidth: 8 * scale,
          borderLeftColor: color,
          borderRightColor: color,
          transform: [{ rotate: '45deg' }],
        }
      ]}>
        <View style={[
          styles.nInner,
          {
            position: 'absolute',
            width: 6 * scale,
            height: 36 * scale,
            backgroundColor: color,
            left: 9 * scale,
            transform: [{ rotate: '-45deg' }],
          }
        ]} />
      </View>
      
      {/* Glow effect dots */}
      <View style={[
        styles.glowDot1,
        {
          width: 6 * scale,
          height: 6 * scale,
          borderRadius: 3 * scale,
          backgroundColor: color,
          opacity: 0.3,
        }
      ]} />
      <View style={[
        styles.glowDot2,
        {
          width: 4 * scale,
          height: 4 * scale,
          borderRadius: 2 * scale,
          backgroundColor: color,
          opacity: 0.2,
        }
      ]} />
    </View>
  );
};

const LogoText: React.FC<LogoPartProps> = ({ size, color }) => {
  const scale = size / 48;
  const textHeight = 36 * scale;
  
  return (
    <View style={[styles.textContainer, { height: textHeight }]}>
      {/* Letter N */}
      <View style={[
        styles.letterN,
        {
          width: 20 * scale,
          height: textHeight,
          backgroundColor: 'transparent',
          borderLeftWidth: 6 * scale,
          borderRightWidth: 6 * scale,
          borderLeftColor: color,
          borderRightColor: color,
          transform: [{ skewX: '-15deg' }],
        }
      ]}>
        <View style={[
          styles.letterNInner,
          {
            position: 'absolute',
            width: 6 * scale,
            height: textHeight,
            backgroundColor: color,
            left: 7 * scale,
            transform: [{ skewX: '15deg' }],
          }
        ]} />
      </View>
      
      {/* Letter M */}
      <View style={[
        styles.letterM,
        {
          width: 24 * scale,
          height: textHeight,
          backgroundColor: 'transparent',
          borderLeftWidth: 5 * scale,
          borderRightWidth: 5 * scale,
          borderLeftColor: color,
          borderRightColor: color,
        }
      ]}>
        <View style={[
          styles.letterMInner1,
          {
            position: 'absolute',
            width: 5 * scale,
            height: textHeight,
            backgroundColor: color,
            left: 7 * scale,
            transform: [{ skewX: '20deg' }],
          }
        ]} />
        <View style={[
          styles.letterMInner2,
          {
            position: 'absolute',
            width: 5 * scale,
            height: textHeight,
            backgroundColor: color,
            right: 7 * scale,
            transform: [{ skewX: '-20deg' }],
          }
        ]} />
      </View>
    </View>
  );
};

const LogoFull: React.FC<LogoPartProps> = ({ size, color }) => {
  const scale = size / 96;
  const iconSize = 48 * scale;
  const textSize = 48 * scale;
  
  return (
    <View style={[styles.fullContainer, { height: size }]}>
      <LogoIcon size={iconSize} color={color} />
      <View style={styles.spacer} />
      <LogoText size={textSize} color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  nShape: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nInner: {
    borderRadius: 1,
  },
  glowDot1: {
    position: 'absolute',
    top: '25%',
    left: '25%',
  },
  glowDot2: {
    position: 'absolute',
    bottom: '30%',
    right: '30%',
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  letterN: {
    position: 'relative',
  },
  letterNInner: {
    borderRadius: 1,
  },
  letterM: {
    position: 'relative',
  },
  letterMInner1: {
    borderRadius: 1,
  },
  letterMInner2: {
    borderRadius: 1,
  },
  fullContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacer: {
    width: 16,
  },
});

export default logo;