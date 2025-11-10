import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import axios from 'axios';
import { API_URL } from '../config';

export default function EmployeeDashboard({ route, navigation }) {
  const { user } = route.params;
  const [tasks, setTasks] = useState([]);
  const [attendance, setAttendance] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [tasksRes, attendanceRes] = await Promise.all([
        axios.get(`${API_URL}/tasks/${user.id}`),
        axios.get(`${API_URL}/attendance/${user.id}`)
      ]);
      setTasks(tasksRes.data);
      setAttendance(attendanceRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const toggleAttendance = async () => {
    try {
      if (!attendance || !attendance.checkIn) {
        const response = await axios.post(`${API_URL}/attendance/checkin`, { userId: user.id });
        setAttendance(response.data.attendance);
      } else {
        const response = await axios.post(`${API_URL}/attendance/checkout`, { userId: user.id });
        setAttendance(response.data.attendance);
      }
    } catch (error) {
      console.error('Error toggling attendance:', error);
    }
  };

  const toggleTask = async (taskId, completed) => {
    try {
      await axios.put(`${API_URL}/tasks/${taskId}`, {
        completed,
        progress: completed ? 100 : 0
      });
      loadData();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Good Morning, {user.name}</Text>
        <TouchableOpacity onPress={() => navigation.replace('Login')}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Attendance</Text>
          <View style={styles.attendanceRow}>
            <Text style={styles.attendanceText}>
              {attendance?.checkIn ? `Checked-in at: ${attendance.checkIn}` : 'Not checked in'}
            </Text>
            <TouchableOpacity 
              style={styles.attendanceButton} 
              onPress={toggleAttendance}
              disabled={attendance?.checkOut}
            >
              <Text style={styles.attendanceButtonText}>
                {attendance?.checkIn ? 'Check-Out' : 'Check-In'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Today's Tasks ({completedCount}/{tasks.length} Completed)
        </Text>

        {tasks.map((task) => (
          <View key={task.id} style={styles.taskCard}>
            <View style={styles.taskRow}>
              <Switch
                value={task.completed}
                onValueChange={(value) => toggleTask(task.id, value)}
                trackColor={{ false: '#333', true: '#00BFFF' }}
                thumbColor={task.completed ? '#FFF' : '#999'}
              />
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskDue}>Due: {task.dueTime}</Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${task.progress}%` }]} />
            </View>
          </View>
        ))}

        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>💡 AI Insight</Text>
          <Text style={styles.insightText}>
            Tip: Try the Pomodoro Technique for deep focus tasks. Work in 25-minute intervals with short breaks.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Text style={styles.navTextActive}>Dashboard</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Calendar</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Team</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Profile</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  logoutText: {
    color: '#00BFFF',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  cardTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  attendanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attendanceText: {
    color: '#A9A9A9',
    fontSize: 14,
  },
  attendanceButton: {
    backgroundColor: '#00BFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  attendanceButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  taskCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  taskInfo: {
    flex: 1,
    marginLeft: 12,
  },
  taskTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '500',
  },
  taskDue: {
    color: '#A9A9A9',
    fontSize: 12,
    marginTop: 4,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(0, 191, 255, 0.2)',
    borderRadius: 2,
    marginTop: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00BFFF',
    borderRadius: 2,
  },
  insightCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    marginBottom: 20,
  },
  insightTitle: {
    color: '#00BFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  insightText: {
    color: '#A9A9A9',
    fontSize: 14,
    lineHeight: 20,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(42, 42, 42, 0.8)',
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
    color: '#00BFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
