import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// Screens
import LoginScreen from './app/screens/LoginScreen';
import SignupScreen from './app/screens/SignupScreen';
import NewHomeScreen from './app/screens/NewHomeScreen';
import ModeSelectionScreen from './app/screens/ModeSelectionScreen';
import GameScreen from './app/screens/GameScreen';
import InteractiveGameScreen from './app/screens/InteractiveGameScreen';
import DetectiveGameScreen from './app/screens/DetectiveGameScreen';
import ResultScreen from './app/screens/ResultScreen';
import ProfileScreen from './app/screens/ProfileScreen';
import SettingsScreen from './app/screens/SettingsScreen';
import MultiplayerScreen from './app/screens/MultiplayerScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ 
          headerShown: false, 
          contentStyle: { backgroundColor: '#000000' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Home" component={NewHomeScreen} />
        <Stack.Screen name="ModeSelection" component={ModeSelectionScreen} />
        <Stack.Screen name="Game" component={DetectiveGameScreen} />
        <Stack.Screen name="Result" component={ResultScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Multiplayer" component={MultiplayerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}



