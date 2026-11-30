import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

const OPCIONES = [
  { signo: 1, texto: 'Sumar' },
  { signo: -1, texto: 'Restar' },
];

export default function SelectorSigno({ signo, onCambiar }) {
  return (
    <View style={styles.fondo}>
      {OPCIONES.map((opcion) => {
        const activa = opcion.signo === signo;
        return (
          <Pressable
            key={opcion.texto}
            onPress={() => onCambiar(opcion.signo)}
            accessibilityRole="button"
            accessibilityState={{ selected: activa }}
            style={[styles.opcion, activa && styles.activa]}
          >
            <Text style={[styles.texto, activa && styles.textoActivo]}>{opcion.texto}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  fondo: { flexDirection: 'row', padding: 3, borderRadius: 12, backgroundColor: colors.bg },
  opcion: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 10 },
  activa: { backgroundColor: colors.accent },
  texto: { color: colors.muted, fontSize: 14, fontWeight: '600' },
  textoActivo: { color: colors.accentText },
});
