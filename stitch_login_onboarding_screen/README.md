# AI Task Hub - Full Stack Application

Complete task management system with Admin, Team Lead, and Employee dashboards.

## 🚀 Quick Start

### Prerequisites
- Node.js installed (v14 or higher)

### Installation & Running

1. **Install dependencies:**
```bash
npm install
```

2. **Start the server:**
```bash
npm start
```

3. **Open browser:**
```
http://localhost:3000
```

## 🔐 Test Credentials

| Role     | Email            | Password  |
|----------|------------------|-----------|
| Admin    | admin@test.com   | admin123  |
| Lead     | lead@test.com    | lead123   |
| Employee | emp@test.com     | emp123    |

## 📁 Project Structure

```
├── backend/
│   └── server.js          # Express API server
├── frontend/
│   ├── login.html         # Login page
│   ├── admin-dashboard.html
│   ├── employee-dashboard.html
│   └── team-lead-dashboard.html
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/login` - User login

### Dashboard Stats
- `GET /api/stats` - Get admin dashboard stats

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:userId` - Get user tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task

### Attendance
- `GET /api/attendance/:userId` - Get user attendance
- `POST /api/attendance/checkin` - Check-in
- `POST /api/attendance/checkout` - Check-out

## ✨ Features

### Admin Dashboard
- View total employees count
- Monitor active tasks
- Track daily attendance percentage
- Real-time stats from backend

### Employee Dashboard
- Check-in/Check-out functionality
- View assigned tasks
- Mark tasks as complete
- Track task progress

### Team Lead Dashboard
- View team tasks
- Monitor task progress
- Track team performance

## 🛠️ Configuration

### CORS
Already configured in `backend/server.js` to allow all origins for development.

### Port
Default port is `3000`. Change in `backend/server.js`:
```javascript
const PORT = 3000; // Change this
```

## 📝 Notes

- Data is stored in-memory (resets on server restart)
- For production, replace with a real database (MongoDB, PostgreSQL, etc.)
- Add authentication tokens (JWT) for production
- Implement proper error handling and validation

## 🔧 Troubleshooting

**Server not starting?**
- Make sure Node.js is installed: `node --version`
- Check if port 3000 is available
- Run `npm install` again

**API not working?**
- Check if server is running on http://localhost:3000
- Open browser console (F12) to see errors
- Verify CORS is enabled

## 🎯 Next Steps (Optional Improvements)

1. Add database (MongoDB/PostgreSQL)
2. Implement JWT authentication
3. Add task assignment feature
4. Create reports and analytics
5. Add real-time notifications
6. Implement file upload for tasks
7. Add email notifications
8. Create mobile responsive design improvements

---

**Ready to run!** Just execute `npm start` and open http://localhost:3000
