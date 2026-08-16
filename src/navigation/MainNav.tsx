import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AISummaryScreen, Dashboard, Profile } from '../screens';
import { CustomTabBar } from '../components';

const Tab = createBottomTabNavigator();

export default function MainNav() {
  return(
    <NavigationContainer>
      <Tab.Navigator tabBar={(props) => <CustomTabBar {...props} />} screenOptions={{ headerShown: false }}>
        <Tab.Screen name="DashBoardTab" component={Dashboard} options={{ tabBarLabel: 'Dashboard' }} />
        <Tab.Screen name="AISummaryTab" component={AISummaryScreen} options={{ tabBarLabel: 'AI Summary' }} />
        <Tab.Screen name="ProfileTab" component={Profile} options={{ tabBarLabel: 'Profile' }} />
      </Tab.Navigator>
    </NavigationContainer>
  )
}