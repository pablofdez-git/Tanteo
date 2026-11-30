import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../theme';

// Botón secundario, sin fondo. "peligro" lo pinta en rojo.
export default function BotonTexto({ texto, onPress, peligro = false }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.boton, pressed && styles.pulsado]}
    >
      <Text style={[styles.texto, peligro && styles.peligro]}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  pulsado: { opacity: 0.6 },
  texto: { color: colors.muted, fontSize: 15 },
  peligro: { color: colors.peligro },
});
