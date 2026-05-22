import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OwnerReservationsScreen } from '../screens/owner/OwnerReservationsScreen';
import { ReservationDetailsScreen } from '../screens/shared/ReservationDetailsScreen';
import { ChatScreen } from '../screens/shared/ChatScreen';
import { InspectionScreen } from '../screens/shared/InspectionScreen';

const Stack = createNativeStackNavigator();

export const ReservationsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OwnerReservationsHome" component={OwnerReservationsScreen} />
      <Stack.Screen name="ReservationDetails" component={ReservationDetailsScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="Inspection" component={InspectionScreen} />
    </Stack.Navigator>
  );
};
