import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Un jugador dentro de la partida. Los botones para puntuar llegan en el paso 2.
export default function FilaParticipante({ participante }) {
  return (
    <View style={[styles.fila, { borderColor: participante.color }]}>
      <View style={[styles.punto, { backgroundColor: participante.color }]} />
      <Text style={styles.nombre}>{participante.nombre}</Text>
      <Text style={styles.total}>{participante.total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: 2,
    backgroundColor: colors.surface,
  },
  punto: { width: 16, height: 16, borderRadius: 8 },
  nombre: { flex: 1, color: colors.text, fontSize: 17, fontWeight: '600' },
  total: { color: colors.text, fontSize: 24, fontWeight: 'bold' },
});
