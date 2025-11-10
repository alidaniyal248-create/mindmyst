import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../config/theme';

export default function NewHomeScreen({ navigation }) {
  const menuItems = [
    {
      id: 'single',
      title: 'Single Player',
      subtitle: 'Solve mysteries alone',
      icon: 'account',
      color: THEME.colors.primary,
      screen: 'ModeSelection',
    },
    {
      id: 'multi',
      title: 'Two Player Mode',
      subtitle: 'Race against a friend',
      icon: 'account-multiple',
      color: THEME.colors.secondary,
      screen: 'Multiplayer',
    },
    {
      id: 'profile',
      title: 'My Profile',
      subtitle: 'View stats & achievements',
      icon: 'account-circle',
      color: THEME.colors.accent,
      screen: 'Profile',
    },
    {
      id: 'settings',
      title: 'Settings',
      subtitle: 'Customize your experience',
      icon: 'cog',
      color: THEME.colors.textSecondary,
      screen: 'Settings',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="magnify" size={40} color={THEME.colors.primary} />
        <Text style={styles.title}>MindMyst</Text>
        <Text style={styles.subtitle}>🕵️ Detective Dashboard</Text>
      </View>

      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuCard, { borderLeftColor: item.color, borderLeftWidth: 4 }]}
            onPress={() => navigation.navigate(item.screen)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
              <MaterialCommunityIcons name={item.icon} size={32} color={item.color} />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color={THEME.colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Cases Solved</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Total Points</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>-</Text>
          <Text style={styles.statLabel}>Rank</Text>
        </View>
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
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    color: THEME.colors.primary,
    fontSize: 32,
    fontWeight: '900',
    marginTop: 8,
    textShadowColor: THEME.colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  subtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  menuContainer: {
    flex: 1,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
    ...THEME.shadows.card,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    color: THEME.colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  menuSubtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
  },
  statValue: {
    color: THEME.colors.primary,
    fontSize: 24,
    fontWeight: '900',
  },
  statLabel: {
    color: THEME.colors.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },
});
