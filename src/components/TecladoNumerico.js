import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

const TECLAS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'borrar', '0', 'limpiar'];

// Teclado propio: así el del móvil no tapa el panel.
export default function TecladoNumerico({ onTecla }) {
  return (
    <View style={styles.teclado}>
      {TECLAS.map((tecla) => (
        <Pressable
          key={tecla}
          onPress={() => onTecla(tecla)}
          accessibilityRole="button"
          accessibilityLabel={tecla}
          style={({ pressed }) => [styles.tecla, pressed && styles.pulsada]}
        >
          {tecla === 'borrar' ? (
            <Ionicons name="backspace-outline" size={22} color={colors.text} />
          ) : (
            <Text style={styles.texto}>{tecla === 'limpiar' ? 'C' : tecla}</Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  teclado: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
  },
  tecla: {
    width: '32%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.surface2,
  },
  pulsada: { opacity: 0.6 },
  texto: { color: colors.text, fontSize: 20, fontWeight: '600' },
});
