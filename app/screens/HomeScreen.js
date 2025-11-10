import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const DIFFICULTIES = [
  { 
    level: 'easy', 
    icon: '🌱', 
    color: '#4CAF50',
    points: '15-35 pts',
    description: 'Perfect for beginners',
    gradient: ['#4CAF50', '#45a049']
  },
  { 
    level: 'medium', 
    icon: '🔥', 
    color: '#FF9800',
    points: '30-50 pts',
    description: 'Challenge your mind',
    gradient: ['#FF9800', '#f57c00']
  },
  { 
    level: 'hard', 
    icon: '💎', 
    color: '#9C27B0',
    points: '50-70 pts',
    description: 'For true detectives',
    gradient: ['#9C27B0', '#7b1fa2']
  },
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Ready to Solve?</Text>
        <Text style={styles.heading}>Choose Your Challenge</Text>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.cardsContainer}
        showsVerticalScrollIndicator={false}
      >
        {DIFFICULTIES.map((d, index) => (
          <TouchableOpacity 
            key={d.level} 
            style={[styles.card, { borderColor: d.color + '40' }]} 
            onPress={() => navigation.navigate('Game', { difficulty: d.level })}
            activeOpacity={0.85}
          >
            <View style={styles.cardHeader}>
              <View style={[styles.iconContainer, { backgroundColor: d.color + '20' }]}>
                <Text style={styles.cardIcon}>{d.icon}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: d.color + '30' }]}>
                <Text style={[styles.badgeText, { color: d.color }]}>{d.points}</Text>
              </View>
            </View>
            
            <Text style={styles.cardTitle}>{d.level.toUpperCase()}</Text>
            <Text style={styles.cardDescription}>{d.description}</Text>
            
            <View style={styles.cardFooter}>
              <Text style={styles.playText}>Start Mystery</Text>
              <Text style={styles.playArrow}>→</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>🏆 Your Stats</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Solved</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Points</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>-</Text>
              <Text style={styles.statLabel}>Rank</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0a0a12',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  greeting: {
    color: '#19E3D6',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  heading: { 
    color: 'white', 
    fontSize: 32, 
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  scrollView: {
    flex: 1,
  },
  cardsContainer: {
    padding: 24,
    paddingTop: 8,
  },
  card: { 
    backgroundColor: '#15151f',
    padding: 24,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIcon: {
    fontSize: 32,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  cardTitle: { 
    color: '#fff', 
    fontSize: 26, 
    fontWeight: '800',
    marginBottom: 6,
    letterSpacing: 1,
  },
  cardDescription: {
    color: '#8a8a9e',
    fontSize: 15,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  playText: {
    color: '#19E3D6',
    fontSize: 16,
    fontWeight: '700',
  },
  playArrow: {
    color: '#19E3D6',
    fontSize: 20,
    fontWeight: '700',
  },
  statsCard: {
    backgroundColor: '#15151f',
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginTop: 8,
  },
  statsTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 20,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    color: '#19E3D6',
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 4,
  },
  statLabel: {
    color: '#8a8a9e',
    fontSize: 13,
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});



