import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BotonPrincipal from '../../src/components/BotonPrincipal';
import FilaClasificacion from '../../src/components/FilaClasificacion';
import FotoPartida from '../../src/components/FotoPartida';
import { buscarJuego } from '../../src/data/buscarJuego';
import { usePartida } from '../../src/data/usePartida';
import { clasificar } from '../../src/lib/clasificacion';
import { formatearTiempo } from '../../src/lib/cronometro';
import { colors } from '../../src/theme';

// Resultado de la partida recién terminada.
export default function Resumen() {
  const { id } = useLocalSearchParams();
  const { partida, ponerFoto } = usePartida(id);
  const router = useRouter();
  const margenes = useSafeAreaInsets();

  if (!partida) return null;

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
      <FotoPartida foto={partida.foto_uri} onCambiar={ponerFoto} />
      <BotonPrincipal texto="Volver al inicio" onPress={() => router.dismissAll()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  contenido: { gap: 12, padding: 20 },
  detalle: { color: colors.muted, fontSize: 15, textAlign: 'center' },
});
