import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme';

export const Input = ({ 
  label, 
  error, 
  secureTextEntry,
  ...props 
}) => {
  const [isPasswordHidden, setIsPasswordHidden] = useState(secureTextEntry);
  const theme = useTheme();
  const s = styles(theme);

  return (
    <View style={s.container}>
      {label && <Text style={s.label}>{label}</Text>}
      <View style={s.inputContainer}>
        <TextInput
          style={[
            s.input,
            error && s.inputError,
            secureTextEntry && s.inputWithIcon // Dá espaço para o ícone
          ]}
          placeholderTextColor={theme.colors.textHint}
          secureTextEntry={isPasswordHidden}
          {...props}
        />
        {secureTextEntry && (
          <TouchableOpacity 
            style={s.iconContainer} 
            onPress={() => setIsPasswordHidden(!isPasswordHidden)}
          >
            <Text style={s.iconText}>{isPasswordHidden ? '👁️' : '🙈'}</Text>
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={s.errorText}>{error}</Text>}
    </View>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    marginBottom: theme.spacing.m,
    width: '100%',
  },
  label: {
    ...theme.typography.caption,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  inputContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    height: 52,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.m,
    paddingHorizontal: theme.spacing.m,
    ...theme.typography.body,
    color: theme.colors.textPrimary,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  inputWithIcon: {
    paddingRight: 45, // Espaço para não encostar no olho
  },
  iconContainer: {
    position: 'absolute',
    right: 12,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  iconText: {
    fontSize: 18,
  },
  errorText: {
    ...theme.typography.caption,
    color: theme.colors.error,
    marginTop: theme.spacing.xs,
  }
});
