import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Text } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import MatchesScreen from './screens/MatchesScreen';
import MyPicksScreen from './screens/MyPicksScreen';
import LeaderboardScreen from './screens/LeaderboardScreen';
import ProfileScreen from './screens/ProfileScreen';
import { PicksProvider } from './context/PicksContext';
import { initializeFirebaseRemoteConfig } from './services/remoteConfigService';
import { initializeOneSignal } from './services/oneSignalService';

const Tab = createBottomTabNavigator();

export default function App() {
  useEffect(() => {
    const initializeServices = async () => {
      try {
        await initializeFirebaseRemoteConfig();

        await initializeOneSignal();
        
        console.log('✅ Все сервисы инициализированы');
      } catch (error) {
        console.error('❌ Ошибка инициализации сервисов:', error);
      }
    };

    initializeServices();
  }, []);
  return (
    <PicksProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor="#0a0a0a" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#0f0f0f',
              borderTopColor: '#FF6B00',
              borderTopWidth: 1,
              height: 65,
              paddingBottom: 8,
              paddingTop: 6,
            },
            tabBarActiveTintColor: '#FF6B00',
            tabBarInactiveTintColor: '#555',
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '700',
              letterSpacing: 0.5,
            },
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
              else if (route.name === 'Matches') iconName = focused ? 'football' : 'football-outline';
              else if (route.name === 'MyPicks') iconName = focused ? 'checkmark-circle' : 'checkmark-circle-outline';
              else if (route.name === 'Leaders') iconName = focused ? 'trophy' : 'trophy-outline';
              else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Главная' }} />
          <Tab.Screen name="Matches" component={MatchesScreen} options={{ title: 'Матчи' }} />
          <Tab.Screen name="MyPicks" component={MyPicksScreen} options={{ title: 'Мои пики' }} />
          <Tab.Screen name="Leaders" component={LeaderboardScreen} options={{ title: 'Рейтинг' }} />
          <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Профиль' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </PicksProvider>
  );
}
