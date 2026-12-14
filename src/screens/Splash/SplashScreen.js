 import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

import styles from './Splash.styles';
import COLORS from '../../constants/colors';

export default function SplashScreen({ navigation }) {

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 8000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>

      <StatusBar
        barStyle="light-content"
      />

      <View style={styles.content}>

        <Image
        source={require('../../../assets/logo-jk.png')}
        style={styles.logo}
        resizeMode="contain"
        />

        <Text style={styles.title}>
          JASWA FITNESS GYM
        </Text>

        <Text style={styles.subtitle}>
          Management System
        </Text>

        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.loader}
        />

      </View>

      <Text style={styles.version}>
        Version 1.0.0
      </Text>

    </View>
  );
}