import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';
import { useTheme } from '../../theme';
import { Button } from '../../components/Button';
import { apiClient } from '../../api/client';

export const CalendarScreen = ({ route, navigation }) => {
  const { vehicleId } = route.params || {};
  const [selectedDates, setSelectedDates] = useState({});
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const s = styles(theme);

  const handleDayPress = (day) => {
    const dateString = day.dateString;
    const newSelected = { ...selectedDates };

    if (newSelected[dateString]) {
      delete newSelected[dateString];
    } else {
      newSelected[dateString] = { selected: true, selectedColor: theme.colors.accent };
    }

    setSelectedDates(newSelected);
  };

  const handleSave = async () => {
    const dates = Object.keys(selectedDates);
    if (dates.length === 0) {
      Alert.alert('Aviso', 'Selecione pelo menos um dia para disponibilizar seu veículo.');
      return;
    }

    try {
      setLoading(true);
      // Backend should accept a list of available dates
      await apiClient.post(`/vehicles/${vehicleId}/availability`, { dates, available: true });
      Alert.alert('Sucesso', 'Dias de disponibilidade atualizados!');
      navigation.goBack();
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível salvar a disponibilidade.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <Text style={s.title}>Dias Disponíveis</Text>
      <Text style={s.subtitle}>
        Selecione os dias em que seu veículo estará disponível para locação no app.
      </Text>

      <Calendar
        onDayPress={handleDayPress}
        markedDates={selectedDates}
        theme={{
          backgroundColor: theme.colors.surface,
          calendarBackground: theme.colors.surface,
          textSectionTitleColor: theme.colors.textSecondary,
          selectedDayBackgroundColor: theme.colors.accent,
          selectedDayTextColor: '#FFFFFF',
          todayTextColor: theme.colors.accent,
          dayTextColor: theme.colors.textPrimary,
          textDisabledColor: theme.colors.textHint,
          arrowColor: theme.colors.accent,
          monthTextColor: theme.colors.textPrimary,
        }}
        style={s.calendar}
      />

      <View style={s.footer}>
        <Button 
          title="Salvar Disponibilidade" 
          onPress={handleSave} 
          loading={loading}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    paddingTop: theme.spacing.m,
  },
  title: {
    ...theme.typography.h2,
    paddingHorizontal: theme.spacing.m,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
    paddingHorizontal: theme.spacing.m,
    marginBottom: theme.spacing.l,
  },
  calendar: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.m,
    marginHorizontal: theme.spacing.m,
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
