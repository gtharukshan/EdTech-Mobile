import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ShieldCheck, Cpu, Trophy, ArrowRight } from 'lucide-react-native';
import { colors, gradients, typography } from '../../src/theme';
import { GoldButton } from '../../src/components/common/GoldButton';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: 1,
    title: 'Smart Gate Attendance & Digital Pass',
    description: 'Instant NFC & QR code smart gate check-in with real-time parent SMS alerts & attendance tracking.',
    icon: <ShieldCheck color={colors.champagneGold} size={64} />,
    badge: 'SMART CAMPUS INTEGRATION',
  },
  {
    id: 2,
    title: 'AI Problem Solver & Study Assistant',
    description: 'Solve complex Sri Lanka A/L Combined Maths, Physics & Chemistry questions step-by-step with camera scanner.',
    icon: <Cpu color={colors.champagneGold} size={64} />,
    badge: 'POWERED BY GEMINI AI',
  },
  {
    id: 3,
    title: 'Predictive Exam Ranks & Analytics',
    description: 'Track your Island Rank, Batch Rank, and weak topics in real-time to guarantee top A/L results.',
    icon: <Trophy color={colors.champagneGold} size={64} />,
    badge: 'ALL-ISLAND RANKING ENGINE',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const handleNext = () => {
    if (activeSlideIndex < slides.length - 1) {
      setActiveSlideIndex(activeSlideIndex + 1);
    } else {
      router.replace('/(auth)/login');
    }
  };

  const currentSlide = slides[activeSlideIndex];

  return (
    <View style={styles.container}>
      <LinearGradient colors={gradients.heroGlow} style={StyleSheet.absoluteFill} />

      {/* Header Skip Button */}
      <View style={styles.topBar}>
        <Text style={styles.brandTitle}>
          Sci<Text style={{ color: colors.champagneGold }}>Ence</Text>
        </Text>
        <Pressable onPress={() => router.replace('/(auth)/login')}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>

      {/* Center Slide Container */}
      <View style={styles.slideContent}>
        <View style={styles.iconCircle}>
          {currentSlide.icon}
        </View>

        <View style={styles.badgeWrapper}>
          <Text style={styles.badgeText}>{currentSlide.badge}</Text>
        </View>

        <Text style={styles.title}>{currentSlide.title}</Text>
        <Text style={styles.description}>{currentSlide.description}</Text>
      </View>

      {/* Bottom Actions & Page Indicator */}
      <View style={styles.bottomBar}>
        <View style={styles.indicatorRow}>
          {slides.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.indicatorDot,
                idx === activeSlideIndex ? styles.indicatorActive : null,
              ]}
            />
          ))}
        </View>

        <GoldButton
          title={activeSlideIndex === slides.length - 1 ? 'Get Started' : 'Continue'}
          onPress={handleNext}
          icon={<ArrowRight color="#000" size={20} />}
          style={styles.actionBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.heavy,
    color: colors.textPrimary,
    letterSpacing: 1,
  },
  skipText: {
    color: colors.textSecondary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
  },
  slideContent: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  iconCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: colors.cardBackground,
    borderWidth: 1.5,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primaryGold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 28,
  },
  badgeWrapper: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 100,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    borderWidth: 1,
    borderColor: colors.goldBorder,
    marginBottom: 16,
  },
  badgeText: {
    color: colors.champagneGold,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    letterSpacing: 0.8,
  },
  title: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  bottomBar: {
    width: '100%',
  },
  indicatorRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginHorizontal: 4,
  },
  indicatorActive: {
    width: 24,
    backgroundColor: colors.champagneGold,
  },
  actionBtn: {
    width: '100%',
  },
});
