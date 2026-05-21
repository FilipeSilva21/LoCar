import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Image } from 'react-native';
import { theme } from '../../theme';
import { apiClient } from '../../api/client';
import { Button } from '../../components/Button';

export const VehicleDetailsScreen = ({ route, navigation }) => {
  const { vehicleId } = route.params;
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDetails();
  }, [vehicleId]);

  const fetchDetails = async () => {
    try {
      const response = await apiClient.get(`/vehicles/${vehicleId}`);
      setVehicle(response.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!vehicle) return null;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Placeholder for Vehicle Image */}
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imageText}>{vehicle.brand} {vehicle.model}</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.title}>{vehicle.brand} {vehicle.model}</Text>
              <Text style={styles.subtitle}>{vehicle.year} • {vehicle.category}</Text>
            </View>
            <View style={styles.priceTag}>
              <Text style={styles.priceValue}>R$ {vehicle.dailyRate}</Text>
              <Text style={styles.priceLabel}>/dia</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Placa</Text>
          <Text style={styles.body}>{vehicle.licensePlate}</Text>
          
          {/* Owner details could go here */}
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <Button 
          title="Continuar para Reserva"
          onPress={() => navigation.navigate('Checkout', { vehicle })}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scroll: {
    paddingBottom: 100, // Space for footer
  },
  imagePlaceholder: {
    width: '100%',
    height: 250,
    backgroundColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    ...theme.typography.h2,
    color: theme.colors.textHint,
  },
  content: {
    padding: theme.spacing.xl,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
  },
  priceTag: {
    alignItems: 'flex-end',
  },
  priceValue: {
    ...theme.typography.h3,
    color: theme.colors.primary,
  },
  priceLabel: {
    ...theme.typography.caption,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.divider,
    marginVertical: theme.spacing.l,
  },
  sectionTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.s,
  },
  body: {
    ...theme.typography.body,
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
