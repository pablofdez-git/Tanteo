import { StyleSheet, TextInput } from 'react-native';

import { colors } from '../theme';

// Campo de texto para filtrar una lista.
export default function Buscador({ texto, onCambiar, ayuda }) {
  return (
    <TextInput
      value={texto}
      onChangeText={onCambiar}
      placeholder={ayuda}
      placeholderTextColor={colors.muted}
      accessibilityLabel={ayuda}
      autoCorrect={false}
      style={styles.campo}
    />
  );
}

const styles = StyleSheet.create({
  campo: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 15,
  },
});
