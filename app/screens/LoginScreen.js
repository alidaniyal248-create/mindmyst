import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Animated background circles */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />
      
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoIcon}>🧩</Text>
          <Text style={styles.title}>MindMyst</Text>
        </View>
        
        <Text style={styles.subtitle}>Unlock mysteries with your mind</Text>
        <Text style={styles.tagline}>Solve • Compete • Dominate</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.primaryBtn} 
            onPress={() => navigation.replace('Home')}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryText}>Start Playing</Text>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.features}>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🎯</Text>
            <Text style={styles.featureText}>AI-Powered Mysteries</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>⚡</Text>
            <Text style={styles.featureText}>Real-time Leaderboard</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🏆</Text>
            <Text style={styles.featureText}>Earn Points & Compete</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0a0a12',
    position: 'relative',
  },
  circle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(25, 227, 214, 0.1)',
    top: -100,
    right: -100,
    opacity: 0.5,
  },
  circle2: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(138, 43, 226, 0.1)',
    bottom: -80,
    left: -80,
    opacity: 0.5,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    zIndex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  logoIcon: {
    fontSize: 80,
    marginBottom: 8,
  },
  title: { 
    color: 'white', 
    fontSize: 52, 
    fontWeight: '900',
    letterSpacing: -1,
    textShadowColor: 'rgba(25, 227, 214, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: { 
    color: '#19E3D6', 
    fontSize: 18, 
    marginBottom: 8,
    fontWeight: '600',
  },
  tagline: {
    color: '#8a8a9e',
    fontSize: 14,
    marginBottom: 60,
    letterSpacing: 2,
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 40,
  },
  primaryBtn: { 
    backgroundColor: '#19E3D6',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#19E3D6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  primaryText: { 
    color: '#0a0a12', 
    fontSize: 20, 
    fontWeight: '800',
    marginRight: 8,
  },
  arrow: {
    color: '#0a0a12',
    fontSize: 24,
    fontWeight: '700',
  },
  features: {
    width: '100%',
    gap: 16,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  featureText: {
    color: '#c0c0d0',
    fontSize: 15,
    fontWeight: '600',
  },
});



