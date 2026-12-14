import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from './src/screens/Splash/SplashScreen';

import LoginScreen from './src/screens/Login/LoginScreen';

import DashboardScreen from './src/screens/Dashboard/DashboardScreen';

const Stack = createNativeStackNavigator();

export default function App() {

  return (
    <NavigationContainer>

    <Stack.Navigator
    initialRouteName="Splash"
    screenOptions={{
    headerShown: false, 
    contentStyle: {
      backgroundColor: '#121212',
    },
  }}
>

        <Stack.Screen
          name="Splash"
          component={SplashScreen}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}