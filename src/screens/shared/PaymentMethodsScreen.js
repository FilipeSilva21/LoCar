import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { Button } from '../../components/Button';

export const PaymentMethodsScreen = ({ navigation }) => {
  const theme = useTheme();
  const s = styles(theme);

  const handleAddCard = () => {
    Alert.alert(
      'Em Breve',
      'A integração com Mercado Pago para tokenização de cartões será implementada na próxima versão.'
    );
  };

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <View style={s.headerRow}>
        <Ionicons 
          name="arrow-back" 
          size={24} 
          color={theme.colors.textPrimary} 
          onPress={() => navigation.goBack()}
        />
        <Text style={s.title}>Pagamento</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.section}>
          <Text style={s.sectionTitle}>Cartões Cadastrados</Text>
          
          <View style={s.emptyCard}>
            <Ionicons name="card-outline" size={48} color={theme.colors.textHint} />
            <Text style={s.emptyText}>Nenhum cartão cadastrado</Text>
            <Text style={s.emptySubtext}>
              Adicione um cartão de crédito para garantia nas locações.
            </Text>
          </View>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Outras Formas</Text>
          
          <View style={s.methodRow}>
            <View style={s.methodIcon}>
              <Text style={{ fontSize: 24 }}>💰</Text>
            </View>
            <View style={s.methodInfo}>
              <Text style={s.methodTitle}>PIX</Text>
              <Text style={s.methodDesc}>Pagamento instantâneo via código PIX</Text>
            </View>
            <Ionicons name="checkmark-circle" size={24} color={theme.colors.success} />
          </View>
        </View>

        <View style={s.buttonContainer}>
          <Button
            title="Adicionar Cartão de Crédito"
            onPress={handleAddCard}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.l,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  title: {
    ...theme.typography.h2,
  },
  scroll: {
    padding: theme.spacing.l,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.m,
  },
  emptyCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
  },
  emptyText: {
    ...theme.typography.body,
    fontWeight: '600',
    marginTop: theme.spacing.m,
    marginBottom: theme.spacing.xs,
  },
  emptySubtext: {
    ...theme.typography.caption,
    textAlign: 'center',
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.m,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.m,
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    ...theme.typography.body,
    fontWeight: '600',
  },
  methodDesc: {
    ...theme.typography.caption,
  },
  buttonContainer: {
    marginTop: theme.spacing.m,
  },
});
