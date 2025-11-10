import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';
import { API_URL } from '../config';

export default function TeamLeadDashboard({ route, navigation }) {
  const { user } = route.params;
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/tasks/${user.id}`);
      setTasks(response.data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hello, {user.name}</Text>
        <TouchableOpacity onPress={() => navigation.replace('Login')}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>My Team Tasks</Text>
          <Text style={styles.cardValue}>{tasks.length}</Text>
        </View>

        <Text style={styles.sectionTitle}>Team Tasks</Text>

        {tasks.map((task) => (
          <View key={task.id} style={styles.taskCard}>
            <View style={styles.taskHeader}>
              <Text style={styles.taskTitle}>{task.title}</Text>
              <View style={[styles.badge, task.completed ? styles.badgeDone : styles.badgeProgress]}>
                <Text style={styles.badgeText}>{task.completed ? 'Done' : 'In Progress'}</Text>
              </View>
            </View>
            <Text style={styles.taskDue}>Due: {task.dueTime}</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${task.progress}%` }]} />
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Text style={styles.navTextActive}>Dashboard</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Tasks</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Team</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 50 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFF' },
  logoutText: { color: '#00FFFF', fontSize: 14 },
  content: { flex: 1, padding: 20 },
  card: { backgroundColor: 'rgba(47, 47, 68, 0.4)', borderRadius: 16, padding: 24, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)' },
  cardLabel: { color: '#999', fontSize: 16, marginBottom: 8 },
  cardValue: { color: '#FFF', fontSize: 36, fontWeight: 'bold' },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  taskCard: { backgroundColor: 'rgba(47, 47, 68, 0.4)', borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)' },
  taskHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  taskTitle: { color: '#FFF', fontSize: 16, fontWeight: '500', flex: 1 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  badgeDone: { backgroundColor: 'rgba(34, 197, 94, 0.2)' },
  badgeProgress: { backgroundColor: 'rgba(234, 179, 8, 0.2)' },
  badgeText: { fontSize: 10, fontWeight: '600', color: '#FFF' },
  taskDue: { color: '#999', fontSize: 12, marginBottom: 8 },
  progressBar: { height: 4, backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 2 },
  progressFill: { height: '100%', backgroundColor: '#00FFFF', borderRadius: 2 },
  bottomNav: { flexDirection: 'row', backgroundColor: 'rgba(0, 0, 0, 0.3)', paddingVertical: 12, borderTopWidth: 1, borderTopColor: 'rgba(255, 255, 255, 0.1)' },
  navItem: { flex: 1, alignItems: 'center' },
  navText: { color: '#666', fontSize: 12 },
  navTextActive: { color: '#6C63FF', fontSize: 12, fontWeight: 'bold' }
});
