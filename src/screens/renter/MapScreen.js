import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { theme } from '../../theme';
import { apiClient } from '../../api/client';
import { Button } from '../../components/Button';

const { width, height } = Dimensions.get('window');

// Default coordinates (e.g. SP center)
const DEFAULT_REGION = {
  latitude: -23.5505,
  longitude: -46.6333,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

export const MapScreen = ({ navigation }) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNearbyVehicles();
  }, []);

  const fetchNearbyVehicles = async () => {
    try {
      setLoading(true);
      // Mock params: lat, lng, radiusKm
      const response = await apiClient.get('/vehicles/nearby', {
        params: {
          lat: DEFAULT_REGION.latitude,
          lng: DEFAULT_REGION.longitude,
          radiusKm: 15
        }
      });
      setVehicles(response.data);
    } catch (e) {
      console.error('Error fetching nearby vehicles', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map} 
        initialRegion={DEFAULT_REGION}
        showsUserLocation={true}
      >
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            coordinate={{ latitude: vehicle.latitude, longitude: vehicle.longitude }}
            onPress={() => navigation.navigate('VehicleDetails', { vehicleId: vehicle.id })}
          >
            <View style={styles.markerContainer}>
              <Text style={styles.markerText}>R$ {vehicle.dailyRate}</Text>
            </View>
          </Marker>
        ))}
      </MapView>
      
      {/* Bottom overlay for quick actions or loading */}
      <View style={styles.bottomOverlay}>
        {loading ? (
          <ActivityIndicator size="small" color={theme.colors.primary} />
        ) : (
          <Button 
            title={`Encontrados ${vehicles.length} veículos próximos`}
            onPress={fetchNearbyVehicles}
            variant="secondary"
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width,
    height,
  },
  markerContainer: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.s,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.round,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  markerText: {
    color: theme.colors.textInverse,
    fontWeight: 'bold',
    fontSize: 12,
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    left: theme.spacing.m,
    right: theme.spacing.m,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.l,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  }
});
