import { StyleSheet, Switch, Text, View } from 'react-native';

import { colors } from '../theme';

// Opción de sí o no, con una explicación debajo.
export default function InterruptorOpcion({ titulo, ayuda, activado, onCambiar }) {
  return (
    <View style={styles.tarjeta}>
      <View style={styles.textos}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.ayuda}>{ayuda}</Text>
      </View>
      <Switch
        value={activado}
        onValueChange={onCambiar}
        accessibilityLabel={titulo}
        trackColor={{ false: colors.surface2, true: colors.accent }}
        thumbColor={colors.text}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },
  textos: { flex: 1, gap: 2 },
  titulo: { color: colors.text, fontSize: 16, fontWeight: '600' },
  ayuda: { color: colors.muted, fontSize: 13 },
});
