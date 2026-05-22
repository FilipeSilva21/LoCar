import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { apiClient } from '../../api/client';
import { formatPhone } from '../../utils/masks';

export const EditProfileScreen = ({ navigation }) => {
  const { user, fetchProfile } = useAuthStore();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const s = styles(theme);

  const handleSave = async () => {
    if (!fullName || !phone) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    try {
      setLoading(true);
      await apiClient.put('/users/me', { fullName, phone });
      await fetchProfile();
      Alert.alert('Sucesso', 'Dados atualizados com sucesso!');
      navigation.goBack();
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível atualizar seus dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <KeyboardAvoidingView
        style={s.flex}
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
              <Text style={s.title}>Editar Dados</Text>
              <View style={{ width: 24 }} />
            </View>

            <View style={s.form}>
              <Input
                label="Nome Completo"
                placeholder="Digite seu nome"
                value={fullName}
                onChangeText={setFullName}
              />

              <Input
                label="Email"
                placeholder={user?.email}
                value={user?.email || ''}
                editable={false}
              />

              <Input
                label="CPF"
                placeholder={user?.cpf}
                value={user?.cpf || ''}
                editable={false}
              />

              <Input
                label="Telefone"
                placeholder="(00) 00000-0000"
                keyboardType="phone-pad"
                maxLength={15}
                value={phone}
                onChangeText={(text) => setPhone(formatPhone(text))}
              />

              <View style={s.buttonContainer}>
                <Button
                  title="Salvar Alterações"
                  onPress={handleSave}
                  loading={loading}
                />
              </View>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    padding: theme.spacing.xl,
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
  form: {
    width: '100%',
  },
  buttonContainer: {
    marginTop: theme.spacing.l,
  },
});
