import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MyTripsScreen } from '../screens/renter/MyTripsScreen';
import { ReservationDetailsScreen } from '../screens/shared/ReservationDetailsScreen';
import { ChatScreen } from '../screens/shared/ChatScreen';
import { InspectionScreen } from '../screens/shared/InspectionScreen';

const Stack = createNativeStackNavigator();

export const TripsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MyTripsHome" component={MyTripsScreen} />
      <Stack.Screen name="ReservationDetails" component={ReservationDetailsScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="Inspection" component={InspectionScreen} />
    </Stack.Navigator>
  );
};
