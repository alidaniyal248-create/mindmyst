import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated, Modal, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../config/theme';

export default function DetectiveGameScreen({ navigation, route }) {
  const difficulty = route?.params?.difficulty ?? 'easy';
  const level = route?.params?.level ?? 1;
  
  const [mystery, setMystery] = useState(null);
  const [revealedHints, setRevealedHints] = useState([]);
  const [selectedSuspect, setSelectedSuspect] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [attempts, setAttempts] = useState(0);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    loadMystery();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const loadMystery = () => {
    // Sample mysteries with suspects
    const mysteries = {
      easy: [
        {
          id: 'easy-1',
          level: 1,
          story: '🍪 The Case of the Missing Cookies\n\nMrs. Johnson baked fresh chocolate chip cookies and left them on the kitchen counter. When she returned 10 minutes later, the entire jar was empty! Only crumbs remained, leading from the kitchen to the living room.',
          hints: [
            '🔍 Hint 1: Small crumbs were found near the couch',
            '🔍 Hint 2: A half-empty glass of milk was on the coffee table',
            '🔍 Hint 3: The TV was on, showing a cartoon channel',
            '🔍 Hint 4: The family dog was sleeping in the backyard the whole time',
          ],
          suspects: [
            {
              id: 'child',
              name: 'Tommy (Son)',
              bio: '8 years old, loves cookies and cartoons',
              avatar: '👦',
              isCorrect: true,
            },
            {
              id: 'dad',
              name: 'Mr. Johnson',
              bio: 'Father, was working in his office',
              avatar: '👨',
              isCorrect: false,
            },
            {
              id: 'dog',
              name: 'Max (Dog)',
              bio: 'Family pet, loves treats',
              avatar: '🐕',
              isCorrect: false,
            },
            {
              id: 'sister',
              name: 'Emma (Daughter)',
              bio: '15 years old, was at soccer practice',
              avatar: '👧',
              isCorrect: false,
            },
          ],
          correctAnswer: 'child',
          aiResponses: {
            correct: '🎉 Brilliant! Tommy ate the cookies while watching cartoons. The crumbs, milk, and TV were all clues pointing to him!',
            wrong: '🤔 Not quite... Think about who would leave crumbs, drink milk, and watch cartoons.',
            closer: '🔍 You\'re getting warmer! Look at the clues about the TV and milk again.',
          },
        },
      ],
      medium: [
        {
          id: 'medium-1',
          level: 1,
          story: '🖼️ The Museum Heist\n\nA priceless painting vanished from the City Museum last night. Security cameras mysteriously stopped working at 11 PM. The frame was found carefully removed and placed on the floor. No alarms were triggered.',
          hints: [
            '🔍 Hint 1: The ventilation shaft cover was found slightly open',
            '🔍 Hint 2: A janitor\'s cart was seen leaving the building at 11:30 PM',
            '🔍 Hint 3: The security guard was on his regular patrol route',
            '🔍 Hint 4: The museum director had left at 6 PM as usual',
          ],
          suspects: [
            {
              id: 'janitor',
              name: 'Carlos (Janitor)',
              bio: 'Works night shift, has access to all areas',
              avatar: '🧹',
              isCorrect: true,
            },
            {
              id: 'guard',
              name: 'Officer Blake',
              bio: 'Security guard, 10 years of service',
              avatar: '👮',
              isCorrect: false,
            },
            {
              id: 'director',
              name: 'Dr. Smith',
              bio: 'Museum director, art expert',
              avatar: '👔',
              isCorrect: false,
            },
            {
              id: 'visitor',
              name: 'Mystery Visitor',
              bio: 'Last visitor seen at closing time',
              avatar: '🎭',
              isCorrect: false,
            },
          ],
          correctAnswer: 'janitor',
          aiResponses: {
            correct: '🎉 Excellent detective work! Carlos used his access and knowledge to steal the painting through the ventilation system!',
            wrong: '🤔 Think about who has access to all areas and could move freely without suspicion...',
            closer: '🔍 Good thinking! Consider who was there late at night with full building access.',
          },
        },
      ],
      hard: [
        {
          id: 'hard-1',
          level: 1,
          story: '🔐 The Midnight Safe Mystery\n\nEvery night at exactly midnight, Mr. Peterson\'s office safe opens by itself. No one is in the building. The safe has a mechanical combination lock that requires precise timing. This has been happening for exactly one week.',
          hints: [
            '🔍 Hint 1: The office building is next to train tracks',
            '🔍 Hint 2: A freight train passes by at midnight every night',
            '🔍 Hint 3: The safe is an old mechanical model, very sensitive',
            '🔍 Hint 4: The building shakes slightly when the train passes',
          ],
          suspects: [
            {
              id: 'vibration',
              name: 'Train Vibrations',
              bio: 'Physical phenomenon, not a person',
              avatar: '🚂',
              isCorrect: true,
            },
            {
              id: 'employee',
              name: 'Sarah (Employee)',
              bio: 'Office manager, has safe combination',
              avatar: '👩‍💼',
              isCorrect: false,
            },
            {
              id: 'security',
              name: 'Night Security',
              bio: 'Guards the building at night',
              avatar: '🛡️',
              isCorrect: false,
            },
            {
              id: 'ghost',
              name: 'Supernatural',
              bio: 'Paranormal activity?',
              avatar: '👻',
              isCorrect: false,
            },
          ],
          correctAnswer: 'vibration',
          aiResponses: {
            correct: '🎉 Genius! The train vibrations at midnight cause the sensitive mechanical lock to open. Pure physics!',
            wrong: '🤔 This isn\'t about a person... Think about what happens at midnight every night.',
            closer: '🔍 You\'re on the right track! Consider the physical environment and timing.',
          },
        },
      ],
    };

    const mysteryList = mysteries[difficulty] || mysteries.easy;
    const selectedMystery = mysteryList[level - 1] || mysteryList[0];
    setMystery(selectedMystery);
    startTimeRef.current = Date.now();
  };

  const revealNextHint = () => {
    if (revealedHints.length < mystery.hints.length) {
      setRevealedHints([...revealedHints, mystery.hints[revealedHints.length]]);
    }
  };

  const shakeScreen = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleSuspectSelect = (suspect) => {
    setSelectedSuspect(suspect);
    setAttempts(attempts + 1);
    
    const correct = suspect.isCorrect;
    setIsCorrect(correct);

    if (correct) {
      setFeedbackMessage(mystery.aiResponses.correct);
      setShowFeedback(true);
      
      // Navigate to result after 3 seconds
      setTimeout(() => {
        const timeMs = Date.now() - startTimeRef.current;
        const basePoints = difficulty === 'hard' ? 50 : difficulty === 'medium' ? 30 : 15;
        const hintPenalty = revealedHints.length * 2;
        const attemptPenalty = (attempts - 1) * 5;
        const speedBonus = Math.max(0, 20 - Math.floor(timeMs / 5000));
        const totalPoints = Math.max(5, basePoints - hintPenalty - attemptPenalty + speedBonus);

        navigation.replace('Result', {
          correct: true,
          points: totalPoints,
          timeMs,
          hintsUsed: revealedHints.length,
          totalHints: mystery.hints.length,
          attempts,
          level,
          difficulty,
        });
      }, 3000);
    } else {
      shakeScreen();
      const message = attempts === 1 ? mystery.aiResponses.wrong : mystery.aiResponses.closer;
      setFeedbackMessage(message);
      setShowFeedback(true);
      
      setTimeout(() => {
        setShowFeedback(false);
        setSelectedSuspect(null);
      }, 3000);
    }
  };

  if (!mystery) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={THEME.colors.primary} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{difficulty.toUpperCase()} - LEVEL {level}</Text>
          <Text style={styles.headerSubtitle}>🕵️ Detective Case</Text>
        </View>
        <View style={styles.hintBadge}>
          <MaterialCommunityIcons name="lightbulb" size={16} color={THEME.colors.secondary} />
          <Text style={styles.hintCount}>{revealedHints.length}/{mystery.hints.length}</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.storyCard, { opacity: fadeAnim, transform: [{ translateX: shakeAnim }] }]}>
          <View style={styles.storyHeader}>
            <MaterialCommunityIcons name="book-open-variant" size={24} color={THEME.colors.primary} />
            <Text style={styles.storyTitle}>The Mystery</Text>
          </View>
          <Text style={styles.storyText}>{mystery.story}</Text>
        </Animated.View>

        <View style={styles.hintsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🔍 Clues & Hints</Text>
            {revealedHints.length < mystery.hints.length && (
              <TouchableOpacity style={styles.revealBtn} onPress={revealNextHint}>
                <MaterialCommunityIcons name="eye" size={16} color={THEME.colors.primary} />
                <Text style={styles.revealText}>Reveal Hint</Text>
              </TouchableOpacity>
            )}
          </View>

          {revealedHints.map((hint, index) => (
            <Animated.View
              key={index}
              style={[styles.hintCard, {
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                }],
              }]}
            >
              <Text style={styles.hintText}>{hint}</Text>
            </Animated.View>
          ))}

          {revealedHints.length === 0 && (
            <View style={styles.noHintsCard}>
              <MaterialCommunityIcons name="lock" size={32} color={THEME.colors.textSecondary} />
              <Text style={styles.noHintsText}>Tap "Reveal Hint" to get clues</Text>
            </View>
          )}
        </View>

        <View style={styles.suspectsSection}>
          <Text style={styles.sectionTitle}>👥 Suspects</Text>
          <Text style={styles.sectionSubtitle}>Tap on a suspect to make your guess</Text>

          <View style={styles.suspectsGrid}>
            {mystery.suspects.map((suspect) => (
              <TouchableOpacity
                key={suspect.id}
                style={[
                  styles.suspectCard,
                  selectedSuspect?.id === suspect.id && styles.suspectCardSelected,
                ]}
                onPress={() => handleSuspectSelect(suspect)}
                activeOpacity={0.7}
                disabled={showFeedback}
              >
                <View style={[
                  styles.avatarContainer,
                  selectedSuspect?.id === suspect.id && (isCorrect ? styles.avatarCorrect : styles.avatarWrong),
                ]}>
                  <Text style={styles.avatar}>{suspect.avatar}</Text>
                </View>
                <Text style={styles.suspectName}>{suspect.name}</Text>
                <Text style={styles.suspectBio}>{suspect.bio}</Text>
                
                {selectedSuspect?.id === suspect.id && (
                  <View style={styles.selectionIndicator}>
                    <MaterialCommunityIcons
                      name={isCorrect ? 'check-circle' : 'close-circle'}
                      size={24}
                      color={isCorrect ? THEME.colors.success : THEME.colors.danger}
                    />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.tipCard}>
          <MaterialCommunityIcons name="information" size={20} color={THEME.colors.primary} />
          <Text style={styles.tipText}>
            💡 Use fewer hints and solve faster for more points!
          </Text>
        </View>
      </ScrollView>

      <Modal visible={showFeedback} transparent animationType="fade">
        <View style={styles.feedbackOverlay}>
          <Animated.View style={[styles.feedbackCard, { opacity: fadeAnim }]}>
            <MaterialCommunityIcons
              name={isCorrect ? 'check-circle' : 'alert-circle'}
              size={60}
              color={isCorrect ? THEME.colors.success : THEME.colors.danger}
            />
            <Text style={styles.feedbackTitle}>
              {isCorrect ? '🎉 Mystery Solved!' : '🤔 Not Quite...'}
            </Text>
            <Text style={styles.feedbackMessage}>{feedbackMessage}</Text>
            {isCorrect && (
              <Text style={styles.feedbackSubtext}>Calculating your score...</Text>
            )}
          </Animated.View>
        </View>
      </Modal>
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
    fontSize: 14,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  hintBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.secondary + '20',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  hintCount: {
    color: THEME.colors.secondary,
    fontSize: 12,
    fontWeight: '700',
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
  storyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  storyTitle: {
    color: THEME.colors.primary,
    fontSize: 18,
    fontWeight: '800',
  },
  storyText: {
    color: THEME.colors.text,
    fontSize: 15,
    lineHeight: 24,
  },
  hintsSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: THEME.colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 13,
    marginBottom: 16,
  },
  revealBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.primary + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  revealText: {
    color: THEME.colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  hintCard: {
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: THEME.colors.success + '40',
    borderLeftWidth: 3,
    borderLeftColor: THEME.colors.success,
  },
  hintText: {
    color: THEME.colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
  noHintsCard: {
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
    borderStyle: 'dashed',
  },
  noHintsText: {
    color: THEME.colors.textSecondary,
    fontSize: 13,
    marginTop: 8,
  },
  suspectsSection: {
    marginBottom: 24,
  },
  suspectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  suspectCard: {
    width: '47%',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: THEME.colors.cardBorder,
    position: 'relative',
  },
  suspectCardSelected: {
    borderColor: THEME.colors.primary,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: THEME.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 3,
    borderColor: THEME.colors.cardBorder,
  },
  avatarCorrect: {
    borderColor: THEME.colors.success,
    backgroundColor: THEME.colors.success + '20',
  },
  avatarWrong: {
    borderColor: THEME.colors.danger,
    backgroundColor: THEME.colors.danger + '20',
  },
  avatar: {
    fontSize: 40,
  },
  suspectName: {
    color: THEME.colors.text,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  suspectBio: {
    color: THEME.colors.textSecondary,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
  },
  selectionIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.colors.primary + '40',
    gap: 12,
    marginBottom: 20,
  },
  tipText: {
    color: THEME.colors.text,
    fontSize: 13,
    flex: 1,
  },
  feedbackOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  feedbackCard: {
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
  },
  feedbackTitle: {
    color: THEME.colors.text,
    fontSize: 24,
    fontWeight: '900',
    marginTop: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  feedbackMessage: {
    color: THEME.colors.textSecondary,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  feedbackSubtext: {
    color: THEME.colors.primary,
    fontSize: 13,
    marginTop: 16,
  },
});
