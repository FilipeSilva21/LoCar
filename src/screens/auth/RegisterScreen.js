import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { formatCpf, formatPhone } from '../../utils/masks';

export const RegisterScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  const { register, isLoading } = useAuthStore();
  const theme = useTheme();
  const s = styles(theme);

  const handleRegister = async () => {
    if (!fullName || !email || !cpf || !phone || !password) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    
    try {
      await register({
        fullName,
        email,
        cpf,
        phone,
        password,
        role: 'RENTER' // O backend exige que seja enviado a Role inicial
      });
      // User is authenticated by the store if successful
    } catch (e) {
      Alert.alert('Erro', useAuthStore.getState().error || 'Erro ao registrar');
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
          
          <View style={s.header}>
            <Text style={s.title}>Criar Conta</Text>
            <Text style={s.subtitle}>Junte-se ao LoCar.</Text>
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
              placeholder="Digite seu email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            
            <Input 
              label="CPF"
              placeholder="000.000.000-00"
              keyboardType="numeric"
              maxLength={14}
              value={cpf}
              onChangeText={(text) => setCpf(formatCpf(text))}
            />
            
            <Input 
              label="Telefone"
              placeholder="(00) 00000-0000"
              keyboardType="phone-pad"
              maxLength={15}
              value={phone}
              onChangeText={(text) => setPhone(formatPhone(text))}
            />
            
            <Input 
              label="Senha"
              placeholder="Crie uma senha"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            
            <View style={s.buttonContainer}>
              <Button 
                title="Cadastrar" 
                onPress={handleRegister} 
                loading={isLoading}
              />
            </View>
            
            <Button 
              title="Voltar para Login" 
              variant="secondary"
              onPress={() => navigation.goBack()} 
            />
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
    flexGrow: 1,
    padding: theme.spacing.xl,
    justifyContent: 'center',
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.s,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
  },
  form: {
    width: '100%',
  },
  buttonContainer: {
    marginTop: theme.spacing.m,
    marginBottom: theme.spacing.l,
  }
});
