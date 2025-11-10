import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ActivityIndicator, ScrollView } from 'react-native';

const SAMPLE_MYSTERIES = {
  easy: {
    story: 'A cookie jar is empty. Crumbs lead to the living room. Who ate them?',
    clues: ['Small crumbs near couch', 'Milk glass half full', 'Dog asleep far away'],
    answer: 'child',
  },
  medium: {
    story: 'A library book disappears. The window is locked. What happened?',
    clues: ['Dust disturbed only on one shelf', 'Return slot opens from outside', 'Rainy night, no footprints'],
    answer: 'returned',
  },
  hard: {
    story: 'A safe opens at midnight daily with no one present. Why?',
    clues: ['Old mechanical dial', 'Building shakes briefly each night', 'Train passes nearby at 12:00'],
    answer: 'vibration',
  },
};

export default function GameScreen({ navigation, route }) {
  const difficulty = route?.params?.difficulty ?? 'easy';
  const [loading, setLoading] = useState(true);
  const [story, setStory] = useState('');
  const [clues, setClues] = useState([]);
  const [mysteryId, setMysteryId] = useState(null);
  const [guess, setGuess] = useState('');
  const startTimeRef = useRef(Date.now());

  // For demo: use local sample if backend unavailable
  async function loadMystery() {
    setLoading(true);
    try {
      const base = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8080';
      const res = await fetch(`${base}/api/mystery/generate`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ difficulty }) });
      if (!res.ok) throw new Error('fallback');
      const data = await res.json();
      setStory(data.story);
      setClues(data.clues);
      setMysteryId(data.id);
    } catch (e) {
      const m = SAMPLE_MYSTERIES[difficulty] || SAMPLE_MYSTERIES.easy;
      setStory(m.story);
      setClues(m.clues);
      setMysteryId('local');
    } finally {
      startTimeRef.current = Date.now();
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMystery();
  }, [difficulty]);

  async function submit() {
    const timeMs = Date.now() - startTimeRef.current;
    // Try backend; if unavailable, simple local check against sample data
    try {
      const base = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8080';
      const res = await fetch(`${base}/api/guess/submit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mysteryId, guess, timeMs }) });
      if (!res.ok) throw new Error('fallback');
      const data = await res.json();
      navigation.replace('Result', { correct: data.correct, points: data.points, timeMs });
      return;
    } catch (e) {
      const correct = (SAMPLE_MYSTERIES[difficulty]?.answer || '').toLowerCase().trim() === guess.toLowerCase().trim();
      const points = correct ? (difficulty === 'hard' ? 50 : difficulty === 'medium' ? 30 : 15) : 0;
      navigation.replace('Result', { correct, points, timeMs });
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator color="#19E3D6" size="large" />
        <Text style={{ color: '#bdbdbd', marginTop: 12 }}>Generating your mystery...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.badge}>{difficulty.toUpperCase()} MYSTERY</Text>
      <Text style={styles.story}>{story}</Text>

      <View style={{ marginTop: 16 }}>
        {clues.map((c, i) => (
          <Text key={i} style={styles.clue}>{`• ${c}`}</Text>
        ))}
      </View>

      <TextInput
        value={guess}
        onChangeText={setGuess}
        placeholder="Your guess"
        placeholderTextColor="#7a7a8c"
        style={styles.input}
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.primaryBtn} onPress={submit}>
        <Text style={styles.primaryText}>Submit Guess</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0a0a12',
  },
  loadingWrap: { 
    flex: 1, 
    backgroundColor: '#0a0a12', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  badge: { 
    color: '#19E3D6', 
    fontWeight: '800', 
    fontSize: 14,
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  story: { 
    color: '#fff', 
    fontSize: 20, 
    lineHeight: 32,
    fontWeight: '500',
    backgroundColor: 'rgba(25, 227, 214, 0.05)',
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#19E3D6',
  },
  clue: { 
    color: '#c0c0d0', 
    fontSize: 15,
    lineHeight: 24,
    marginTop: 8,
    paddingLeft: 8,
  },
  input: { 
    marginTop: 24,
    backgroundColor: '#15151f',
    color: 'white',
    padding: 18,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#2b2b3a',
    fontSize: 16,
    fontWeight: '600',
  },
  primaryBtn: { 
    marginTop: 20,
    backgroundColor: '#19E3D6',
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: '#19E3D6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryText: { 
    color: '#0a0a12', 
    textAlign: 'center', 
    fontSize: 18, 
    fontWeight: '800',
  },
});



