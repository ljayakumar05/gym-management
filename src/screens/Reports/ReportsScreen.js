import React from 'react';
import { View, Text } from 'react-native';

export default function ReportsScreen() {
  return (
    <View style={{
      flex: 1,
      backgroundColor: '#121212',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <Text style={{ color: '#FFFFFF', fontSize: 24 }}>
        Reports Screen
      </Text>
    </View>
  );
}