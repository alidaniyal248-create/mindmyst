import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../config/theme';

export default function ProfileScreen({ navigation }) {
  const stats = [
    { label: 'Cases Solved', value: '0', icon: 'check-circle', color: THEME.colors.success },
    { label: 'Total Points', value: '0', icon: 'trophy', color: THEME.colors.secondary },
    { label: 'Win Rate', value: '0%', icon: 'chart-line', color: THEME.colors.primary },
    { label: 'Rank', value: '-', icon: 'medal', color: THEME.colors.accent },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={28} color={THEME.colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>🕵️</Text>
          </View>
          <Text style={styles.username}>Detective User</Text>
          <Text style={styles.email}>user@mindmyst.com</Text>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <MaterialCommunityIcons name={stat.icon} size={32} color={stat.color} />
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementCard}>
            <MaterialCommunityIcons name="lock" size={40} color={THEME.colors.textSecondary} />
            <Text style={styles.achievementText}>Solve your first case to unlock achievements!</Text>
          </View>
        </View>
      </ScrollView>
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
    marginBottom: 20,
  },
  backBtn: {
    marginBottom: 16,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 20,
    padding: 32,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: THEME.colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatar: {
    fontSize: 50,
  },
  username: {
    color: THEME.colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  email: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '900',
    marginTop: 8,
  },
  statLabel: {
    color: THEME.colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: THEME.colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 16,
  },
  achievementCard: {
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
  },
  achievementText: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
  },
});
