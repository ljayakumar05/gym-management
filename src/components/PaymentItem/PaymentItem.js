import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import styles from './PaymentItem.styles';

export default function PaymentItem({
  name,
  initials,
  date,
  amount,
}) {
  return (
    <View style={styles.paymentItem}>

      {/* Member Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {initials}
        </Text>
      </View>

      {/* Member Details */}
      <View style={styles.memberDetails}>

        <Text style={styles.memberName}>
          {name}
        </Text>

        <Text style={styles.paymentDate}>
          {date}
        </Text>

      </View>

      {/* Payment Details */}
      <View style={styles.paymentDetails}>

        <Text style={styles.amount}>
          {amount}
        </Text>

        <View style={styles.statusContainer}>

          <Ionicons
            name="checkmark-circle"
            size={13}
            color="#22C55E"
          />

          <Text style={styles.status}>
            Paid
          </Text>

        </View>

      </View>

    </View>
  );
}