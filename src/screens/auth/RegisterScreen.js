import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, ScrollView, Alert } from 'react-native';
import { theme } from '../../theme';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';

export const RegisterScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  const { register, isLoading } = useAuthStore();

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
        password
      });
      // User is authenticated by the store if successful
    } catch (e) {
      Alert.alert('Erro', useAuthStore.getState().error || 'Erro ao registrar');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.scroll}>
          
          <View style={styles.header}>
            <Text style={styles.title}>Criar Conta</Text>
            <Text style={styles.subtitle}>Junte-se ao LoCar.</Text>
          </View>

          <View style={styles.form}>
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
              placeholder="Apenas números"
              keyboardType="numeric"
              value={cpf}
              onChangeText={setCpf}
            />
            
            <Input 
              label="Telefone"
              placeholder="(DD) 99999-9999"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
            
            <Input 
              label="Senha"
              placeholder="Crie uma senha"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            
            <View style={styles.buttonContainer}>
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
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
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
