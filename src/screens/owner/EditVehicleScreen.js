import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { Input } from '../../components/Input';
import { Checkbox } from '../../components/Checkbox';
import { Button } from '../../components/Button';
import { apiClient } from '../../api/client';

export const EditVehicleScreen = ({ route, navigation }) => {
  const { vehicle } = route.params;
  const [dailyRate, setDailyRate] = useState(String(vehicle.dailyRate || ''));
  const [selectedCategories, setSelectedCategories] = useState(vehicle.selectedCategories || []);
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const s = styles(theme);

  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const handleSave = async () => {
    if (!dailyRate || selectedCategories.length === 0) {
      Alert.alert('Erro', 'Preencha o valor da diária e selecione pelo menos uma categoria.');
      return;
    }

    try {
      setLoading(true);
      await apiClient.put(`/vehicles/${vehicle.id}`, {
        dailyRate: parseFloat(dailyRate),
        selectedCategories,
      });
      Alert.alert('Sucesso', 'Veículo atualizado com sucesso!');
      navigation.goBack();
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível atualizar o veículo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        style={s.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={s.scroll}>
            <View style={s.headerRow}>
              <Ionicons
                name="arrow-back"
                size={24}
                color={theme.colors.textPrimary}
                onPress={() => navigation.goBack()}
              />
              <Text style={s.title}>Editar Veículo</Text>
              <View style={{ width: 24 }} />
            </View>

            {/* Vehicle Info (read-only) */}
            <View style={s.infoCard}>
              <Text style={s.vehicleName}>{vehicle.brand} {vehicle.model}</Text>
              <Text style={s.vehicleDetails}>{vehicle.year} • Placa: {vehicle.licensePlate}</Text>
            </View>

            <View style={s.form}>
              <View style={s.categoryBox}>
                <Text style={s.categoryLabel}>Categorias Autorizadas (Selecione uma ou mais):</Text>
                <View style={s.checkboxContainer}>
                  {(vehicle.eligibleCategories || []).map(cat => {
                    const isSelected = selectedCategories.includes(cat);
                    return (
                      <Checkbox
                        key={cat}
                        label={cat}
                        checked={isSelected}
                        onChange={() => toggleCategory(cat)}
                      />
                    );
                  })}
                </View>
              </View>

              <Input
                label="Valor da Diária (R$)"
                placeholder="Ex: 150.00"
                keyboardType="decimal-pad"
                value={dailyRate}
                onChangeText={setDailyRate}
              />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>

        <View style={s.footer}>
          <Button title="Salvar Alterações" onPress={handleSave} loading={loading} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = (theme) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  scroll: {
    padding: theme.spacing.xl,
    paddingBottom: 100,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  title: {
    ...theme.typography.h2,
  },
  infoCard: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.l,
  },
  vehicleName: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xs,
  },
  vehicleDetails: {
    ...theme.typography.bodySecondary,
  },
  form: {
    width: '100%',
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
  },
  categoryBox: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.m,
  },
  categoryLabel: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.s,
  },
  checkboxContainer: {
    marginTop: theme.spacing.s,
  },
});
