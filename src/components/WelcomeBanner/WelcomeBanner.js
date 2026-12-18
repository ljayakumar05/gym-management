 import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
    import styles from './WelcomeBanner.styles';

export default function WelcomeBanner() { 
  return (
    <View style={styles.header}>

      {/* Left Section */}
      <View style={styles.leftSection}>

        {/* Vertical Divider */}
        {/* <View style={styles.divider} /> */}

        {/* Gym Title */}
        <View style={styles.titleContainer}>

          <Text style={styles.title}>
            Welcome,{' '}
            <Text style={styles.highlight}>
              Admin! 👋
            </Text>
          </Text>

          <Text style={styles.subtitle}>
            Here's your gym overview today.
          </Text>

          <Text style={styles.subtitle}>
            Thursday, 17 December 2026
          </Text>  
        </View>

        {/* Notification Button */}
      <TouchableOpacity
        style={styles.notificationButton}
        onPress={() => Alert.alert('Welcome to Jaswa Fitness Gym!')}
      >
           {/* Gym Logo */}
        <Image
          source={require('../../../assets/gym-image.png')}
          style={styles.logo}
        /> 

        </TouchableOpacity>
      </View>

    </View>
  );
}