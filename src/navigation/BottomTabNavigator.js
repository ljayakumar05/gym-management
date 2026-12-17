 import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import Screens
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import MembersScreen from '../screens/Members/MembersScreen';
import FeesScreen from '../screens/Fees/FeesScreen';
import ReportsScreen from '../screens/Reports/ReportsScreen';
import MoreScreen from '../screens/More/MoreScreen';

// Import Styles
import styles from './BottomTab.styles';

const Tab = createBottomTabNavigator();

const icons = {
  Home: 'home',
  Members: 'people',
  Fees: 'wallet',
  Reports: 'bar-chart',
  More: 'grid',
};

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({

        headerShown: false,

        tabBarShowLabel: true,

        tabBarActiveTintColor: '#F97316',

        tabBarInactiveTintColor: '#A1A1AA',

        tabBarStyle: styles.tabBar,

        tabBarLabelStyle: styles.tabLabel,

        tabBarItemStyle: styles.tabItem,

        tabBarIcon: ({ focused, color, size }) => (
          <View style={[
            styles.iconContainer,
            focused && styles.activeIconContainer,
          ]}>
            <Ionicons
              name={
                focused
                  ? icons[route.name]
                  : `${icons[route.name]}-outline`
              }
              size={23}
              color={focused ? '#FFFFFF' : color}
            />
          </View>
        ),

      })}
    >

      <Tab.Screen
        name="Home"
        component={DashboardScreen}
      />

      <Tab.Screen
        name="Members"
        component={MembersScreen}
      />

      <Tab.Screen
        name="Fees"
        component={FeesScreen}
      />

      <Tab.Screen
        name="Reports"
        component={ReportsScreen}
      />

      <Tab.Screen
        name="More"
        component={MoreScreen}
      />

    </Tab.Navigator>
  );
}