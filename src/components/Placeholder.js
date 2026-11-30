import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Contenido provisional para las pantallas que aún están vacías.
export default function Placeholder({ icono, titulo, descripcion }) {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Ionicons name={icono} size={48} color={colors.accent} />
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.descripcion}>{descripcion}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.bg,
  },
  tarjeta: {
    alignItems: 'center',
    gap: 12,
    padding: 32,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  titulo: { color: colors.text, fontSize: 22, fontWeight: 'bold' },
  descripcion: { color: colors.muted, fontSize: 15, textAlign: 'center' },
});
