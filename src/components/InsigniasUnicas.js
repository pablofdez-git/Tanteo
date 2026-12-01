import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { colors } from '../theme';

// Iconos de las categorías únicas que tiene un jugador.
export default function InsigniasUnicas({ categorias }) {
  return (
    <View style={styles.fila}>
      {categorias.map((categoria) => (
        <View key={categoria.id} style={[styles.insignia, { borderColor: categoria.color }]}>
          <MaterialCommunityIcons name={categoria.icono} size={16} color={categoria.color} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', gap: 4 },
  insignia: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface2,
  },
});
