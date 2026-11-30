import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { buscarJuego } from '../data/buscarJuego';
import { useTiempoJugado } from '../lib/useTiempoJugado';
import { colors } from '../theme';

// Aviso en el inicio para volver a la partida sin terminar.
export default function BannerPartida({ partida, onPress }) {
  const tiempo = useTiempoJugado(partida);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.banner, pressed && styles.pulsado]}
    >
      <Ionicons name="play-circle" size={40} color={colors.accentText} />
      <View style={styles.textos}>
        <Text style={styles.titulo}>
          {buscarJuego(partida.juego_id)?.nombre ?? 'Partida'} en curso
        </Text>
        <Text style={styles.detalle}>
          {partida.participantes.length} jugadores · {tiempo} · toca para seguir
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.accent,
  },
  pulsado: { opacity: 0.6 },
  textos: { flex: 1, gap: 2 },
  titulo: { color: colors.accentText, fontSize: 15, fontWeight: '600' },
  detalle: { color: colors.accentText, fontSize: 13 },
});
