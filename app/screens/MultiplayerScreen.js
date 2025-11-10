import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../config/theme';

export default function MultiplayerScreen({ navigation }) {
  const [roomCode, setRoomCode] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const createRoom = () => {
    // TODO: Implement Firebase room creation
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigation.navigate('MultiplayerLobby', { roomCode: code, isHost: true });
  };

  const joinRoom = () => {
    if (!roomCode) return;
    // TODO: Implement Firebase room joining
    navigation.navigate('MultiplayerLobby', { roomCode, isHost: false });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={28} color={THEME.colors.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Two Player Mode</Text>
        <Text style={styles.subtitle}>Race against a friend!</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.modeCard}>
          <MaterialCommunityIcons name="plus-circle" size={64} color={THEME.colors.primary} />
          <Text style={styles.modeTitle}>Create Room</Text>
          <Text style={styles.modeDescription}>
            Start a new game and share the room code with your friend
          </Text>
          <TouchableOpacity style={[styles.primaryBtn, styles.glowEffect]} onPress={createRoom}>
            <Text style={styles.primaryText}>Create New Room</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.modeCard}>
          <MaterialCommunityIcons name="login" size={64} color={THEME.colors.secondary} />
          <Text style={styles.modeTitle}>Join Room</Text>
          <Text style={styles.modeDescription}>
            Enter the room code shared by your friend
          </Text>
          
          <View style={styles.inputWrapper}>
            <MaterialCommunityIcons name="key" size={20} color={THEME.colors.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter Room Code"
              placeholderTextColor={THEME.colors.textSecondary}
              value={roomCode}
              onChangeText={(text) => setRoomCode(text.toUpperCase())}
              autoCapitalize="characters"
              maxLength={6}
            />
          </View>

          <TouchableOpacity 
            style={[styles.secondaryBtn, !roomCode && styles.disabledBtn]} 
            onPress={joinRoom}
            disabled={!roomCode}
          >
            <Text style={styles.secondaryText}>Join Room</Text>
          </TouchableOpacity>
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
  content: {
    flexGrow: 1,
  },
  modeCard: {
    backgroundColor: THEME.colors.cardBg,
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
    marginBottom: 24,
  },
  modeTitle: {
    color: THEME.colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginTop: 16,
    marginBottom: 8,
  },
  modeDescription: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  primaryBtn: {
    backgroundColor: THEME.colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  glowEffect: {
    ...THEME.shadows.glow,
  },
  primaryText: {
    color: THEME.colors.background,
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: THEME.colors.secondary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  secondaryText: {
    color: THEME.colors.background,
    fontSize: 16,
    fontWeight: '700',
  },
  disabledBtn: {
    opacity: 0.5,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: THEME.colors.cardBorder,
  },
  dividerText: {
    color: THEME.colors.textSecondary,
    marginHorizontal: 16,
    fontSize: 14,
    fontWeight: '600',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.colors.cardBorder,
    marginBottom: 16,
    paddingHorizontal: 16,
    width: '100%',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: THEME.colors.text,
    paddingVertical: 16,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 2,
  },
});
