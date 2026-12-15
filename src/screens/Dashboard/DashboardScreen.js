import React from 'react';
import { View, Text } from 'react-native';
import styles from './Dashboard.styles';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Welcome, Admin! JAI 
      </Text>

      <Text style={styles.subtitle}>
        JASWA FITNESS GYM <br />
        Thirunindravur, Chennai - 602024
      </Text>

    </View>
  );
}