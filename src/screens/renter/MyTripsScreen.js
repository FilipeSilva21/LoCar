import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import { apiClient } from '../../api/client';
import { useAuthStore } from '../../store/useAuthStore';

export const MyTripsScreen = ({ navigation }) => {
  const { user } = useAuthStore();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      setLoading(true);
      // In a real scenario we might have an endpoint /users/me/reservations
      // Using mock empty list for now until API is called correctly
      const response = await apiClient.get('/reservations', { params: { renterId: user.id } });
      setTrips(response.data);
    } catch (e) {
      console.log('No reservations found or error', e);
      setTrips([]);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => { /* Navigate to trip details or chat */ }}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.vehicleName}>{item.vehicle.brand} {item.vehicle.model}</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <Text style={styles.dateText}>
        {new Date(item.startTime).toLocaleDateString()} a {new Date(item.endTime).toLocaleDateString()}
      </Text>
      <Text style={styles.priceText}>Total: R$ {item.totalAmount}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Viagens</Text>
      {trips.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Você ainda não tem viagens.</Text>
        </View>
      ) : (
        <FlatList
          data={trips}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: theme.spacing.xl, // For iOS safe area simulation if not using SafeView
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
  dateText: {
    ...theme.typography.bodySecondary,
    marginBottom: theme.spacing.xs,
  },
  priceText: {
    ...theme.typography.body,
    fontWeight: '600',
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
