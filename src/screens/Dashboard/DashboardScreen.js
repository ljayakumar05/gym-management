import React from "react";
import { View, Text, ScrollView, Alert } from "react-native";

import Header from "../../components/Header/Header";
import WelcomeBanner from "../../components/WelcomeBanner/WelcomeBanner";
import StatCard from "../../components/StatCard/StatCard";
import QuickAction from "../../components/QuickAction/QuickAction";
import PaymentItem from "../../components/PaymentItem/PaymentItem";

import { TouchableOpacity } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import styles from "./Dashboard.styles";

export default function DashboardScreen({ navigation }) {
  const recentPayments = [
    {
      id: 1,
      name: "Arun Kumar",
      initials: "AK",
      date: "18 Dec 2026",
      amount: "600",
    },
    {
      id: 2,
      name: "Vijay Kumar",
      initials: "VK",
      date: "17 Dec 2026",
      amount: "₹800",
    },
    {
      id: 3,
      name: "Prakash",
      initials: "P",
      date: "17 Dec 2026",
      amount: "₹800",
    },
    {
      id: 4,
      name: "Suresh",
      initials: "S",
      date: "16 Dec 2026",
      amount: "₹600",
    },
  ];

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* <WelcomeBanner /> */}
        <WelcomeBanner />

        {/* Statistics Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <StatCard
              title="Total Members"
              value="220"
              icon="people"
              color="#F97316"
            />

            <StatCard
              title="Active Members"
              value="165"
              icon="person-add"
              color="#22C55E"
            />
          </View>

          <View style={styles.statsRow}>
            <StatCard
              title="Expired Plans"
              value="25"
              icon="calendar"
              color="#EF4444"
            />

            <StatCard
              title="Monthly Income"
              value="₹47,500"
              icon="wallet"
              color="#EAB308"
            />
          </View>
        </View>

        {/* Quick Actions Section */}

        <View style={styles.quickActionsContainer}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIndicator} />

            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </View>

          <View style={styles.quickActionsRow}>
            <QuickAction
              title="Add Member"
              icon="person-add"
              onPress={() => Alert.alert("Add Member")}
            />

            <QuickAction
              title="Collect Fee"
              icon="wallet"
              onPress={() => Alert.alert("Collect Fee")}
            />

            <QuickAction
              title="Renew Plan"
              icon="refresh"
              onPress={() => Alert.alert("Renew Plan")}
            />
          </View>
        </View>
        {/* Recent Payments */}

        {/* Recent Payments Section */}

        <View style={styles.recentPaymentsContainer}>
          {/* Section Header */}
          <View style={styles.paymentHeader}>
            <View style={styles.paymentHeaderLeft}>
              <View style={styles.sectionIndicator} />

              <Text style={styles.sectionTitle}>Recent Payments</Text>
            </View>

            <TouchableOpacity
              style={styles.viewAllButton}
              onPress={() => navigation.navigate("Fees")}
            >
              <Text style={styles.viewAllText}>View All</Text>

              <Ionicons name="chevron-forward" size={16} color="#F97316" />
            </TouchableOpacity>
          </View>

          {/* Payment List */}
          <View style={styles.paymentList}>
            {recentPayments.map((payment, index) => (
              <View key={payment.id}>
                <PaymentItem
                  name={payment.name}
                  initials={payment.initials}
                  date={payment.date}
                  amount={payment.amount}
                />

                {index !== recentPayments.length - 1 && (
                  <View style={styles.paymentDivider} />
                )}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
