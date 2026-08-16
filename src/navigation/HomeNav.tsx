import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Dashboard, FlushScreen, HydrationTracker, SleepTracker } from '../screens';

const Stack = createNativeStackNavigator();

export default function HomeNav() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="SleepTracker" component={SleepTracker} />
      <Stack.Screen name="FlushScreen" component={FlushScreen} />
      <Stack.Screen name="HydrationTracker" component={HydrationTracker} />
    </Stack.Navigator>
  )
}
