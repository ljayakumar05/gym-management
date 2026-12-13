import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>JASWA FITNESS GYM</Text>
      <Text style={styles.subtitle}>
        Gym Management System
      </Text>
      <Text style={styles.welcome}>
        Welcome to JASWA FITNESS GYM!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#F97316',
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 20,
  },
  welcome: {
    color: '#FFFFFF',
    padding: 20,
    fontSize: 18,
  }
});