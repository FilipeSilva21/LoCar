import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MyVehiclesScreen } from '../screens/owner/MyVehiclesScreen';
import { AddVehicleScreen } from '../screens/owner/AddVehicleScreen';
import { CalendarScreen } from '../screens/owner/CalendarScreen';

const Stack = createNativeStackNavigator();

export const OwnerStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MyVehicles" component={MyVehiclesScreen} />
      <Stack.Screen name="AddVehicle" component={AddVehicleScreen} />
      <Stack.Screen name="Calendar" component={CalendarScreen} />
    </Stack.Navigator>
  );
};
