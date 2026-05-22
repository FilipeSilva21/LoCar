import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, Text, ActivityIndicator, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { apiClient } from '../../api/client';
import { Button } from '../../components/Button';

const { width, height } = Dimensions.get('window');

// Default coordinates (e.g. SP center) as fallback
const DEFAULT_REGION = {
  latitude: -23.5505,
  longitude: -46.6333,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

export const MapScreen = ({ navigation }) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState(null);
  const mapRef = useRef(null);
  const theme = useTheme();
  const s = styles(theme);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissão Negada', 'Precisamos de acesso ao GPS para mostrar carros próximos.');
        fetchNearbyVehicles(DEFAULT_REGION.latitude, DEFAULT_REGION.longitude);
        return;
      }

      try {
        let currentLocation = await Location.getCurrentPositionAsync({});
        setLocation(currentLocation.coords);
        fetchNearbyVehicles(currentLocation.coords.latitude, currentLocation.coords.longitude);
        
        if (mapRef.current) {
          mapRef.current.animateToRegion({
            latitude: currentLocation.coords.latitude,
            longitude: currentLocation.coords.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          });
        }
      } catch (error) {
        console.error("Error getting location", error);
        fetchNearbyVehicles(DEFAULT_REGION.latitude, DEFAULT_REGION.longitude);
      }
    })();
  }, []);

  const fetchNearbyVehicles = async (lat, lng) => {
    try {
      setLoading(true);
      const response = await apiClient.get('/vehicles/nearby', {
        params: {
          lat: lat,
          lng: lng,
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

  const handleRefresh = () => {
    if (location) {
      fetchNearbyVehicles(location.latitude, location.longitude);
    } else {
      fetchNearbyVehicles(DEFAULT_REGION.latitude, DEFAULT_REGION.longitude);
    }
  };

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <MapView 
        ref={mapRef}
        style={s.map} 
        initialRegion={DEFAULT_REGION}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            coordinate={{ latitude: vehicle.latitude, longitude: vehicle.longitude }}
            onPress={() => navigation.navigate('VehicleDetails', { vehicleId: vehicle.id })}
          >
            <View style={s.markerContainer}>
              <Text style={s.markerText}>R$ {vehicle.dailyRate}</Text>
            </View>
          </Marker>
        ))}
      </MapView>
      
      {/* Bottom overlay for quick actions or loading */}
      <View style={s.bottomOverlay}>
        {loading ? (
          <ActivityIndicator size="small" color={theme.colors.accent} />
        ) : (
          <Button 
            title={`Encontrados ${vehicles.length} veículos próximos`}
            onPress={handleRefresh}
            variant="secondary"
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  map: {
    width,
    flex: 1,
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
