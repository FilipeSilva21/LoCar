import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Checkbox } from '../../components/Checkbox';
import { Button } from '../../components/Button';
import { apiClient } from '../../api/client';

export const AddVehicleScreen = ({ navigation }) => {
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [years, setYears] = useState([]);

  const [selectedBrandCode, setSelectedBrandCode] = useState('');
  const [selectedModelCode, setSelectedModelCode] = useState('');
  const [selectedYearCode, setSelectedYearCode] = useState('');

  const [licensePlate, setLicensePlate] = useState('');
  const [dailyRate, setDailyRate] = useState('');

  const [loadingBrands, setLoadingBrands] = useState(false);
  const [loadingModels, setLoadingModels] = useState(false);
  const [loadingYears, setLoadingYears] = useState(false);
  const [loadingCategory, setLoadingCategory] = useState(false);
  const [saving, setSaving] = useState(false);

  const [eligibleCategories, setEligibleCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const theme = useTheme();
  const s = styles(theme);

  // Load brands on mount
  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      setLoadingBrands(true);
      const res = await apiClient.get('/fipe/brands');
      setBrands(res.data);
    } catch (e) {
      console.error('Error fetching brands', e);
      Alert.alert('Erro', 'Não foi possível carregar as marcas.');
    } finally {
      setLoadingBrands(false);
    }
  };

  const handleBrandChange = async (code) => {
    setSelectedBrandCode(code);
    setSelectedModelCode('');
    setSelectedYearCode('');
    setModels([]);
    setYears([]);
    setEligibleCategories([]);
    setSelectedCategories([]);

    if (!code) return;

    try {
      setLoadingModels(true);
      const res = await apiClient.get(`/fipe/brands/${code}/models`);
      setModels(res.data);
    } catch (e) {
      console.error('Error fetching models', e);
      Alert.alert('Erro', 'Não foi possível carregar os modelos.');
    } finally {
      setLoadingModels(false);
    }
  };

  const handleModelChange = async (code) => {
    setSelectedModelCode(code);
    setSelectedYearCode('');
    setYears([]);
    setEligibleCategories([]);
    setSelectedCategories([]);

    if (!code) return;

    try {
      setLoadingYears(true);
      const res = await apiClient.get(`/fipe/brands/${selectedBrandCode}/models/${code}/years`);
      setYears(res.data);
    } catch (e) {
      console.error('Error fetching years', e);
      Alert.alert('Erro', 'Não foi possível carregar os anos.');
    } finally {
      setLoadingYears(false);
    }
  };

  const handleYearChange = async (code) => {
    setSelectedYearCode(code);
    setEligibleCategories([]);
    setSelectedCategories([]);

    if (!code) return;

    const b = brands.find(x => (x.codigo || x.code) === selectedBrandCode);
    const m = models.find(x => (x.codigo || x.code) === selectedModelCode);
    const y = years.find(x => (x.codigo || x.code) === code);

    let yearNum = 0;
    const yName = y ? (y.nome || y.name) : '';
    if (yName) {
      const match = yName.match(/\d{4}/);
      if (match) yearNum = parseInt(match[0], 10);
    }

    if (!b || !m || !yearNum) return;

    try {
      setLoadingCategory(true);
      const res = await apiClient.get('/vehicles/categories/suggest', {
        params: {
          brand: b.nome || b.name,
          model: m.nome || m.name,
          year: yearNum
        }
      });
      setEligibleCategories(res.data.eligibleCategories || []);
      if (res.data.recommendedCategory) {
        setSelectedCategories([res.data.recommendedCategory]);
      }
    } catch (e) {
      console.error('Erro ao buscar categorias:', e);
      Alert.alert('Erro', 'Não foi possível buscar categorias autorizadas.');
    } finally {
      setLoadingCategory(false);
    }
  };

  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  // Convert states to options
  const brandOptions = useMemo(() => brands.map(b => ({ label: b.nome || b.name || '', value: b.codigo || b.code || '' })), [brands]);
  const modelOptions = useMemo(() => models.map(m => ({ label: m.nome || m.name || '', value: m.codigo || m.code || '' })), [models]);
  const yearOptions = useMemo(() => years.map(y => ({ label: y.nome || y.name || '', value: y.codigo || y.code || '' })), [years]);

  // Find names for POST request
  const getSelectedNames = () => {
    const b = brands.find(x => (x.codigo || x.code) === selectedBrandCode);
    const m = models.find(x => (x.codigo || x.code) === selectedModelCode);
    const y = years.find(x => (x.codigo || x.code) === selectedYearCode);

    // Ano da FIPE costuma vir como "2015 Gasolina". Pegamos só o número.
    let yearNum = 0;
    const yName = y ? (y.nome || y.name) : '';
    if (yName) {
      const match = yName.match(/\d{4}/);
      if (match) yearNum = parseInt(match[0], 10);
    }

    return {
      brandName: b ? (b.nome || b.name) : '',
      modelName: m ? (m.nome || m.name) : '',
      yearNum
    };
  };

  const handleSave = async () => {
    const { brandName, modelName, yearNum } = getSelectedNames();

    if (!brandName || !modelName || !yearNum || !licensePlate || !dailyRate || selectedCategories.length === 0) {
      Alert.alert('Erro', 'Preencha todos os campos e selecione pelo menos uma categoria.');
      return;
    }

    try {
      setSaving(true);
      await apiClient.post('/vehicles', {
        brand: brandName,
        model: modelName,
        year: yearNum,
        licensePlate,
        dailyRate: parseFloat(dailyRate),
        selectedCategories,
        latitude: -23.5505, // TODO: Get actual user location
        longitude: -46.6333 // TODO: Get actual user location
      });
      Alert.alert('Sucesso', 'Veículo cadastrado!');
      navigation.goBack();
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível cadastrar o veículo.');
    } finally {
      setSaving(false);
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
            <Text style={s.title}>Cadastrar Veículo</Text>

            <View style={s.form}>
              <Select
                label="Marca"
                placeholder="Selecione a marca..."
                options={brandOptions}
                value={selectedBrandCode}
                onValueChange={handleBrandChange}
                loading={loadingBrands}
                searchable
              />

              <Select
                label="Modelo"
                placeholder={selectedBrandCode ? "Selecione o modelo..." : "Selecione a marca primeiro"}
                options={modelOptions}
                value={selectedModelCode}
                onValueChange={handleModelChange}
                loading={loadingModels}
                searchable
              />

              <Select
                label="Ano"
                placeholder={selectedModelCode ? "Selecione o ano..." : "Selecione o modelo primeiro"}
                options={yearOptions}
                value={selectedYearCode}
                onValueChange={handleYearChange}
                loading={loadingYears}
              />

              {loadingCategory ? (
                <Text style={s.categoryLabel}>Buscando categorias permitidas...</Text>
              ) : eligibleCategories.length > 0 ? (
                <View style={s.categoryBox}>
                  <Text style={s.categoryLabel}>Categorias Autorizadas (Selecione uma ou mais):</Text>
                  <View style={s.checkboxContainer}>
                    {eligibleCategories.map(cat => {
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
              ) : null}

              <Input label="Placa" placeholder="Ex: ABC1D23" autoCapitalize="characters" value={licensePlate} onChangeText={setLicensePlate} />
              <Input label="Valor da Diária (R$)" placeholder="Ex: 150.00" keyboardType="decimal-pad" value={dailyRate} onChangeText={setDailyRate} />

            </View>
          </ScrollView>
        </TouchableWithoutFeedback>

        <View style={s.footer}>
          <Button title="Salvar Veículo" onPress={handleSave} loading={saving} />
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
    marginBottom: theme.spacing.s,
  },
  checkboxContainer: {
    marginTop: theme.spacing.s,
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
