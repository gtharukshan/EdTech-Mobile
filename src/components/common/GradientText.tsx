import React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';

interface GradientTextProps {
  text: string;
  style?: TextStyle;
}

export const GradientText: React.FC<GradientTextProps> = ({ text, style }) => {
  return <Text style={[styles.gradientStyle, style]}>{text}</Text>;
};

const styles = StyleSheet.create({
  gradientStyle: {
    color: colors.champagneGold,
    fontWeight: typography.weights.bold,
  },
});
