import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { theme } from '../../theme';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { apiClient } from '../../api/client';

export const AddVehicleScreen = ({ navigation }) => {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [dailyRate, setDailyRate] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [suggestedCategory, setSuggestedCategory] = useState(null);

  const handleSuggestCategory = async () => {
    if (!brand || !model || !year) {
      Alert.alert('Aviso', 'Preencha marca, modelo e ano primeiro.');
      return;
    }
    
    try {
      setLoading(true);
      const res = await apiClient.post('/vehicles/categories/suggest', {
        brand,
        model,
        year: parseInt(year)
      });
      setSuggestedCategory(res.data.category);
      Alert.alert('Categoria Sugerida', `Seu veículo se enquadra na categoria: ${res.data.category}`);
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível sugerir uma categoria.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!brand || !model || !year || !licensePlate || !dailyRate || !suggestedCategory) {
      Alert.alert('Erro', 'Preencha todos os campos e obtenha a sugestão de categoria.');
      return;
    }

    try {
      setLoading(true);
      await apiClient.post('/vehicles', {
        brand,
        model,
        year: parseInt(year),
        licensePlate,
        dailyRate: parseFloat(dailyRate),
        category: suggestedCategory
      });
      Alert.alert('Sucesso', 'Veículo cadastrado!');
      navigation.goBack();
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível cadastrar o veículo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>Cadastrar Veículo</Text>
          
          <View style={styles.form}>
            <Input label="Marca" placeholder="Ex: Toyota" value={brand} onChangeText={setBrand} />
            <Input label="Modelo" placeholder="Ex: Corolla" value={model} onChangeText={setModel} />
            <Input label="Ano" placeholder="Ex: 2022" keyboardType="numeric" value={year} onChangeText={setYear} />
            
            <View style={styles.categoryBox}>
              <Text style={styles.categoryLabel}>Categoria do Veículo:</Text>
              <Text style={styles.categoryValue}>{suggestedCategory || 'Não definida'}</Text>
              <Button 
                title="Sugerir Categoria" 
                variant="secondary" 
                onPress={handleSuggestCategory}
                loading={loading}
              />
            </View>

            <Input label="Placa" placeholder="Ex: ABC1D23" autoCapitalize="characters" value={licensePlate} onChangeText={setLicensePlate} />
            <Input label="Valor da Diária (R$)" placeholder="Ex: 150.00" keyboardType="decimal-pad" value={dailyRate} onChangeText={setDailyRate} />

          </View>
        </ScrollView>
      </TouchableWithoutFeedback>

      <View style={styles.footer}>
        <Button title="Salvar Veículo" onPress={handleSave} loading={loading} />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  scroll: {
    padding: theme.spacing.xl,
    paddingBottom: 100,
  },
  title: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.l,
  },
  form: {
    width: '100%',
  },
  categoryBox: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.m,
  },
  categoryLabel: {
    ...theme.typography.caption,
  },
  categoryValue: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.m,
    color: theme.colors.accent,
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
