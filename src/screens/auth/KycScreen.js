import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useTheme } from '../../theme';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { apiClient } from '../../api/client';

export const KycScreen = ({ navigation }) => {
  const { fetchProfile, user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const s = styles(theme);

  const handleSimulateKyc = async () => {
    // In a real scenario, this would launch idwall/CAF SDK
    // Here we just simulate an upload and request backend to approve (mock)
    try {
      setLoading(true);
      
      // Chamando o Webhook fake do backend para forçar a aprovação do usuário atual
      await apiClient.post('/kyc/webhook', {
        externalId: 'simulated-kyc-12345',
        userId: user.id,
        status: 'APPROVED',
        analysisDetails: 'Aprovado via Simulação no App'
      });

      // Busca o perfil atualizado para o app reconhecer a mudança de status
      await fetchProfile();
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível simular o KYC');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={s.container}>
      <View style={s.header}>
        <Text style={s.title}>Validação de Segurança</Text>
        <Text style={s.subtitle}>
          Para garantir a segurança da comunidade LoCar, precisamos validar sua identidade antes de permitir aluguéis.
        </Text>
      </View>
      
      <View style={s.content}>
        <Text style={s.item}>📸 Tenha sua CNH em mãos</Text>
        <Text style={s.item}>🤳 Você precisará tirar uma selfie</Text>
      </View>

      <Button 
        title="Iniciar Validação (Simulação)" 
        onPress={handleSimulateKyc}
        loading={loading}
      />
    </View>
  );
};

const styles = (theme) => StyleSheet.create({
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
