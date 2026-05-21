import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthNavigator } from './AuthNavigator';
import { AppNavigator } from './AppNavigator';
import { useAuthStore } from '../store/useAuthStore';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { theme } from '../theme';
import { KycScreen } from '../screens/auth/KycScreen';

export const RootNavigator = () => {
  const { isAuthenticated, isLoading, restoreSession, user } = useAuthStore();

  useEffect(() => {
    restoreSession();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  // Se logado mas o KYC estiver PENDING, joga pra tela de KYC
  if (isAuthenticated && user?.kycStatus === 'PENDING') {
    return (
      <NavigationContainer>
        <KycScreen />
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: theme.colors.surface
  }
});
