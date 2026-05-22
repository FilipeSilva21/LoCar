import React, { useEffect } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { AuthNavigator } from './AuthNavigator';
import { AppNavigator } from './AppNavigator';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';
import { useTheme } from '../theme';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { KycScreen } from '../screens/auth/KycScreen';

export const RootNavigator = () => {
  const { isAuthenticated, isRestoring, restoreSession, user } = useAuthStore();
  const mode = useThemeStore((state) => state.mode);
  const theme = useTheme();

  useEffect(() => {
    restoreSession();
  }, []);

  // Cria o tema do NavigationContainer dinamicamente
  const navTheme = {
    ...(mode === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(mode === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      primary: theme.colors.accent,
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.textPrimary,
      border: theme.colors.divider,
    },
  };

  if (isRestoring) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.surface }]}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  // Se logado mas o KYC estiver PENDING, joga pra tela de KYC
  if (isAuthenticated && user?.kycStatus === 'PENDING') {
    return (
      <NavigationContainer theme={navTheme}>
        <KycScreen />
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
  }
});
