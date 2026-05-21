import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MapScreen } from '../screens/renter/MapScreen';
import { VehicleDetailsScreen } from '../screens/renter/VehicleDetailsScreen';
import { CheckoutScreen } from '../screens/renter/CheckoutScreen';

const Stack = createNativeStackNavigator();

export const RenterStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Map" component={MapScreen} />
      <Stack.Screen name="VehicleDetails" component={VehicleDetailsScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
    </Stack.Navigator>
  );
};
