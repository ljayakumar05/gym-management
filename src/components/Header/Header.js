import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import styles from './Header.styles';

export default function Header() {
  return (
    <View style={styles.header}>

      {/* Left Section */}
      <View style={styles.leftSection}>

        {/* Gym Logo */}
        <Image
          source={require('../../../assets/logo-jk.png')}
          style={styles.logo}
        />

        {/* Vertical Divider */}
        <View style={styles.divider} />

        {/* Gym Title */}
        <View style={styles.titleContainer}>

          <Text style={styles.title}>
            JASWA{' '}
            <Text style={styles.highlight}>
              FITNESS GYM
            </Text>
          </Text>

          <Text style={styles.subtitle}>
            Admin Dashboard
          </Text>

        </View>

      </View>

      {/* Notification Button */}
      <TouchableOpacity
        style={styles.notificationButton}
        onPress={() => Alert.alert('Notifications')}
      >
        <Ionicons
          name="notifications-outline"
          size={26}
          color="#FFFFFF"
        />


        <View style={styles.notificationDot} />

      </TouchableOpacity>

    </View>
  );
}