import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import styles from './QuickAction.styles';

export default function QuickAction({
  title,
  icon,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={onPress}
    >

      <Ionicons
        name={icon}
        size={30}
        color="#F97316"
      />

      <Text style={styles.title}>
        {title}
      </Text>

    </TouchableOpacity>
  );
}