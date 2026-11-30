import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Una barra por jugador, proporcional a quien más victorias tiene.
export default function BarrasVictorias({ jugadores }) {
  const maximo = Math.max(1, ...jugadores.map((jugador) => jugador.victorias));

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>Victorias</Text>
      {jugadores.map((jugador) => (
        <View key={jugador.id} style={styles.fila}>
          <Text style={styles.nombre} numberOfLines={1}>
            {jugador.nombre}
          </Text>
          <View style={styles.carril}>
            <View
              style={[
                styles.barra,
                {
                  width: `${(jugador.victorias / maximo) * 100}%`,
                  backgroundColor: jugador.color,
                },
              ]}
            />
          </View>
          <Text style={styles.numero}>{jugador.victorias}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  titulo: { color: colors.text, fontSize: 15, fontWeight: '600' },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nombre: { width: 70, color: colors.text, fontSize: 13 },
  carril: { flex: 1, height: 14, borderRadius: 7, backgroundColor: colors.bg },
  barra: { height: 14, borderRadius: 7 },
  numero: {
    width: 28,
    textAlign: 'right',
    color: colors.text,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
