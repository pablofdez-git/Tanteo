import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Un puesto de la clasificación final. Si recibe onPress, se puede tocar para corregir.
export default function FilaClasificacion({ participante, onPress }) {
  const { nombre, color, total, posicion, ganador } = participante;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityLabel={onPress ? `Corregir los puntos de ${nombre}` : undefined}
      style={({ pressed }) => [
        styles.fila,
        Boolean(ganador) && { borderColor: color },
        pressed && styles.pulsada,
      ]}
    >
      <Text style={styles.posicion}>{posicion}º</Text>
      <View style={[styles.punto, { backgroundColor: color }]} />
      <Text style={styles.nombre}>{nombre}</Text>
      {Boolean(ganador) && <Ionicons name="trophy" size={20} color={colors.accent} />}
      <Text style={styles.total}>{total}</Text>
      {onPress && <Ionicons name="create-outline" size={18} color={colors.muted} />}
    </Pressable>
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
  pulsada: { opacity: 0.6 },
  posicion: { width: 28, color: colors.muted, fontSize: 16, fontWeight: '600' },
  punto: { width: 14, height: 14, borderRadius: 7 },
  nombre: { flex: 1, color: colors.text, fontSize: 17, fontWeight: '600' },
  total: { color: colors.text, fontSize: 24, fontWeight: 'bold' },
});
