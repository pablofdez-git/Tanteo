import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Una cifra destacada con su explicación.
export default function TarjetaDato({ etiqueta, valor, detalle }) {
  return (
    <View style={styles.tarjeta}>
      <Text style={styles.texto}>{etiqueta}</Text>
      <Text style={styles.valor} numberOfLines={1} adjustsFontSizeToFit>
        {valor}
      </Text>
      <Text style={styles.texto}>{detalle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    width: '48.5%',
    gap: 2,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  texto: { color: colors.muted, fontSize: 12 },
  valor: { color: colors.text, fontSize: 24, fontWeight: 'bold' },
});
