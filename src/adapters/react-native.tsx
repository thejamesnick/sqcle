import React from 'react';
import { View, ViewProps } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { getSquirclePath } from '../core';

export interface SquircleViewProps extends ViewProps {
  width: number;
  height: number;
  cornerRadius?: number;
  cornerSmoothing?: number;
  fillColor?: string;
  gradient?: {
    colors: string[];
    start?: { x: number; y: number };
    end?: { x: number; y: number };
  };
  children?: React.ReactNode;
}

/**
 * Squircle component for React Native
 * Uses SVG for cross-platform rendering
 */
export const SquircleView: React.FC<SquircleViewProps> = ({
  width,
  height,
  cornerRadius = 20,
  cornerSmoothing = 0.6,
  fillColor = '#667eea',
  gradient,
  children,
  style,
  ...props
}) => {
  const path = getSquirclePath(width, height, cornerRadius, cornerSmoothing);

  return (
    <View style={[{ width, height }, style]} {...props}>
      <Svg width={width} height={height} style={{ position: 'absolute' }}>
        {gradient ? (
          <>
            <Defs>
              <LinearGradient
                id="squircleGradient"
                x1={gradient.start?.x ?? 0}
                y1={gradient.start?.y ?? 0}
                x2={gradient.end?.x ?? 1}
                y2={gradient.end?.y ?? 1}
              >
                {gradient.colors.map((color, index) => (
                  <Stop
                    key={index}
                    offset={index / (gradient.colors.length - 1)}
                    stopColor={color}
                  />
                ))}
              </LinearGradient>
            </Defs>
            <Path d={path} fill="url(#squircleGradient)" />
          </>
        ) : (
          <Path d={path} fill={fillColor} />
        )}
      </Svg>
      {children && (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          {children}
        </View>
      )}
    </View>
  );
};

/**
 * Squircle button component for React Native
 */
export interface SquircleButtonProps extends SquircleViewProps {
  onPress?: () => void;
  title?: string;
  textStyle?: any;
}

export const SquircleButton: React.FC<SquircleButtonProps> = ({
  onPress,
  title,
  textStyle,
  children,
  ...squircleProps
}) => {
  const { Text, TouchableOpacity } = require('react-native');

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <SquircleView {...squircleProps}>
        {title ? (
          <Text style={[{ color: 'white', fontSize: 16, fontWeight: '600' }, textStyle]}>
            {title}
          </Text>
        ) : (
          children
        )}
      </SquircleView>
    </TouchableOpacity>
  );
};

/**
 * Squircle card component for React Native
 */
export interface SquircleCardProps extends SquircleViewProps {
  padding?: number;
}

export const SquircleCard: React.FC<SquircleCardProps> = ({
  padding = 20,
  children,
  ...squircleProps
}) => {
  return (
    <SquircleView {...squircleProps}>
      <View style={{ padding, flex: 1 }}>{children}</View>
    </SquircleView>
  );
};
