import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

const EDICIONES = [
  { id: 'antigua', nombre: 'Edición antigua' },
  { id: 'nueva', nombre: 'Edición nueva' },
];

export default function SelectorEdicion({ edicion, onCambiar }) {
  return (
    <View style={styles.fondo}>
      {EDICIONES.map((opcion) => {
        const activa = opcion.id === edicion;
        return (
          <Pressable
            key={opcion.id}
            onPress={() => onCambiar(opcion.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: activa }}
            style={[styles.opcion, activa && styles.activa]}
          >
            <Text style={[styles.texto, activa && styles.textoActivo]}>{opcion.nombre}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  fondo: { flexDirection: 'row', padding: 3, borderRadius: 12, backgroundColor: colors.bg },
  opcion: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  activa: { backgroundColor: colors.accent },
  texto: { color: colors.muted, fontSize: 13, fontWeight: '600' },
  textoActivo: { color: colors.accentText },
});
