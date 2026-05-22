import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';

const FAQ_ITEMS = [
  {
    question: 'Como funciona o LoCar?',
    answer: 'O LoCar conecta proprietários de carros ociosos a pessoas que precisam de uma locação temporária. Você pode buscar veículos próximos no mapa, reservar, combinar detalhes no chat e fazer a vistoria pelo app.',
  },
  {
    question: 'Como faço para alugar meu carro?',
    answer: 'Vá em Perfil → Alternar para Proprietário → Meus Carros → Adicionar Veículo. Preencha os dados do carro, defina a diária e selecione os dias disponíveis no calendário.',
  },
  {
    question: 'Qual a política de cancelamento?',
    answer: 'Cancelamentos com mais de 24h de antecedência têm reembolso integral. Com menos de 24h, é cobrada uma multa de 30% do valor da reserva.',
  },
  {
    question: 'Como funciona a vistoria?',
    answer: 'No check-in e check-out, ambas as partes tiram fotos dos 6 ângulos do veículo pelo app (frente, traseira, laterais, painel e teto). Isso garante que não houve avarias durante o uso.',
  },
  {
    question: 'Quais métodos de pagamento são aceitos?',
    answer: 'Aceitamos PIX (aprovação instantânea) e Cartão de Crédito via Mercado Pago. É obrigatório ter um cartão cadastrado como garantia, mesmo pagando via PIX.',
  },
  {
    question: 'Como entro em contato com o locador/locatário?',
    answer: 'Após a confirmação do pagamento, um chat interno é liberado para que vocês combinem os detalhes da entrega das chaves.',
  },
];

export const HelpScreen = ({ navigation }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const theme = useTheme();
  const s = styles(theme);

  const toggleItem = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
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
        <Text style={s.title}>Ajuda</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.sectionTitle}>Perguntas Frequentes</Text>

        {FAQ_ITEMS.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={s.faqItem}
            onPress={() => toggleItem(index)}
            activeOpacity={0.7}
          >
            <View style={s.faqHeader}>
              <Text style={s.faqQuestion}>{item.question}</Text>
              <Ionicons
                name={expandedIndex === index ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={theme.colors.textHint}
              />
            </View>
            {expandedIndex === index && (
              <Text style={s.faqAnswer}>{item.answer}</Text>
            )}
          </TouchableOpacity>
        ))}

        <View style={s.contactSection}>
          <Text style={s.sectionTitle}>Precisa de mais ajuda?</Text>
          
          <TouchableOpacity 
            style={s.contactRow}
            onPress={() => Linking.openURL('mailto:suporte@locar.app')}
          >
            <Ionicons name="mail-outline" size={24} color={theme.colors.accent} />
            <View style={s.contactInfo}>
              <Text style={s.contactTitle}>Email</Text>
              <Text style={s.contactValue}>suporte@locar.app</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={s.contactRow}
            onPress={() => Linking.openURL('tel:+5511999999999')}
          >
            <Ionicons name="call-outline" size={24} color={theme.colors.accent} />
            <View style={s.contactInfo}>
              <Text style={s.contactTitle}>Telefone</Text>
              <Text style={s.contactValue}>(11) 99999-9999</Text>
            </View>
          </TouchableOpacity>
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
  sectionTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.m,
  },
  faqItem: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.s,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    ...theme.typography.body,
    fontWeight: '600',
    flex: 1,
    marginRight: theme.spacing.s,
  },
  faqAnswer: {
    ...theme.typography.bodySecondary,
    marginTop: theme.spacing.m,
    lineHeight: 22,
  },
  contactSection: {
    marginTop: theme.spacing.xl,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.s,
  },
  contactInfo: {
    marginLeft: theme.spacing.m,
  },
  contactTitle: {
    ...theme.typography.body,
    fontWeight: '600',
  },
  contactValue: {
    ...theme.typography.caption,
  },
});
