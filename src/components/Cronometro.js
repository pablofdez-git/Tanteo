import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTiempoJugado } from '../lib/useTiempoJugado';
import { colors } from '../theme';

// Tiempo de la partida con su botón de pausa.
export default function Cronometro({ partida, onPausar, onReanudar }) {
  const tiempo = useTiempoJugado(partida);
  const enPausa = partida.reanudada_en === null;

  return (
    <View style={styles.tarjeta}>
      <View>
        <Text style={styles.tiempo}>{tiempo}</Text>
        <Text style={styles.estado}>{enPausa ? 'En pausa' : 'Jugando'}</Text>
      </View>
      <Pressable
        onPress={enPausa ? onReanudar : onPausar}
        accessibilityRole="button"
        accessibilityLabel={enPausa ? 'Reanudar' : 'Pausar'}
        style={({ pressed }) => [styles.boton, pressed && styles.pulsado]}
      >
        <Ionicons name={enPausa ? 'play' : 'pause'} size={28} color={colors.accentText} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  // "tabular-nums" hace que todas las cifras midan igual y el texto no baile.
  tiempo: {
    color: colors.text,
    fontSize: 40,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  estado: { color: colors.muted, fontSize: 14 },
  boton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  pulsado: { opacity: 0.6 },
});
