import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { PenTool, Eraser, Save } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { useTheme } from '../../src/store/useThemeStore';

export default function WhiteboardScreen() {
  const router = useRouter();
  const [selectedTool, setSelectedTool] = useState<'pen' | 'eraser'>('pen');
  const [selectedColor, setSelectedColor] = useState('#D4AF37');
  const { colors } = useTheme();

  const handleSave = () => {
    Alert.alert('Sketch Saved', 'Formula sketch saved to AI Tutor attachments & study vault.');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader
        title="Formula & Graph Canvas"
        subtitle="Live Scratchpad for Physics & Maths derivations"
        onBack={() => router.back()}
        rightAction={
          <Pressable onPress={handleSave} style={[styles.saveBtn, { backgroundColor: colors.primary }]}>
            <Save color="#FFFFFF" size={16} />
            <Text style={styles.saveText}>Save</Text>
          </Pressable>
        }
      />

      <View style={styles.canvasContainer}>
        {/* Canvas Drawing Surface */}
        <View style={[styles.canvasArea, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.canvasPlaceholder, { color: colors.textSecondary }]}>
            Interactive Canvas Surface • Draw Math equations & Physics vectors here
          </Text>
        </View>
      </View>

      {/* Toolbar Controls */}
      <GlassCard style={styles.toolbarCard}>
        <View style={styles.toolsRow}>
          <Pressable
            onPress={() => setSelectedTool('pen')}
            style={[
              styles.toolBtn,
              { backgroundColor: colors.card, borderColor: colors.border },
              selectedTool === 'pen' && { backgroundColor: colors.primary, borderColor: colors.primary },
            ]}
          >
            <PenTool color={selectedTool === 'pen' ? '#FFFFFF' : colors.textSecondary} size={18} />
          </Pressable>

          <Pressable
            onPress={() => setSelectedTool('eraser')}
            style={[
              styles.toolBtn,
              { backgroundColor: colors.card, borderColor: colors.border },
              selectedTool === 'eraser' && { backgroundColor: colors.primary, borderColor: colors.primary },
            ]}
          >
            <Eraser color={selectedTool === 'eraser' ? '#FFFFFF' : colors.textSecondary} size={18} />
          </Pressable>

          <View style={[styles.vDivider, { backgroundColor: colors.border }]} />

          {['#D4AF37', '#34D399', '#38BDF8', '#F43F5E', '#FFFFFF'].map((hex) => (
            <Pressable
              key={hex}
              onPress={() => setSelectedColor(hex)}
              style={[
                styles.colorDot,
                { backgroundColor: hex },
                selectedColor === hex && { borderWidth: 2, borderColor: colors.primary, transform: [{ scale: 1.15 }] },
              ]}
            />
          ))}
        </View>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    marginLeft: 4,
  },
  canvasContainer: {
    flex: 1,
    padding: 20,
  },
  canvasArea: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  canvasPlaceholder: {
    fontSize: typography.sizes.sm,
    textAlign: 'center',
  },
  toolbarCard: {
    margin: 20,
    marginTop: 0,
    paddingVertical: 12,
  },
  toolsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  toolBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vDivider: {
    width: 1,
    height: 24,
  },
  colorDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
});
