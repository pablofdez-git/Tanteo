import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../theme';

// Botón ámbar para la acción principal de una pantalla.
export default function BotonPrincipal({ texto, onPress, desactivado = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={desactivado}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.boton,
        pressed && styles.pulsado,
        desactivado && styles.desactivado,
      ]}
    >
      <Text style={styles.texto}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.accent,
  },
  pulsado: { opacity: 0.6 },
  desactivado: { opacity: 0.4 },
  texto: { color: colors.accentText, fontSize: 15, fontWeight: '600' },
});
