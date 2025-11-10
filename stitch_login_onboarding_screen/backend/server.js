const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// In-memory database (replace with real DB in production)
let users = [
  { id: 1, email: 'admin@test.com', password: 'admin123', role: 'admin', name: 'Admin User' },
  { id: 2, email: 'lead@test.com', password: 'lead123', role: 'lead', name: 'Team Lead' },
  { id: 3, email: 'emp@test.com', password: 'emp123', role: 'employee', name: 'Alex Employee' }
];

let tasks = [
  { id: 1, title: 'Finalize Q3 Report Draft', dueTime: '4:00 PM', progress: 100, completed: true, assignedTo: 3 },
  { id: 2, title: 'Prepare for Client Meeting', dueTime: '11:00 AM', progress: 75, completed: false, assignedTo: 3 },
  { id: 3, title: 'Team Sync-up Call', dueTime: '2:00 PM', progress: 0, completed: false, assignedTo: 3 },
  { id: 4, title: 'Code Review - Feature X', dueTime: '3:00 PM', progress: 50, completed: false, assignedTo: 2 },
  { id: 5, title: 'Update Documentation', dueTime: '5:00 PM', progress: 30, completed: false, assignedTo: 2 }
];

let attendance = [
  { id: 1, userId: 3, checkIn: '09:02 AM', checkOut: null, date: new Date().toISOString().split('T')[0] }
];

let stats = {
  totalEmployees: 125,
  activeTasks: 42,
  dailyAttendance: 92
};

// API Routes

// Login endpoint
app.post('/api/login', (req, res) => {
  const { email, password, role } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password && u.role === role);
  
  if (user) {
    res.json({ 
      success: true, 
      message: 'Login successful',
      user: { id: user.id, email: user.email, role: user.role, name: user.name }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Get dashboard stats (Admin only)
app.get('/api/stats', (req, res) => {
  res.json(stats);
});

// Get tasks for user
app.get('/api/tasks/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const userTasks = tasks.filter(t => t.assignedTo === userId);
  res.json(userTasks);
});

// Get all tasks (Admin/Lead)
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Update task
app.put('/api/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex !== -1) {
    tasks[taskIndex] = { ...tasks[taskIndex], ...req.body };
    res.json({ success: true, task: tasks[taskIndex] });
  } else {
    res.status(404).json({ success: false, message: 'Task not found' });
  }
});

// Create new task
app.post('/api/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    ...req.body,
    completed: false,
    progress: 0
  };
  tasks.push(newTask);
  res.json({ success: true, task: newTask });
});

// Get attendance for user
app.get('/api/attendance/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const today = new Date().toISOString().split('T')[0];
  const userAttendance = attendance.find(a => a.userId === userId && a.date === today);
  res.json(userAttendance || null);
});

// Check-in
app.post('/api/attendance/checkin', (req, res) => {
  const { userId } = req.body;
  const today = new Date().toISOString().split('T')[0];
  const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  
  const newAttendance = {
    id: attendance.length + 1,
    userId,
    checkIn: now,
    checkOut: null,
    date: today
  };
  
  attendance.push(newAttendance);
  res.json({ success: true, attendance: newAttendance });
});

// Check-out
app.post('/api/attendance/checkout', (req, res) => {
  const { userId } = req.body;
  const today = new Date().toISOString().split('T')[0];
  const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  
  const attendanceIndex = attendance.findIndex(a => a.userId === userId && a.date === today);
  
  if (attendanceIndex !== -1) {
    attendance[attendanceIndex].checkOut = now;
    res.json({ success: true, attendance: attendance[attendanceIndex] });
  } else {
    res.status(404).json({ success: false, message: 'No check-in found' });
  }
});

// Serve frontend pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/admin-dashboard.html'));
});

app.get('/employee', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/employee-dashboard.html'));
});

app.get('/lead', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/team-lead-dashboard.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`\n📝 Test Credentials:`);
  console.log(`   Admin: admin@test.com / admin123`);
  console.log(`   Lead:  lead@test.com / lead123`);
  console.log(`   Employee: emp@test.com / emp123`);
});
