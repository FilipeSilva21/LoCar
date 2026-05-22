import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import { useAuthStore } from '../store/useAuthStore';

import { RenterStack } from './RenterStack';
import { OwnerStack } from './OwnerStack';
import { TripsStack } from './TripsStack';
import { ReservationsStack } from './ReservationsStack';
import { ProfileStack } from './ProfileStack';

const Tab = createBottomTabNavigator();

export const AppNavigator = () => {
  const { currentMode } = useAuthStore();
  const theme = useTheme();
  const isRenter = currentMode === 'RENTER';

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textHint,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.divider,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Buscar') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'Viagens') {
            iconName = focused ? 'car' : 'car-outline';
          } else if (route.name === 'Meus Carros') {
            iconName = focused ? 'car-sport' : 'car-sport-outline';
          } else if (route.name === 'Reservas') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Perfil') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      {isRenter ? (
        <>
          <Tab.Screen name="Buscar" component={RenterStack} />
          <Tab.Screen name="Viagens" component={TripsStack} />
        </>
      ) : (
        <>
          <Tab.Screen name="Meus Carros" component={OwnerStack} />
          <Tab.Screen name="Reservas" component={ReservationsStack} />
        </>
      )}
      <Tab.Screen name="Perfil" component={ProfileStack} />
    </Tab.Navigator>
  );
};
