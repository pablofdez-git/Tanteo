import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { formatearCorto } from '../lib/cronometro';
import { tiempoDeJugador, turnoActual } from '../lib/turnos';
import { useReloj } from '../lib/useTiempoJugado';
import { colors } from '../theme';

// Contador de un jugador dentro de su tarjeta; resaltado si es su turno.
export default function TiempoJugador({ partida, jugadorId }) {
  const reloj = useReloj(partida);
  const suTurno = turnoActual(partida.turnos)?.jugador_id === jugadorId;
  const color = suTurno ? colors.accent : colors.muted;

  return (
    <View style={styles.fila}>
      <Ionicons name={suTurno ? 'hourglass' : 'hourglass-outline'} size={14} color={color} />
      <Text style={[styles.tiempo, { color }]}>
        {formatearCorto(tiempoDeJugador(partida.turnos, jugadorId, reloj))}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  tiempo: { fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'] },
});
