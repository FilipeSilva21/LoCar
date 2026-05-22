import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { apiClient } from '../../api/client';
import { Button } from '../../components/Button';
import { useFocusEffect } from '@react-navigation/native';

export const MyVehiclesScreen = ({ navigation }) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const s = styles(theme);

  // Recarrega ao voltar para esta tela
  useFocusEffect(
    useCallback(() => {
      fetchMyVehicles();
    }, [])
  );

  const fetchMyVehicles = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/vehicles/my-vehicles');
      setVehicles(response.data);
    } catch (e) {
      console.error(e);
      setVehicles([]);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={s.card}>
      <View style={s.cardHeader}>
        <Text style={s.vehicleName}>{item.brand} {item.model}</Text>
        <Text style={s.categoryBadge}>{item.category}</Text>
      </View>
      <Text style={s.detailsText}>Placa: {item.licensePlate}</Text>
      <Text style={s.detailsText}>R$ {item.dailyRate} / dia</Text>
      
      <View style={s.actions}>
        <TouchableOpacity style={s.actionButton} onPress={() => navigation.navigate('Calendar', { vehicleId: item.id })}>
          <Text style={s.actionText}>Calendário</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.actionButton} onPress={() => navigation.navigate('EditVehicle', { vehicle: item })}>
          <Text style={s.actionText}>Editar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <Text style={s.title}>Meus Veículos</Text>
      
      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={theme.colors.accent} />
        </View>
      ) : vehicles.length === 0 ? (
        <View style={s.emptyContainer}>
          <Text style={s.emptyText}>Você ainda não possui veículos cadastrados.</Text>
        </View>
      ) : (
        <FlatList
          data={vehicles}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={s.list}
        />
      )}

      <View style={s.footer}>
        <Button 
          title="Adicionar Veículo"
          onPress={() => navigation.navigate('AddVehicle')}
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
  },
  title: {
    ...theme.typography.h2,
    paddingHorizontal: theme.spacing.m,
    paddingTop: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  list: {
    padding: theme.spacing.m,
    paddingBottom: 100, // For footer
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
    marginBottom: theme.spacing.s,
  },
  vehicleName: {
    ...theme.typography.h3,
  },
  categoryBadge: {
    ...theme.typography.caption,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.s,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.s,
    overflow: 'hidden',
  },
  detailsText: {
    ...theme.typography.bodySecondary,
    marginBottom: 4,
  },
  actions: {
    flexDirection: 'row',
    marginTop: theme.spacing.m,
    borderTopWidth: 1,
    borderTopColor: theme.colors.divider,
    paddingTop: theme.spacing.s,
  },
  actionButton: {
    marginRight: theme.spacing.m,
  },
  actionText: {
    ...theme.typography.button,
    color: theme.colors.accent,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    ...theme.typography.bodySecondary,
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
