import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme';

export const Checkbox = ({ label, checked, onChange, disabled }) => {
  const theme = useTheme();
  const s = styles(theme);

  return (
    <TouchableOpacity
      style={[s.container, disabled && s.disabled]}
      onPress={() => onChange(!checked)}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <View style={[s.box, checked && s.boxChecked]}>
        {checked && <View style={s.checkmark} />}
      </View>
      <Text style={s.label}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.s,
  },
  disabled: {
    opacity: 0.5,
  },
  box: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.m,
  },
  boxChecked: {
    backgroundColor: theme.colors.primary,
  },
  checkmark: {
    width: 12,
    height: 12,
    backgroundColor: '#fff',
    borderRadius: 2,
  },
  label: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
});
