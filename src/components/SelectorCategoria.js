import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Botones para elegir de dónde vienen los puntos.
export default function SelectorCategoria({ categorias, elegida, onElegir }) {
  return (
    <View style={styles.rejilla}>
      {categorias.map((categoria) => {
        const activa = categoria.id === elegida;
        return (
          <Pressable
            key={categoria.id}
            onPress={() => onElegir(categoria.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: activa }}
            style={[styles.boton, activa && styles.activo]}
          >
            <View style={[styles.marca, { backgroundColor: categoria.color }]} />
            <Text style={styles.texto} numberOfLines={2}>
              {categoria.nombre}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  rejilla: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  boton: {
    flexGrow: 1,
    flexBasis: '30%',
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.bg,
  },
  activo: { borderColor: colors.accent, backgroundColor: colors.surface2 },
  marca: { width: 10, height: 10, borderRadius: 3 },
  // flexShrink: los nombres largos pasan a dos líneas en vez de salirse del botón.
  texto: { flexShrink: 1, color: colors.text, fontSize: 13, fontWeight: '600', textAlign: 'center' },
});
