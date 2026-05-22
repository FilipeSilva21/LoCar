import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';

export const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading } = useAuthStore();
  const theme = useTheme();
  const s = styles(theme);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    
    try {
      await login(email, password);
    } catch (e) {
      Alert.alert('Erro', useAuthStore.getState().error || 'Email ou senha incorretos');
    }
  };

  return (
    <SafeAreaView style={s.container} edges={['top']}>
    <KeyboardAvoidingView 
      style={s.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={s.content}>
          
          <View style={s.header}>
            <Text style={s.title}>LoCar</Text>
            <Text style={s.subtitle}>Sua viagem começa aqui.</Text>
          </View>

          <View style={s.form}>
            <Input 
              label="Email"
              placeholder="Digite seu email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            
            <Input 
              label="Senha"
              placeholder="Digite sua senha"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            
            <View style={s.buttonContainer}>
              <Button 
                title="Entrar" 
                onPress={handleLogin} 
                loading={isLoading}
              />
            </View>
            
            <Button 
              title="Não tem conta? Cadastre-se" 
              variant="secondary"
              onPress={() => navigation.navigate('Register')} 
            />
          </View>

        </View>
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
  content: {
    flex: 1,
    padding: theme.spacing.xl,
    justifyContent: 'center',
  },
  header: {
    marginBottom: theme.spacing.xxl,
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
