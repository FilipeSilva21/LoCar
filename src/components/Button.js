import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../theme';

export const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  loading = false, 
  disabled = false,
  style
}) => {
  const theme = useTheme();
  const s = styles(theme);
  const isPrimary = variant === 'primary';
  
  return (
    <TouchableOpacity
      style={[
        s.container,
        isPrimary ? s.primary : s.secondary,
        disabled && s.disabled,
        style
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? theme.colors.textInverse : theme.colors.textPrimary} />
      ) : (
        <Text style={[
          s.text,
          isPrimary ? s.textPrimary : s.textSecondary
        ]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    height: 56,
    borderRadius: theme.borderRadius.m,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.l,
    width: '100%',
  },
  primary: {
    backgroundColor: theme.colors.primary,
  },
  secondary: {
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    ...theme.typography.button,
  },
  textPrimary: {
    color: theme.colors.textInverse,
  },
  textSecondary: {
    color: theme.colors.textPrimary,
  }
});
