import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { useAuthStore } from '../../store/useAuthStore';
import { useThemeStore } from '../../store/useThemeStore';

export const ProfileScreen = ({ navigation }) => {
  const { logout, toggleMode, currentMode, user } = useAuthStore();
  const { mode, toggleTheme } = useThemeStore();
  const theme = useTheme();
  const isRenter = currentMode === 'RENTER';
  const isDark = mode === 'dark';
  const s = styles(theme);

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <View style={s.header}>
        <View style={s.avatarPlaceholder}>
          <Text style={s.avatarText}>{user?.fullName?.charAt(0)}</Text>
        </View>
        <Text style={s.name}>{user?.fullName}</Text>
        <Text style={s.email}>{user?.email}</Text>
        
        <View style={s.badgeContainer}>
          <Text style={s.badgeText}>{isRenter ? 'Locatário' : 'Proprietário'}</Text>
        </View>
      </View>

      <View style={s.optionsContainer}>
        <TouchableOpacity style={s.optionRow} onPress={toggleMode}>
          <View style={s.optionLeft}>
            <Ionicons name="swap-horizontal" size={24} color={theme.colors.accent} />
            <Text style={s.optionText}>
              Alternar para {isRenter ? 'Proprietário' : 'Locatário'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textHint} />
        </TouchableOpacity>

        <TouchableOpacity style={s.optionRow} onPress={toggleTheme}>
          <View style={s.optionLeft}>
            <Ionicons name={isDark ? 'sunny' : 'moon'} size={24} color={theme.colors.accent} />
            <Text style={s.optionText}>
              {isDark ? 'Modo Claro' : 'Modo Escuro'}
            </Text>
          </View>
          <View style={[s.toggleTrack, isDark && s.toggleTrackActive]}>
            <View style={[s.toggleThumb, isDark && s.toggleThumbActive]} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={s.optionRow} onPress={() => navigation.navigate('EditProfile')}>
          <View style={s.optionLeft}>
            <Ionicons name="person-outline" size={24} color={theme.colors.accent} />
            <Text style={s.optionText}>Editar Dados Pessoais</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textHint} />
        </TouchableOpacity>

        <TouchableOpacity style={s.optionRow} onPress={() => navigation.navigate('PaymentMethods')}>
          <View style={s.optionLeft}>
            <Ionicons name="card-outline" size={24} color={theme.colors.accent} />
            <Text style={s.optionText}>Métodos de Pagamento</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textHint} />
        </TouchableOpacity>

        <TouchableOpacity style={s.optionRow} onPress={() => navigation.navigate('Help')}>
          <View style={s.optionLeft}>
            <Ionicons name="help-circle-outline" size={24} color={theme.colors.accent} />
            <Text style={s.optionText}>Ajuda e Suporte</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textHint} />
        </TouchableOpacity>

        <TouchableOpacity style={[s.optionRow, s.logoutRow]} onPress={logout}>
          <View style={s.optionLeft}>
            <Ionicons name="log-out-outline" size={24} color={theme.colors.error} />
            <Text style={[s.optionText, { color: theme.colors.error }]}>Sair da Conta</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.m,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  name: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.xs,
  },
  email: {
    ...theme.typography.bodySecondary,
    marginBottom: theme.spacing.m,
  },
  badgeContainer: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.xl,
  },
  badgeText: {
    ...theme.typography.caption,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: theme.colors.accent,
  },
  optionsContainer: {
    marginTop: theme.spacing.l,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.divider,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.l,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  logoutRow: {
    borderBottomWidth: 0,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: {
    ...theme.typography.body,
    marginLeft: theme.spacing.m,
    fontWeight: '500',
  },
  toggleTrack: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.border,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleTrackActive: {
    backgroundColor: theme.colors.accent,
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
});
