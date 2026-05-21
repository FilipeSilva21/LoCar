import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { apiClient } from '../../api/client';

export const KycScreen = ({ navigation }) => {
  const { fetchProfile } = useAuthStore();

  const handleSimulateKyc = async () => {
    // In a real scenario, this would launch idwall/CAF SDK
    // Here we just simulate an upload and request backend to approve (mock)
    try {
      // We assume there's a webhook call, but since it's mock, we wait a bit and refresh profile
      setTimeout(async () => {
        await fetchProfile();
      }, 2000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Validação de Segurança</Text>
        <Text style={styles.subtitle}>
          Para garantir a segurança da comunidade LoCar, precisamos validar sua identidade antes de permitir aluguéis.
        </Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.item}>📸 Tenha sua CNH em mãos</Text>
        <Text style={styles.item}>🤳 Você precisará tirar uma selfie</Text>
      </View>

      <Button 
        title="Iniciar Validação (Simulação)" 
        onPress={handleSimulateKyc}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.xl,
    justifyContent: 'center',
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.s,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
    lineHeight: 24,
  },
  content: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.xxl,
  },
  item: {
    ...theme.typography.body,
    marginBottom: theme.spacing.s,
  }
});
