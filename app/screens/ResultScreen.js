import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../config/theme';

export default function ResultScreen({ navigation, route }) {
  const correct = route?.params?.correct;
  const points = route?.params?.points || 0;
  const timeMs = route?.params?.timeMs || 0;
  const cluesFound = route?.params?.cluesFound || 0;
  const totalClues = route?.params?.totalClues || 0;
  const attempts = route?.params?.attempts || 1;

  const scaleAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.resultCard, { transform: [{ scale: scaleAnim }] }]}>
        <View style={[styles.iconContainer, correct ? styles.successBg : styles.failBg]}>
          <MaterialCommunityIcons
            name={correct ? 'check-circle' : 'close-circle'}
            size={80}
            color={correct ? THEME.colors.success : THEME.colors.danger}
          />
        </View>

        <Text style={styles.title}>{correct ? '🎉 Case Solved!' : '❌ Not Solved'}</Text>
        <Text style={styles.message}>
          {correct
            ? 'Brilliant detective work! You cracked the case!'
            : 'Keep investigating! Every detective faces challenges.'}
        </Text>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <MaterialCommunityIcons name="trophy" size={32} color={THEME.colors.secondary} />
            <Text style={styles.statValue}>{points}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>

          <View style={styles.statCard}>
            <MaterialCommunityIcons name="clock-outline" size={32} color={THEME.colors.primary} />
            <Text style={styles.statValue}>{(timeMs / 1000).toFixed(1)}s</Text>
            <Text style={styles.statLabel}>Time</Text>
          </View>

          <View style={styles.statCard}>
            <MaterialCommunityIcons name="magnify" size={32} color={THEME.colors.accent} />
            <Text style={styles.statValue}>{cluesFound}/{totalClues}</Text>
            <Text style={styles.statLabel}>Clues</Text>
          </View>
        </View>

        {attempts > 1 && (
          <Text style={styles.attemptsText}>Solved in {attempts} attempts</Text>
        )}

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.primaryBtn, styles.glowEffect]}
            onPress={() => navigation.replace('ModeSelection')}
          >
            <MaterialCommunityIcons name="replay" size={20} color={THEME.colors.background} />
            <Text style={styles.primaryText}>Play Again</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => navigation.replace('Home')}
          >
            <MaterialCommunityIcons name="home" size={20} color={THEME.colors.primary} />
            <Text style={styles.secondaryText}>Home</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: THEME.colors.background,
  },
  resultCard: {
    width: '100%',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successBg: {
    backgroundColor: THEME.colors.success + '20',
  },
  failBg: {
    backgroundColor: THEME.colors.danger + '20',
  },
  title: {
    color: THEME.colors.text,
    fontSize: 32,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    color: THEME.colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
    width: '100%',
  },
  statCard: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
  },
  statValue: {
    color: THEME.colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 8,
  },
  statLabel: {
    color: THEME.colors.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },
  attemptsText: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
    marginBottom: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: THEME.colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  glowEffect: {
    ...THEME.shadows.glow,
  },
  primaryText: {
    color: THEME.colors.background,
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: THEME.colors.cardBg,
    borderWidth: 2,
    borderColor: THEME.colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryText: {
    color: THEME.colors.primary,
    fontSize: 18,
    fontWeight: '700',
  },
});



