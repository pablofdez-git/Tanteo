import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef } from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BotonPrincipal from '../../src/components/BotonPrincipal';
import BotonTexto from '../../src/components/BotonTexto';
import FilaClasificacion from '../../src/components/FilaClasificacion';
import FotoPartida from '../../src/components/FotoPartida';
import TiemposTurnos from '../../src/components/TiemposTurnos';
import { buscarJuego } from '../../src/games';
import { usePartida } from '../../src/data/usePartida';
import { usePartidaEnCurso } from '../../src/data/usePartidaEnCurso';
import { clasificar } from '../../src/lib/clasificacion';
import { formatearTiempo } from '../../src/lib/cronometro';
import { colors } from '../../src/theme';

// Resultado de la partida recién terminada.
export default function Resumen() {
  const { id } = useLocalSearchParams();
  const { partida, ponerFoto } = usePartida(id);
  const { partida: enCurso, crear } = usePartidaEnCurso();
  const router = useRouter();
  const margenes = useSafeAreaInsets();
  const creando = useRef(false); // evita dos partidas por un doble toque

  if (!partida) return null;

  // Otra partida igual: mismo juego, expansiones, jugadores y orden de turno.
  const revancha = async () => {
    // undefined = aún no se sabe si hay una en curso.
    if (enCurso === undefined || creando.current) return;
    if (enCurso) {
      Alert.alert('Ya hay una partida en curso', 'Termínala o descártala antes.');
      return;
    }
    creando.current = true;
    await crear({
      juegoId: partida.juego_id,
      expansiones: partida.expansiones,
      medirTurnos: partida.medir_turnos === 1,
      jugadorIds: partida.participantes.map((participante) => participante.id),
    });
    router.replace('/partida/en-curso');
  };

  return (
    <ScrollView
      style={styles.pantalla}
      contentContainerStyle={[styles.contenido, { paddingBottom: margenes.bottom + 16 }]}
    >
      <Text style={styles.detalle}>
        {buscarJuego(partida.juego_id)?.nombre} · {formatearTiempo(partida.duracion)}
      </Text>
      {clasificar(partida.participantes).map((participante) => (
        <FilaClasificacion key={participante.id} participante={participante} />
      ))}
      {partida.turnos.length > 0 && (
        <TiemposTurnos participantes={partida.participantes} turnos={partida.turnos} />
      )}
      <FotoPartida foto={partida.foto_uri} onCambiar={ponerFoto} />
      <BotonPrincipal texto="Revancha" onPress={revancha} />
      <BotonTexto texto="Volver al inicio" onPress={() => router.dismissAll()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  contenido: { gap: 12, padding: 20 },
  detalle: { color: colors.muted, fontSize: 15, textAlign: 'center' },
});
