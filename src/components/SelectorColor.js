import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { coloresJugador } from '../data/coloresJugador';
import { colors } from '../theme';

// Círculos para elegir el color de un jugador.
export default function SelectorColor({ elegido, onElegir }) {
  return (
    <View style={styles.fila}>
      {coloresJugador.map((color, indice) => (
        <Pressable
          key={color}
          onPress={() => onElegir(color)}
          accessibilityRole="button"
          accessibilityLabel={`Color ${indice + 1}`}
          accessibilityState={{ selected: color === elegido }}
          style={[styles.circulo, { backgroundColor: color }]}
        >
          {color === elegido && <Ionicons name="checkmark" size={24} color={colors.bg} />}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  circulo: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
