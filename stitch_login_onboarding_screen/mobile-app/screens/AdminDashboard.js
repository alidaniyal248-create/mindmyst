import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';
import { API_URL } from '../config';

export default function AdminDashboard({ route, navigation }) {
  const { user } = route.params;
  const [stats, setStats] = useState({ totalEmployees: 0, activeTasks: 0, dailyAttendance: 0 });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Error loading stats:', error);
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
          <Text style={styles.cardLabel}>Total Employees</Text>
          <Text style={styles.cardValue}>{stats.totalEmployees}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Active Tasks</Text>
          <Text style={styles.cardValue}>{stats.activeTasks}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Daily Attendance</Text>
          <Text style={styles.cardValue}>{stats.dailyAttendance}%</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Text style={styles.navTextActive}>Dashboard</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Tasks</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Employees</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Reports</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  logoutText: {
    color: '#00FFFF',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: 'rgba(47, 47, 68, 0.4)',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardLabel: {
    color: '#999',
    fontSize: 16,
    marginBottom: 8,
  },
  cardValue: {
    color: '#FFF',
    fontSize: 36,
    fontWeight: 'bold',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
  },
  navText: {
    color: '#666',
    fontSize: 12,
  },
  navTextActive: {
    color: '#6C63FF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
