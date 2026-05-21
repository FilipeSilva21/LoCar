import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';
import { useAuthStore } from '../store/useAuthStore';

import { RenterStack } from './RenterStack';
import { OwnerStack } from './OwnerStack';
import { MyTripsScreen } from '../screens/renter/MyTripsScreen';
import { OwnerReservationsScreen } from '../screens/owner/OwnerReservationsScreen';

const ProfileScreen = () => {
  const { logout, toggleMode, currentMode, user } = useAuthStore();
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Perfil: {user?.fullName}</Text>
      <Text style={{marginBottom: 20}}>Modo Atual: {currentMode}</Text>
      
      <Text onPress={toggleMode} style={styles.link}>
        Alternar para modo {currentMode === 'RENTER' ? 'Locador' : 'Locatário'}
      </Text>
      
      <Text onPress={logout} style={[styles.link, {color: theme.colors.error, marginTop: 40}]}>
        Sair
      </Text>
    </View>
  );
};

const Tab = createBottomTabNavigator();

export const AppNavigator = () => {
  const { currentMode } = useAuthStore();
  const isRenter = currentMode === 'RENTER';

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textHint,
      }}
    >
      {isRenter ? (
        <>
          <Tab.Screen name="Buscar" component={RenterStack} />
          <Tab.Screen name="Viagens" component={MyTripsScreen} />
        </>
      ) : (
        <>
          <Tab.Screen name="Meus Carros" component={OwnerStack} />
          <Tab.Screen name="Reservas" component={OwnerReservationsScreen} />
        </>
      )}
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: theme.colors.background
  },
  title: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.s,
  },
  link: {
    ...theme.typography.button,
    color: theme.colors.accent,
  }
});
