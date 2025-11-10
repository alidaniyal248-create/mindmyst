# AI Task Hub - React Native (Expo Go)

Mobile app version jo aap apne phone pe Expo Go se directly run kar sakti hain.

## 📱 Setup Instructions

### Step 1: Backend Server Start Karein
Pehle backend server ko start karein (main folder mein):
```bash
cd ..
npm install
npm start
```
Server `http://localhost:3000` pe run hoga.

### Step 2: Mobile App Setup
Naye terminal mein:
```bash
cd mobile-app
npm install
```

### Step 3: Config File Update Karein
`mobile-app/config.js` file mein apna computer ka IP address dalein:

**Windows pe IP find karne ke liye:**
```bash
ipconfig
```
"IPv4 Address" dekhen (e.g., 192.168.1.100)

**Mac/Linux pe:**
```bash
ifconfig
```

Phir `config.js` mein update karein:
```javascript
export const API_URL = 'http://YOUR_IP_ADDRESS:3000/api';
// Example: 'http://192.168.1.100:3000/api'
```

### Step 4: Expo Start Karein
```bash
npm start
```

### Step 5: Expo Go App Download Karein
- **Android:** Play Store se "Expo Go" download karein
- **iOS:** App Store se "Expo Go" download karein

### Step 6: QR Code Scan Karein
- Terminal mein QR code dikhega
- Expo Go app open karein aur QR code scan karein
- App load ho jayega!

## ⚠️ Important Notes

1. **Same WiFi:** Aapka phone aur computer dono same WiFi network pe hone chahiye
2. **Firewall:** Windows firewall ko allow karein port 3000 aur 8081 ke liye
3. **IP Address:** Har baar WiFi change hone pe IP address update karna padega

## 🔐 Test Credentials

| Role     | Email            | Password  |
|----------|------------------|-----------|
| Admin    | admin@test.com   | admin123  |
| Lead     | lead@test.com    | lead123   |
| Employee | emp@test.com     | emp123    |

## 🎯 Features

✅ Login with role selection
✅ Admin Dashboard with stats
✅ Employee Dashboard with check-in/out
✅ Task management
✅ Team Lead Dashboard
✅ Real-time API integration

## 🔧 Troubleshooting

**"Network request failed" error?**
- Check if backend server is running
- Verify IP address in config.js
- Make sure phone and computer are on same WiFi
- Try disabling Windows Firewall temporarily

**App not loading?**
- Clear Expo cache: `expo start -c`
- Restart Expo Go app
- Check terminal for errors

**Can't scan QR code?**
- Manually type the URL shown in terminal into Expo Go app

## 📂 Project Structure

```
mobile-app/
├── screens/
│   ├── LoginScreen.js
│   ├── AdminDashboard.js
│   ├── EmployeeDashboard.js
│   └── TeamLeadDashboard.js
├── App.js
├── config.js
└── package.json
```

---

**Ready!** Backend start karein, IP address update karein, aur Expo Go se scan karein! 🚀
