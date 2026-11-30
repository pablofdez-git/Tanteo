import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Chips para ver todas las partidas o solo las de un jugador (elegido = null: todas).
export default function FiltroJugadores({ jugadores, elegido, onElegir }) {
  const opciones = [{ id: null, nombre: 'Todas' }, ...jugadores];

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.fila}>
      {opciones.map((opcion) => {
        const activa = opcion.id === elegido;
        return (
          <Pressable
            key={opcion.id ?? 'todas'}
            onPress={() => onElegir(opcion.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: activa }}
            style={[styles.chip, activa && styles.activo]}
          >
            {opcion.color && <View style={[styles.punto, { backgroundColor: opcion.color }]} />}
            <Text style={[styles.texto, activa && styles.textoActivo]}>{opcion.nombre}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fila: { gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  activo: { borderColor: colors.text, backgroundColor: colors.text },
  punto: { width: 10, height: 10, borderRadius: 5 },
  texto: { color: colors.text, fontSize: 13, fontWeight: '600' },
  textoActivo: { color: colors.bg },
});
