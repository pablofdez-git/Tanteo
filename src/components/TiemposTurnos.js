import { StyleSheet, Text, View } from 'react-native';

import { formatearCorto } from '../lib/cronometro';
import { resumenTurnos } from '../lib/turnos';
import { colors } from '../theme';

// Cuánto tardó cada jugador en sus turnos. Primero, la media más baja.
export default function TiemposTurnos({ participantes, turnos }) {
  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>Tiempo por turnos</Text>
      <View style={styles.fila}>
        <Text style={[styles.nombre, styles.cabecera]}>Jugador</Text>
        <Text style={[styles.columna, styles.cabecera]}>Turnos</Text>
        <Text style={[styles.columna, styles.cabecera]}>Total</Text>
        <Text style={[styles.columna, styles.cabecera]}>Media</Text>
      </View>
      {resumenTurnos(participantes, turnos).map((fila) => (
        <View key={fila.id} style={styles.fila}>
          <View style={[styles.punto, { backgroundColor: fila.color }]} />
          <Text style={styles.nombre} numberOfLines={1}>
            {fila.nombre}
          </Text>
          <Text style={styles.columna}>{fila.cantidad}</Text>
          <Text style={styles.columna}>{formatearCorto(fila.total)}</Text>
          <Text style={[styles.columna, styles.media]}>
            {fila.media === null ? '—' : formatearCorto(fila.media)}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    gap: 10,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  titulo: { color: colors.text, fontSize: 15, fontWeight: '600' },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  punto: { width: 10, height: 10, borderRadius: 5 },
  nombre: { flex: 1, color: colors.text, fontSize: 14, fontWeight: '600' },
  columna: {
    width: 58,
    textAlign: 'right',
    color: colors.muted,
    fontSize: 14,
    fontVariant: ['tabular-nums'],
  },
  media: { color: colors.text, fontWeight: 'bold' },
  cabecera: { color: colors.muted, fontSize: 12, fontWeight: 'normal' },
});
