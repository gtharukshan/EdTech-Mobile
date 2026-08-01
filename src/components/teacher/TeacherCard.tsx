import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GraduationCap, MapPin, Award } from 'lucide-react-native';
import { GlassCard } from '../common/GlassCard';
import { Avatar } from '../common/Avatar';
import { SubjectBadge } from './SubjectBadge';
import { SubjectId } from '../../types';
import { useTheme } from '../../store/useThemeStore';
import { typography } from '../../theme';

interface TeacherCardProps {
  name: string;
  degree: string;
  subjectId: SubjectId;
  avatarUrl?: string;
  experienceYears?: number;
  campusCenter?: string;
}

export const TeacherCard: React.FC<TeacherCardProps> = ({
  name,
  degree,
  subjectId,
  avatarUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
  experienceYears = 15,
  campusCenter = 'Hatton Main Auditorium Campus',
}) => {
  const { colors } = useTheme();

  return (
    <GlassCard variant="goldBorder" style={styles.card}>
      <View style={styles.headerRow}>
        <Avatar uri={avatarUrl} size={72} showOnline />
        <View style={styles.metaCol}>
          <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
          <SubjectBadge subjectId={subjectId} size="sm" />
          <View style={styles.expRow}>
            <Award color={colors.primary} size={14} />
            <Text style={[styles.expText, { color: colors.textSecondary }]}>
              {experienceYears}+ Years Teaching Experience
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.infoRow}>
        <GraduationCap color={colors.primary} size={16} />
        <Text style={[styles.infoText, { color: colors.text }]}>{degree}</Text>
      </View>

      <View style={[styles.infoRow, { marginTop: 6 }]}>
        <MapPin color={colors.primary} size={16} />
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>{campusCenter}</Text>
      </View>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaCol: {
    marginLeft: 16,
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  expRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  expText: {
    fontSize: 10,
    fontWeight: typography.weights.semibold,
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
    flex: 1,
  },
});
