import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Animated, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../config/theme';

export default function InteractiveGameScreen({ navigation, route }) {
  const difficulty = route?.params?.difficulty ?? 'easy';
  const [mystery, setMystery] = useState(null);
  const [investigatedClues, setInvestigatedClues] = useState([]);
  const [guess, setGuess] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const startTimeRef = useRef(Date.now());
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const successAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadMystery();
  }, []);

  const loadMystery = () => {
    // Sample mysteries with interactive objects
    const mysteries = {
      easy: {
        id: 'easy-1',
        story: 'A cookie jar is empty. Crumbs lead to the living room. Who ate them?',
        scene: 'Living Room',
        objects: [
          { id: 'couch', name: 'Couch', icon: 'sofa', hint: 'Small crumbs are scattered near the couch cushions' },
          { id: 'milk', name: 'Milk Glass', icon: 'cup', hint: 'A glass of milk is half full on the coffee table' },
          { id: 'dog', name: 'Dog', icon: 'dog', hint: 'The dog is sleeping far away in the corner' },
          { id: 'tv', name: 'TV Remote', icon: 'remote', hint: 'The TV remote has sticky fingerprints on it' },
        ],
        answer: 'child',
        aiHint: 'Think about who would leave crumbs, drink milk, and watch TV...',
      },
      medium: {
        id: 'medium-1',
        story: 'A valuable painting vanished from the museum. Security cameras show nothing. What happened?',
        scene: 'Museum Gallery',
        objects: [
          { id: 'frame', name: 'Empty Frame', icon: 'image-frame', hint: 'The frame is on the floor, carefully removed' },
          { id: 'vent', name: 'Air Vent', icon: 'air-filter', hint: 'The ventilation shaft cover is slightly open' },
          { id: 'janitor', name: 'Janitor Cart', icon: 'cart', hint: 'A janitor cart was seen leaving early that night' },
          { id: 'camera', name: 'Security Camera', icon: 'cctv', hint: 'The camera was pointed at the wrong angle' },
        ],
        answer: 'janitor',
        aiHint: 'Who has access to all areas and could move freely without suspicion?',
      },
      hard: {
        id: 'hard-1',
        story: 'A safe opens at midnight every night with no one present. Why does this happen?',
        scene: 'Office Room',
        objects: [
          { id: 'safe', name: 'Safe', icon: 'safe', hint: 'Old mechanical dial lock, very sensitive' },
          { id: 'window', name: 'Window', icon: 'window-closed', hint: 'The window faces the street, building shakes slightly' },
          { id: 'clock', name: 'Wall Clock', icon: 'clock', hint: 'Clock shows exactly 12:00 AM' },
          { id: 'tracks', name: 'Train Schedule', icon: 'train', hint: 'A train passes nearby at midnight every night' },
        ],
        answer: 'vibration',
        aiHint: 'What external force could affect a sensitive mechanical lock at the same time every night?',
      },
    };

    setMystery(mysteries[difficulty] || mysteries.easy);
    startTimeRef.current = Date.now();
  };

  const investigateObject = (object) => {
    if (investigatedClues.includes(object.id)) return;
    
    setInvestigatedClues([...investigatedClues, object.id]);
    Alert.alert(
      `🔍 ${object.name}`,
      object.hint,
      [{ text: 'Got it!', style: 'default' }]
    );
  };

  const shakeScreen = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const celebrateSuccess = () => {
    Animated.sequence([
      Animated.timing(successAnimation, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(successAnimation, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();
  };

  const handleSubmitGuess = () => {
    if (!guess.trim()) {
      Alert.alert('Wait!', 'Please enter your guess first');
      return;
    }

    const normalizedGuess = guess.toLowerCase().trim();
    const normalizedAnswer = mystery.answer.toLowerCase().trim();
    const isCorrect = normalizedGuess === normalizedAnswer || normalizedGuess.includes(normalizedAnswer);

    setAttempts(attempts + 1);

    if (isCorrect) {
      celebrateSuccess();
      const timeMs = Date.now() - startTimeRef.current;
      const basePoints = difficulty === 'hard' ? 50 : difficulty === 'medium' ? 30 : 15;
      const clueBonus = investigatedClues.length * 5;
      const speedBonus = Math.max(0, 20 - Math.floor(timeMs / 5000));
      const totalPoints = basePoints + clueBonus + speedBonus;

      setTimeout(() => {
        navigation.replace('Result', {
          correct: true,
          points: totalPoints,
          timeMs,
          cluesFound: investigatedClues.length,
          totalClues: mystery.objects.length,
          attempts,
        });
      }, 500);
    } else {
      shakeScreen();
      Alert.alert(
        '❌ Not Quite Right',
        attempts >= 2 ? `Hint: ${mystery.aiHint}` : 'Keep investigating! Try examining more objects.',
        [{ text: 'Try Again', style: 'default' }]
      );
    }
  };

  const askAIHint = () => {
    setShowHint(true);
    Alert.alert(
      '🤖 AI Detective Says:',
      mystery.aiHint,
      [{ text: 'Thanks!', onPress: () => setShowHint(false) }]
    );
  };

  if (!mystery) return null;

  const progress = (investigatedClues.length / mystery.objects.length) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={THEME.colors.primary} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{difficulty.toUpperCase()} CASE</Text>
          <Text style={styles.headerSubtitle}>🔍 {mystery.scene}</Text>
        </View>
        <TouchableOpacity style={styles.hintBtn} onPress={askAIHint}>
          <MaterialCommunityIcons name="robot" size={24} color={THEME.colors.secondary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.storyCard, { transform: [{ translateX: shakeAnimation }] }]}>
          <Text style={styles.storyTitle}>📖 The Mystery</Text>
          <Text style={styles.storyText}>{mystery.story}</Text>
        </Animated.View>

        <View style={styles.progressSection}>
          <Text style={styles.progressLabel}>
            Investigation Progress: {investigatedClues.length}/{mystery.objects.length}
          </Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>

        <Text style={styles.sectionTitle}>🔎 Investigate the Scene</Text>
        <View style={styles.objectsGrid}>
          {mystery.objects.map((object) => {
            const investigated = investigatedClues.includes(object.id);
            return (
              <TouchableOpacity
                key={object.id}
                style={[styles.objectCard, investigated && styles.objectCardInvestigated]}
                onPress={() => investigateObject(object)}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name={object.icon}
                  size={40}
                  color={investigated ? THEME.colors.success : THEME.colors.primary}
                />
                <Text style={[styles.objectName, investigated && styles.objectNameInvestigated]}>
                  {object.name}
                </Text>
                {investigated && (
                  <MaterialCommunityIcons name="check-circle" size={20} color={THEME.colors.success} style={styles.checkIcon} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.guessSection}>
          <Text style={styles.sectionTitle}>🎯 Your Final Guess</Text>
          <TextInput
            style={styles.input}
            placeholder="Who did it or what happened?"
            placeholderTextColor={THEME.colors.textSecondary}
            value={guess}
            onChangeText={setGuess}
            autoCapitalize="none"
          />
          <TouchableOpacity style={[styles.submitBtn, styles.glowEffect]} onPress={handleSubmitGuess}>
            <Text style={styles.submitText}>Submit Answer</Text>
            <MaterialCommunityIcons name="send" size={20} color={THEME.colors.background} />
          </TouchableOpacity>
        </View>

        <View style={styles.tipCard}>
          <MaterialCommunityIcons name="lightbulb-on" size={20} color={THEME.colors.secondary} />
          <Text style={styles.tipText}>
            💡 Tip: Investigate all objects for bonus points!
          </Text>
        </View>
      </ScrollView>

      {showHint && (
        <Animated.View style={[styles.hintOverlay, { opacity: successAnimation }]}>
          <MaterialCommunityIcons name="robot" size={60} color={THEME.colors.secondary} />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: THEME.colors.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.cardBorder,
  },
  backBtn: {
    padding: 8,
  },
  headerInfo: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    color: THEME.colors.primary,
    fontSize: 16,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  hintBtn: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  storyCard: {
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
    borderLeftWidth: 4,
    borderLeftColor: THEME.colors.primary,
  },
  storyTitle: {
    color: THEME.colors.primary,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  storyText: {
    color: THEME.colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
  progressSection: {
    marginBottom: 20,
  },
  progressLabel: {
    color: THEME.colors.textSecondary,
    fontSize: 12,
    marginBottom: 8,
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: THEME.colors.success,
    borderRadius: 4,
  },
  sectionTitle: {
    color: THEME.colors.text,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 16,
  },
  objectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  objectCard: {
    width: '47%',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: THEME.colors.cardBorder,
    position: 'relative',
  },
  objectCardInvestigated: {
    borderColor: THEME.colors.success,
    backgroundColor: THEME.colors.success + '10',
  },
  objectName: {
    color: THEME.colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  objectNameInvestigated: {
    color: THEME.colors.success,
  },
  checkIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  guessSection: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
    padding: 16,
    color: THEME.colors.text,
    fontSize: 16,
    marginBottom: 16,
  },
  submitBtn: {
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
  submitText: {
    color: THEME.colors.background,
    fontSize: 18,
    fontWeight: '700',
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.colors.secondary + '40',
    gap: 12,
    marginBottom: 20,
  },
  tipText: {
    color: THEME.colors.text,
    fontSize: 13,
    flex: 1,
  },
  hintOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -30 }, { translateY: -30 }],
  },
});
