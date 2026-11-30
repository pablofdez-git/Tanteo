import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Chip para elegir un jugador. "turno" es su número de orden, o 0 si no juega.
export default function ChipJugador({ jugador, turno, onPress }) {
  const elegido = turno > 0;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: elegido }}
      style={[styles.chip, elegido && { borderColor: jugador.color }]}
    >
      <View style={[styles.circulo, { backgroundColor: jugador.color }]}>
        <Text style={styles.turno}>{elegido ? turno : ''}</Text>
      </View>
      <Text style={[styles.nombre, !elegido && styles.apagado]}>{jugador.nombre}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 48,
    paddingLeft: 10,
    paddingRight: 16,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.surface2,
    backgroundColor: colors.surface2,
  },
  circulo: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  turno: { color: colors.bg, fontSize: 14, fontWeight: 'bold' },
  nombre: { color: colors.text, fontSize: 15, fontWeight: '600' },
  apagado: { color: colors.muted },
});
