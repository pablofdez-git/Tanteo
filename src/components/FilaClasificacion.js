import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Un puesto de la clasificación final.
export default function FilaClasificacion({ participante }) {
  const { nombre, color, total, posicion, ganador } = participante;

  return (
    <View style={[styles.fila, ganador && { borderColor: color }]}>
      <Text style={styles.posicion}>{posicion}º</Text>
      <View style={[styles.punto, { backgroundColor: color }]} />
      <Text style={styles.nombre}>{nombre}</Text>
      {Boolean(ganador) && <Ionicons name="trophy" size={20} color={colors.accent} />}
      <Text style={styles.total}>{total}</Text>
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
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  posicion: { width: 28, color: colors.muted, fontSize: 16, fontWeight: '600' },
  punto: { width: 14, height: 14, borderRadius: 7 },
  nombre: { flex: 1, color: colors.text, fontSize: 17, fontWeight: '600' },
  total: { color: colors.text, fontSize: 24, fontWeight: 'bold' },
});
