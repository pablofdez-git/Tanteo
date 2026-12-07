import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatearCorto } from '../lib/cronometro';
import { turnoActual } from '../lib/turnos';
import { useReloj } from '../lib/useTiempoJugado';
import { colors } from '../theme';
import BotonPrincipal from './BotonPrincipal';

// De quién es el turno, cuánto lleva y los botones para pasarlo o volver.
export default function BarraTurnos({ partida, onSiguiente, onAnterior }) {
  const reloj = useReloj(partida);
  const actual = turnoActual(partida.turnos);

  // Se empieza a mano: la colocación inicial no cuenta como turno.
  if (!actual) {
    return <BotonPrincipal texto="Empezar turnos" onPress={onSiguiente} />;
  }

  const jugador = partida.participantes.find(
    (participante) => participante.id === actual.jugador_id
  );
  const enPausa = partida.reanudada_en === null;
  const sinAnterior = partida.turnos.length < 2;

  return (
    <View style={[styles.tarjeta, { borderColor: jugador.color }]}>
      <View style={styles.fila}>
        <View style={[styles.punto, { backgroundColor: jugador.color }]} />
        <Text style={styles.nombre} numberOfLines={1}>
          Turno de {jugador.nombre}
        </Text>
        <Text style={styles.tiempo}>{formatearCorto(reloj - actual.inicio)}</Text>
      </View>
      <View style={styles.fila}>
        <Pressable
          onPress={onAnterior}
          disabled={sinAnterior}
          accessibilityRole="button"
          accessibilityLabel="Turno anterior"
          style={({ pressed }) => [
            styles.anterior,
            sinAnterior && styles.desactivado,
            pressed && styles.pulsado,
          ]}
        >
          <Ionicons name="arrow-undo" size={22} color={colors.text} />
        </Pressable>
        <View style={styles.siguiente}>
          <BotonPrincipal texto="Siguiente turno" onPress={onSiguiente} desactivado={enPausa} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    gap: 12,
    padding: 14,
    borderRadius: 20,
    borderWidth: 2,
    backgroundColor: colors.surface,
  },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  punto: { width: 14, height: 14, borderRadius: 7 },
  nombre: { flex: 1, color: colors.text, fontSize: 18, fontWeight: '600' },
  tiempo: {
    color: colors.text,
    fontSize: 24,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  anterior: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface2,
  },
  desactivado: { opacity: 0.4 },
  pulsado: { opacity: 0.6 },
  siguiente: { flex: 1 },
});
