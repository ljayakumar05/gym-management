import React from 'react';
import { View, Text } from 'react-native';
import styles from './Dashboard.styles';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Welcome, Admin!
      </Text>

      <Text style={styles.subtitle}>
        JASWA FITNESS GYM
      </Text>

    </View>
  );
}