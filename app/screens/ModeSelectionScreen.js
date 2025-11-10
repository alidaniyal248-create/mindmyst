import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../config/theme';

export default function ModeSelectionScreen({ navigation }) {
  const modes = [
    {
      id: 'easy',
      title: 'Easy Mode',
      subtitle: 'Perfect for beginners',
      icon: 'emoticon-happy',
      color: THEME.colors.easy,
      points: '15-35 pts',
      time: '~5 min',
    },
    {
      id: 'medium',
      title: 'Medium Mode',
      subtitle: 'For experienced detectives',
      icon: 'emoticon-neutral',
      color: THEME.colors.medium,
      points: '30-50 pts',
      time: '~10 min',
    },
    {
      id: 'hard',
      title: 'Hard Mode',
      subtitle: 'Ultimate challenge',
      icon: 'emoticon-devil',
      color: THEME.colors.hard,
      points: '50-70 pts',
      time: '~15 min',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={28} color={THEME.colors.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Choose Difficulty</Text>
        <Text style={styles.subtitle}>Select your challenge level</Text>
      </View>

      <ScrollView style={styles.modesContainer} showsVerticalScrollIndicator={false}>
        {modes.map((mode) => (
          <TouchableOpacity
            key={mode.id}
            style={[styles.modeCard, { borderColor: mode.color }]}
            onPress={() => navigation.navigate('Game', { difficulty: mode.id })}
            activeOpacity={0.8}
          >
            <View style={[styles.modeIconContainer, { backgroundColor: mode.color + '20' }]}>
              <MaterialCommunityIcons name={mode.icon} size={48} color={mode.color} />
            </View>
            
            <View style={styles.modeContent}>
              <Text style={[styles.modeTitle, { color: mode.color }]}>{mode.title}</Text>
              <Text style={styles.modeSubtitle}>{mode.subtitle}</Text>
              
              <View style={styles.modeStats}>
                <View style={styles.statItem}>
                  <MaterialCommunityIcons name="trophy" size={16} color={mode.color} />
                  <Text style={styles.statText}>{mode.points}</Text>
                </View>
                <View style={styles.statItem}>
                  <MaterialCommunityIcons name="clock-outline" size={16} color={mode.color} />
                  <Text style={styles.statText}>{mode.time}</Text>
                </View>
              </View>
            </View>

            <MaterialCommunityIcons name="chevron-right" size={32} color={mode.color} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.tipCard}>
        <MaterialCommunityIcons name="lightbulb-on" size={24} color={THEME.colors.secondary} />
        <Text style={styles.tipText}>
          💡 Tip: Solve faster to earn bonus points!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    padding: 24,
    paddingTop: 60,
  },
  header: {
    marginBottom: 32,
  },
  backBtn: {
    marginBottom: 16,
  },
  title: {
    color: THEME.colors.text,
    fontSize: 32,
    fontWeight: '900',
  },
  subtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  modesContainer: {
    flex: 1,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    ...THEME.shadows.card,
  },
  modeIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  modeContent: {
    flex: 1,
  },
  modeTitle: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  modeSubtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 13,
    marginBottom: 12,
  },
  modeStats: {
    flexDirection: 'row',
    gap: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    color: THEME.colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: THEME.colors.secondary + '40',
  },
  tipText: {
    color: THEME.colors.text,
    fontSize: 13,
    marginLeft: 12,
    flex: 1,
  },
});
