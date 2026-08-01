import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from 'react-native';
import { Sun, Moon, Check, X, Palette, Star } from 'lucide-react-native';
import { useTheme, themePresets, ThemeId, ThemeMode } from '../../store/useThemeStore';
import { typography } from '../../theme';

export const ThemePickerModal: React.FC = () => {
  const {
    themeId,
    mode,
    colors,
    setThemeId,
    setMode,
    isModalOpen,
    closeThemeModal,
  } = useTheme();

  const themeList = Object.values(themePresets);

  return (
    <Modal
      visible={isModalOpen}
      transparent
      animationType="slide"
      onRequestClose={closeThemeModal}
    >
      <View style={styles.backdrop}>
        <View style={[styles.modalContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {/* Header */}
          <View style={[styles.header, { borderBottomColor: colors.border }]}>
            <View style={styles.titleRow}>
              <Palette color={colors.primary} size={22} />
              <Text style={[styles.title, { color: colors.text }]}>Theme & Appearance</Text>
            </View>
            <TouchableOpacity onPress={closeThemeModal} style={[styles.closeBtn, { backgroundColor: colors.card }]}>
              <X color={colors.textSecondary} size={18} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            {/* Mode Switcher */}
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>APPEARANCE MODE</Text>
            <View style={[styles.modeContainer, { backgroundColor: colors.bg, borderColor: colors.border }]}>
              <Pressable
                onPress={() => setMode('light')}
                style={[
                  styles.modeBtn,
                  mode === 'light' && { backgroundColor: colors.surface, borderColor: colors.primary },
                ]}
              >
                <Sun color={mode === 'light' ? colors.primary : colors.textSecondary} size={18} />
                <Text
                  style={[
                    styles.modeText,
                    { color: mode === 'light' ? colors.primary : colors.textSecondary },
                  ]}
                >
                  Light Mode
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setMode('dark')}
                style={[
                  styles.modeBtn,
                  mode === 'dark' && { backgroundColor: colors.surface, borderColor: colors.primary },
                ]}
              >
                <Moon color={mode === 'dark' ? colors.primary : colors.textSecondary} size={18} />
                <Text
                  style={[
                    styles.modeText,
                    { color: mode === 'dark' ? colors.primary : colors.textSecondary },
                  ]}
                >
                  Dark Mode
                </Text>
              </Pressable>
            </View>

            {/* Theme Options */}
            <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: 16 }]}>
              SELECT THEME PRESET
            </Text>

            {themeList.map((preset) => {
              const isSelected = themeId === preset.id;
              const palette = preset[mode];

              return (
                <Pressable
                  key={preset.id}
                  onPress={() => setThemeId(preset.id as ThemeId)}
                  style={[
                    styles.themeCard,
                    {
                      backgroundColor: isSelected ? palette.card : colors.bg,
                      borderColor: isSelected ? colors.primary : colors.border,
                      borderWidth: isSelected ? 2 : 1,
                    },
                  ]}
                >
                  <View style={styles.cardHeader}>
                    <View style={styles.cardTitleRow}>
                      <Text style={[styles.themeName, { color: colors.text }]}>{preset.name}</Text>
                      <Text style={styles.ratingText}>{preset.rating}</Text>
                    </View>
                    {isSelected && (
                      <View style={[styles.selectedBadge, { backgroundColor: colors.primary }]}>
                        <Check color="#FFF" size={14} />
                      </View>
                    )}
                  </View>

                  <Text style={[styles.themeDesc, { color: colors.textSecondary }]}>
                    {preset.description}
                  </Text>

                  {/* Swatches */}
                  <View style={styles.swatchRow}>
                    <View style={[styles.swatch, { backgroundColor: palette.bg, borderColor: palette.border }]} />
                    <View style={[styles.swatch, { backgroundColor: palette.surface, borderColor: palette.border }]} />
                    <View style={[styles.swatch, { backgroundColor: palette.primary, borderColor: palette.border }]} />
                    <View style={[styles.swatch, { backgroundColor: palette.accent, borderColor: palette.border }]} />
                    <View style={[styles.swatch, { backgroundColor: palette.text, borderColor: palette.border }]} />
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Footer Apply Button */}
          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <TouchableOpacity
              onPress={closeThemeModal}
              style={[styles.applyBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.applyBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
    borderWidth: 1,
    paddingBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: typography.weights.bold,
    letterSpacing: 1,
    marginBottom: 8,
  },
  modeContainer: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    gap: 4,
  },
  modeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  modeText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
  },
  themeCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  themeName: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  ratingText: {
    fontSize: 12,
  },
  selectedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeDesc: {
    fontSize: typography.sizes.xs,
    marginTop: 6,
    marginBottom: 12,
  },
  swatchRow: {
    flexDirection: 'row',
    gap: 8,
  },
  swatch: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
  },
  applyBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnText: {
    color: '#FFFFFF',
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.md,
  },
});
