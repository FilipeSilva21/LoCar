import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList, ActivityIndicator, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';

export const Select = ({
  label,
  placeholder = 'Selecione...',
  options = [],       // [{ label: 'Label', value: 'value' }]
  value,
  onValueChange,
  error,
  loading = false,
  searchable = false,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const theme = useTheme();
  const s = styles(theme);

  const selectedOption = options.find(opt => opt.value === value);

  const filteredOptions = searchable && searchText
    ? options.filter(opt => opt.label.toLowerCase().includes(searchText.toLowerCase()))
    : options;

  const handleOpen = () => {
    if (!loading && options.length > 0) {
      setSearchText('');
      setModalVisible(true);
    }
  };

  return (
    <View style={s.container}>
      {label && <Text style={s.label}>{label}</Text>}
      <TouchableOpacity
        style={[s.select, error && s.selectError]}
        onPress={handleOpen}
        activeOpacity={0.7}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color={theme.colors.accent} style={{ marginRight: theme.spacing.s }} />
        ) : null}
        <Text style={[s.selectText, !selectedOption && s.placeholder]}>
          {loading ? 'Carregando...' : selectedOption ? selectedOption.label : placeholder}
        </Text>
        <Ionicons name="chevron-down" size={20} color={theme.colors.textHint} />
      </TouchableOpacity>
      {error && <Text style={s.errorText}>{error}</Text>}

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={s.backdrop}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={s.modalContainer}>
            <View style={s.modalHeader}>
              <Text style={s.modalTitle}>{label || 'Selecione'}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
              </TouchableOpacity>
            </View>
            {searchable && (
              <View style={s.searchContainer}>
                <Ionicons name="search" size={18} color={theme.colors.textHint} style={{ marginRight: theme.spacing.s }} />
                <TextInput
                  style={s.searchInput}
                  placeholder="Buscar..."
                  placeholderTextColor={theme.colors.textHint}
                  value={searchText}
                  onChangeText={setSearchText}
                  autoFocus
                />
              </View>
            )}
            <FlatList
              data={filteredOptions}
              keyExtractor={(item) => String(item.value)}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    s.option,
                    item.value === value && s.optionSelected,
                  ]}
                  onPress={() => {
                    onValueChange(item.value);
                    setModalVisible(false);
                  }}
                >
                  <Text style={[
                    s.optionText,
                    item.value === value && s.optionTextSelected,
                  ]}>
                    {item.label}
                  </Text>
                  {item.value === value && (
                    <Ionicons name="checkmark" size={20} color={theme.colors.accent} />
                  )}
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <View style={s.emptyContainer}>
                  <Text style={s.emptyText}>Nenhum resultado encontrado</Text>
                </View>
              }
            />
          </View>
        </TouchableOpacity>
      </Modal>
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
  select: {
    height: 52,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.m,
    paddingHorizontal: theme.spacing.m,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectError: {
    borderColor: theme.colors.error,
  },
  selectText: {
    ...theme.typography.body,
    flex: 1,
  },
  placeholder: {
    color: theme.colors.textHint,
  },
  errorText: {
    ...theme.typography.caption,
    color: theme.colors.error,
    marginTop: theme.spacing.xs,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.borderRadius.xl,
    borderTopRightRadius: theme.borderRadius.xl,
    maxHeight: '70%',
    paddingBottom: theme.spacing.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.l,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  modalTitle: {
    ...theme.typography.h3,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: theme.spacing.m,
    paddingHorizontal: theme.spacing.m,
    height: 44,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.m,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  searchInput: {
    flex: 1,
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    height: '100%',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.l,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  optionSelected: {
    backgroundColor: theme.colors.background,
  },
  optionText: {
    ...theme.typography.body,
  },
  optionTextSelected: {
    fontWeight: '600',
    color: theme.colors.accent,
  },
  emptyContainer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...theme.typography.bodySecondary,
  },
});
