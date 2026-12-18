import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import styles from './StatCard.styles';

export default function StatCard({ 
  title,
  value,
  icon,
  color,
}) { 
  return (
    <View style={styles.card}>

      <View style={[
        styles.iconContainer,
        { backgroundColor: color + '22' }
      ]}>
        <Ionicons
          name={icon}
          size={25}
          color={color}
        />
      </View>

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.value}>
        {value}
      </Text>

    </View>
  );
}