import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

const VALORES = [1, 2, 3, 4, 5, 10];

// Rellenan la cantidad de un toque; se confirma con el botón principal.
export default function BotonesRapidos({ onElegir }) {
  return (
    <View style={styles.fila}>
      {VALORES.map((valor) => (
        <Pressable
          key={valor}
          onPress={() => onElegir(String(valor))}
          accessibilityRole="button"
          style={({ pressed }) => [styles.boton, pressed && styles.pulsado]}
        >
          <Text style={styles.texto}>{valor}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', gap: 6 },
  boton: {
    flex: 1,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pulsado: { opacity: 0.6 },
  texto: { color: colors.text, fontSize: 15, fontWeight: '600' },
});
