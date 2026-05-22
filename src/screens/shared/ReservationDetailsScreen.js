import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';

export const ReservationDetailsScreen = ({ route, navigation }) => {
  const { reservation } = route.params;
  const { currentMode } = useAuthStore();
  const theme = useTheme();
  const s = styles(theme);
  const isOwner = currentMode === 'OWNER';

  const getStatusColor = (status) => {
    switch (status) {
      case 'CONFIRMED':
      case 'APPROVED':
        return theme.colors.success;
      case 'PENDING':
      case 'PENDING_PAYMENT':
        return theme.colors.warning;
      case 'CANCELLED':
      case 'REJECTED':
        return theme.colors.error;
      default:
        return theme.colors.textSecondary;
    }
  };

  const otherUserName = isOwner
    ? reservation.renter?.fullName || 'Locatário'
    : reservation.vehicle?.ownerName || 'Proprietário';

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <View style={s.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <Text style={s.title}>Detalhes da Reserva</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={s.scroll}>
        {/* Status Badge */}
        <View style={[s.statusContainer, { backgroundColor: getStatusColor(reservation.status) + '20' }]}>
          <View style={[s.statusDot, { backgroundColor: getStatusColor(reservation.status) }]} />
          <Text style={[s.statusText, { color: getStatusColor(reservation.status) }]}>
            {reservation.status}
          </Text>
        </View>

        {/* Vehicle Info */}
        <View style={s.card}>
          <Text style={s.cardLabel}>Veículo</Text>
          <Text style={s.cardTitle}>
            {reservation.vehicle?.brand} {reservation.vehicle?.model}
          </Text>
          <Text style={s.cardSubtitle}>
            {reservation.vehicle?.year} • {reservation.vehicle?.category}
          </Text>
        </View>

        {/* Dates */}
        <View style={s.card}>
          <Text style={s.cardLabel}>Período</Text>
          <View style={s.dateRow}>
            <View style={s.dateBlock}>
              <Ionicons name="calendar-outline" size={18} color={theme.colors.accent} />
              <Text style={s.dateText}>
                {new Date(reservation.startTime).toLocaleDateString('pt-BR')}
              </Text>
            </View>
            <Ionicons name="arrow-forward" size={18} color={theme.colors.textHint} />
            <View style={s.dateBlock}>
              <Ionicons name="calendar-outline" size={18} color={theme.colors.accent} />
              <Text style={s.dateText}>
                {new Date(reservation.endTime).toLocaleDateString('pt-BR')}
              </Text>
            </View>
          </View>
        </View>

        {/* Value */}
        <View style={s.card}>
          <Text style={s.cardLabel}>{isOwner ? 'Ganho Estimado' : 'Valor Total'}</Text>
          <Text style={s.priceText}>R$ {reservation.totalAmount}</Text>
        </View>

        {/* Other party */}
        <View style={s.card}>
          <Text style={s.cardLabel}>{isOwner ? 'Locatário' : 'Proprietário'}</Text>
          <Text style={s.cardTitle}>{otherUserName}</Text>
        </View>

        {/* Actions */}
        <View style={s.actionsContainer}>
          <Button
            title="Abrir Chat"
            onPress={() => navigation.navigate('Chat', {
              reservationId: reservation.id,
              otherUserName,
            })}
          />

          <Button
            title="Iniciar Vistoria (Check-in)"
            variant="secondary"
            onPress={() => navigation.navigate('Inspection', {
              reservationId: reservation.id,
              type: 'CHECK_IN',
            })}
            style={{ marginTop: theme.spacing.m }}
          />

          <Button
            title="Finalizar Vistoria (Check-out)"
            variant="secondary"
            onPress={() => navigation.navigate('Inspection', {
              reservationId: reservation.id,
              type: 'CHECK_OUT',
            })}
            style={{ marginTop: theme.spacing.s }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.l,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  title: {
    ...theme.typography.h2,
  },
  scroll: {
    padding: theme.spacing.l,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.s,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.l,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: theme.spacing.s,
  },
  statusText: {
    ...theme.typography.caption,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.m,
  },
  cardLabel: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xs,
  },
  cardSubtitle: {
    ...theme.typography.bodySecondary,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateBlock: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    ...theme.typography.body,
    marginLeft: theme.spacing.s,
    fontWeight: '600',
  },
  priceText: {
    ...theme.typography.h2,
    color: theme.colors.success,
  },
  actionsContainer: {
    marginTop: theme.spacing.l,
    marginBottom: theme.spacing.xl,
  },
});
