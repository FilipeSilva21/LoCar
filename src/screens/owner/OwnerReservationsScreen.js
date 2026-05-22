import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { apiClient } from '../../api/client';
import { useAuthStore } from '../../store/useAuthStore';

export const OwnerReservationsScreen = ({ navigation }) => {
  const { user } = useAuthStore();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const s = styles(theme);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/reservations', { params: { ownerId: user.id } });
      setReservations(response.data);
    } catch (e) {
      console.log('No reservations found or error', e);
      setReservations([]);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={s.card}
      onPress={() => navigation.navigate('ReservationDetails', { reservation: item })}
    >
      <View style={s.cardHeader}>
        <Text style={s.vehicleName}>{item.vehicle.brand} {item.vehicle.model}</Text>
        <View style={s.statusBadge}>
          <Text style={s.statusText}>{item.status}</Text>
        </View>
      </View>
      <Text style={s.clientText}>Locatário: {item.renter.fullName}</Text>
      <Text style={s.dateText}>
        {new Date(item.startTime).toLocaleDateString()} a {new Date(item.endTime).toLocaleDateString()}
      </Text>
      <Text style={s.priceText}>Ganho estimado: R$ {item.totalAmount}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[s.center, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <Text style={s.title}>Reservas Recebidas</Text>
      {reservations.length === 0 ? (
        <View style={s.emptyContainer}>
          <Text style={s.emptyText}>Nenhuma reserva no momento.</Text>
        </View>
      ) : (
        <FlatList
          data={reservations}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={s.list}
        />
      )}
    </SafeAreaView>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: theme.spacing.m,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...theme.typography.h2,
    paddingHorizontal: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  list: {
    padding: theme.spacing.m,
  },
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.m,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  vehicleName: {
    ...theme.typography.h3,
  },
  statusBadge: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.s,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.s,
  },
  statusText: {
    ...theme.typography.caption,
    fontWeight: 'bold',
  },
  clientText: {
    ...theme.typography.body,
    marginBottom: theme.spacing.xs,
  },
  dateText: {
    ...theme.typography.bodySecondary,
    marginBottom: theme.spacing.xs,
  },
  priceText: {
    ...theme.typography.body,
    fontWeight: '600',
    color: theme.colors.success,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    ...theme.typography.bodySecondary,
  }
});
