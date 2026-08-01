import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Languages, Bell, Fingerprint, Trash2, Palette, Sun, Moon, ChevronRight } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useTheme } from '../../src/store/useThemeStore';

export default function SettingsScreen() {
  const router = useRouter();
  const { isBiometricEnabled, toggleBiometrics } = useAuthStore();
  const { colors, preset, mode, toggleMode, openThemeModal } = useTheme();

  const [language, setLanguage] = useState<'English' | 'Sinhala' | 'Tamil'>('English');
  const [pushNotifs, setPushNotifs] = useState(true);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Settings & Preferences" subtitle="SciEnce EdTech Mobile App v1.0.0" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Theme & Customization */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Theme & Customization</Text>
        <GlassCard style={styles.card}>
          <Pressable onPress={openThemeModal} style={styles.rowBetween}>
            <View style={styles.leftRow}>
              <View style={[styles.iconCircle, { backgroundColor: `${colors.primary}20` }]}>
                <Palette color={colors.primary} size={20} />
              </View>
              <View style={{ marginLeft: 12 }}>
                <View style={styles.themeBadgeRow}>
                  <Text style={[styles.label, { color: colors.text }]}>Theme Options</Text>
                  <Text style={styles.ratingStars}>{preset.rating}</Text>
                </View>
                <Text style={[styles.sublabel, { color: colors.textSecondary }]}>
                  {preset.name} • {mode === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </Text>
              </View>
            </View>

            <View style={styles.leftRow}>
              <View style={[styles.themePill, { backgroundColor: colors.primary }]}>
                <Text style={styles.themePillText}>Change Theme</Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={18} />
            </View>
          </Pressable>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.rowBetween}>
            <View style={styles.leftRow}>
              <View style={[styles.iconCircle, { backgroundColor: `${colors.accent}20` }]}>
                {mode === 'dark' ? (
                  <Moon color={colors.accent} size={20} />
                ) : (
                  <Sun color={colors.accent} size={20} />
                )}
              </View>
              <View style={{ marginLeft: 12 }}>
                <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
                <Text style={[styles.sublabel, { color: colors.textSecondary }]}>
                  Toggle between Light and Dark interface
                </Text>
              </View>
            </View>
            <Switch
              value={mode === 'dark'}
              onValueChange={toggleMode}
              trackColor={{ false: colors.cardElevated, true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>
        </GlassCard>

        {/* Language Selector */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>App Language</Text>
        <GlassCard style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.leftRow}>
              <Languages color={colors.primary} size={20} />
              <Text style={[styles.label, { color: colors.text, marginLeft: 12 }]}>Language</Text>
            </View>

            <View style={styles.langPills}>
              {(['English', 'Sinhala', 'Tamil'] as const).map((lang) => (
                <Pressable
                  key={lang}
                  onPress={() => setLanguage(lang)}
                  style={[
                    styles.langPill,
                    { backgroundColor: colors.card, borderColor: colors.border },
                    language === lang && { borderColor: colors.primary, backgroundColor: `${colors.primary}20` },
                  ]}
                >
                  <Text
                    style={[
                      styles.langText,
                      { color: colors.textSecondary },
                      language === lang && { color: colors.primary, fontWeight: typography.weights.bold },
                    ]}
                  >
                    {lang}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </GlassCard>

        {/* Security & Biometrics */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Security & Access</Text>
        <GlassCard style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.leftRow}>
              <Fingerprint color={colors.primary} size={20} />
              <View style={{ marginLeft: 12 }}>
                <Text style={[styles.label, { color: colors.text }]}>Biometric Login</Text>
                <Text style={[styles.sublabel, { color: colors.textSecondary }]}>Use Face ID / Fingerprint to sign in</Text>
              </View>
            </View>
            <Switch
              value={isBiometricEnabled}
              onValueChange={toggleBiometrics}
              trackColor={{ false: colors.cardElevated, true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>

          <View style={[styles.rowBetween, { marginTop: 16 }]}>
            <View style={styles.leftRow}>
              <Bell color={colors.primary} size={20} />
              <View style={{ marginLeft: 12 }}>
                <Text style={[styles.label, { color: colors.text }]}>Push Notifications</Text>
                <Text style={[styles.sublabel, { color: colors.textSecondary }]}>Gate attendance, exam ranks & reminders</Text>
              </View>
            </View>
            <Switch
              value={pushNotifs}
              onValueChange={setPushNotifs}
              trackColor={{ false: colors.cardElevated, true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>
        </GlassCard>

        {/* Clear Storage & System Info */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>System Maintenance</Text>
        <GlassCard style={styles.card}>
          <Pressable
            onPress={() => Alert.alert('Cache Cleared', 'Offline images and PDF cache successfully cleared.')}
            style={styles.actionRow}
          >
            <Trash2 color={colors.error} size={20} />
            <Text style={[styles.label, { color: colors.error, marginLeft: 12 }]}>Clear App Cache (42 MB)</Text>
          </Pressable>
        </GlassCard>

        <View style={styles.footerInfo}>
          <Text style={[styles.footerText, { color: colors.primary }]}>SciEnce EdTech Mobile Architect Edition</Text>
          <Text style={[styles.footerSub, { color: colors.textMuted }]}>Hatton Main Campus • Sri Lanka G.C.E. A/L Portal</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginVertical: 12,
  },
  card: {
    marginBottom: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingStars: {
    fontSize: 10,
  },
  themePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
  },
  themePillText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  divider: {
    height: 1,
    marginVertical: 14,
  },
  label: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
  },
  sublabel: {
    fontSize: 10,
    marginTop: 2,
  },
  langPills: {
    flexDirection: 'row',
  },
  langPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    marginLeft: 4,
  },
  langText: {
    fontSize: 10,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  footerInfo: {
    alignItems: 'center',
    marginTop: 30,
  },
  footerText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
  },
  footerSub: {
    fontSize: 10,
    marginTop: 2,
  },
});
