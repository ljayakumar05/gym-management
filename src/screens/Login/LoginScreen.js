 import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput, 
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';

import styles from './Login.styles';
import COLORS from '../../constants/colors';

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {

  if (email.trim() === '' || password.trim() === '') {
    Alert.alert('Error', 'Please enter email and password');
    return;
  }

  navigation.replace('Dashboard');

};

  return (
    <KeyboardAvoidingView
    style={styles.keyboardContainer}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
 
      <View style={styles.container}>

      <Image
        source={require('../../../assets/logo-jk.png')}
        style={styles.loginLogo}
        resizeMode="contain"
        />

      <Text style={styles.title}>
        Welcome Back
      </Text>

      <Text style={styles.subtitle}>
        Admin Login
      </Text>

      <Text style={styles.label}>
        Email Address
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        placeholderTextColor={COLORS.textSecondary}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>
        Password
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        placeholderTextColor={COLORS.textSecondary}
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
      style={styles.button}
      onPress={handleLogin}
      >
      <Text style={styles.buttonText}>
      Login
      </Text>
      </TouchableOpacity>

    </View>

    </ScrollView>
  </KeyboardAvoidingView>
);
}