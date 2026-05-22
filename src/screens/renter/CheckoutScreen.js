import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { Button } from '../../components/Button';
import { apiClient } from '../../api/client';
import { useAuthStore } from '../../store/useAuthStore';

export const CheckoutScreen = ({ route, navigation }) => {
  const { vehicle } = route.params;
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [reservationResponse, setReservationResponse] = useState(null);
  const theme = useTheme();
  const s = styles(theme);

  // Hardcoded for demo purposes (e.g., 2 days)
  const days = 2;
  const platformFeeRate = 0.10; // 10%
  const subtotal = vehicle.dailyRate * days;
  const platformFee = subtotal * platformFeeRate;
  const total = subtotal + platformFee;

  const handleReserve = async () => {
    try {
      setLoading(true);
      // Construct Start/End Time (Mock: Start today, End in 2 days)
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(startDate.getDate() + days);

      const requestBody = {
        vehicleId: vehicle.id,
        renterId: user.id,
        startTime: startDate.toISOString(),
        endTime: endDate.toISOString(),
      };

      const response = await apiClient.post('/reservations', requestBody);
      setReservationResponse(response.data);
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível completar a reserva.');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentLink = () => {
    if (reservationResponse?.paymentIntent?.checkoutUrl) {
      Linking.openURL(reservationResponse.paymentIntent.checkoutUrl);
      // Navigate to Trips after leaving app for payment
      navigation.getParent()?.navigate('Viagens');
    }
  };

  if (reservationResponse) {
    return (
      <SafeAreaView style={s.center} edges={['top']}>
        <Text style={s.title}>Reserva Solicitada!</Text>
        <Text style={[s.subtitle, { textAlign: 'center', marginVertical: theme.spacing.l }]}>
          Pague agora via Mercado Pago para confirmar sua reserva.
        </Text>
        <Button 
          title="Abrir Pagamento" 
          onPress={handlePaymentLink}
        />
        <Button 
          title="Pagar com PIX Copia e Cola" 
          variant="secondary"
          onPress={() => Alert.alert('Pix Copiado!', reservationResponse.paymentIntent.pixPayload)}
          style={{ marginTop: theme.spacing.m }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.title}>Resumo da Reserva</Text>
        
        <View style={s.card}>
          <Text style={s.cardTitle}>{vehicle.brand} {vehicle.model}</Text>
          <Text style={s.body}>{days} diárias</Text>
        </View>

        <View style={s.summaryBox}>
          <View style={s.row}>
            <Text style={s.body}>Subtotal ({days}x R$ {vehicle.dailyRate})</Text>
            <Text style={s.body}>R$ {subtotal.toFixed(2)}</Text>
          </View>
          <View style={s.row}>
            <Text style={s.body}>Taxa do App</Text>
            <Text style={s.body}>R$ {platformFee.toFixed(2)}</Text>
          </View>
          <View style={s.divider} />
          <View style={s.row}>
            <Text style={s.totalText}>Total</Text>
            <Text style={s.totalText}>R$ {total.toFixed(2)}</Text>
          </View>
        </View>
        
        <Text style={s.disclaimer}>
          Ao confirmar, você concorda com os termos de responsabilidade civil e política de cancelamento (30% de multa se &lt; 24h).
        </Text>

      </ScrollView>
      
      <View style={s.footer}>
        <Button 
          title="Confirmar e Pagar"
          onPress={handleReserve}
          loading={loading}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
  },
  scroll: {
    padding: theme.spacing.xl,
    paddingBottom: 100,
  },
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.l,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
  },
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.l,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.m,
  },
  cardTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xs,
  },
  summaryBox: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.l,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.l,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.s,
  },
  body: {
    ...theme.typography.body,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.divider,
    marginVertical: theme.spacing.m,
  },
  totalText: {
    ...theme.typography.h3,
  },
  disclaimer: {
    ...theme.typography.caption,
    textAlign: 'center',
    marginTop: theme.spacing.m,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.l,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.divider,
  }
});
