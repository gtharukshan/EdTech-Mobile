import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calculator, Zap, FlaskConical, Dna } from 'lucide-react-native';
import { SubjectId } from '../../types';
import { useTheme } from '../../store/useThemeStore';
import { typography } from '../../theme';

interface SubjectBadgeProps {
  subjectId: SubjectId;
  size?: 'sm' | 'md' | 'lg';
}

export const subjectConfig: Record<SubjectId, { label: string; icon: any }> = {
  'combined-maths': { label: 'Combined Mathematics', icon: Calculator },
  physics: { label: 'Physics', icon: Zap },
  chemistry: { label: 'Chemistry', icon: FlaskConical },
  biology: { label: 'Biology', icon: Dna },
};

export const SubjectBadge: React.FC<SubjectBadgeProps> = ({ subjectId, size = 'md' }) => {
  const { colors } = useTheme();
  const config = subjectConfig[subjectId] || subjectConfig['combined-maths'];
  const IconComponent = config.icon;

  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: `${colors.primary}18`,
          borderColor: colors.primary,
          paddingHorizontal: isSmall ? 8 : isLarge ? 14 : 10,
          paddingVertical: isSmall ? 3 : isLarge ? 8 : 5,
        },
      ]}
    >
      <IconComponent color={colors.primary} size={isSmall ? 12 : isLarge ? 18 : 14} />
      <Text
        style={[
          styles.text,
          {
            color: colors.primary,
            fontSize: isSmall ? 10 : isLarge ? typography.sizes.sm : typography.sizes.xs,
          },
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 100,
    borderWidth: 1,
    alignSelf: 'flex-start',
    gap: 6,
  },
  text: {
    fontWeight: typography.weights.bold,
  },
});
