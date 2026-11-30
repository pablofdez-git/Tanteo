import { Stack, useRouter } from 'expo-router';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BotonTexto from '../../src/components/BotonTexto';
import Cronometro from '../../src/components/Cronometro';
import FilaParticipante from '../../src/components/FilaParticipante';
import { buscarJuego } from '../../src/data/buscarJuego';
import { usePartidaEnCurso } from '../../src/data/usePartidaEnCurso';
import { colors } from '../../src/theme';

export default function EnCurso() {
  const { partida, pausar, reanudar, descartar } = usePartidaEnCurso();
  const router = useRouter();
  const margenes = useSafeAreaInsets();

  // Mientras carga (o justo después de descartar) no hay nada que pintar.
  if (!partida) return null;

  const confirmarDescartar = () => {
    Alert.alert('Descartar partida', 'Se perderá esta partida. ¿Seguro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Descartar',
        style: 'destructive',
        onPress: async () => {
          await descartar();
          router.back();
        },
      },
    ]);
  };

  return (
    <>
      <Stack.Screen options={{ title: buscarJuego(partida.juego_id)?.nombre }} />
      <ScrollView
        style={styles.pantalla}
        contentContainerStyle={[styles.contenido, { paddingBottom: margenes.bottom + 16 }]}
      >
        <Cronometro partida={partida} onPausar={pausar} onReanudar={reanudar} />
        {partida.participantes.map((participante) => (
          <FilaParticipante key={participante.id} participante={participante} />
        ))}
        <BotonTexto texto="Descartar partida" onPress={confirmarDescartar} peligro />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  contenido: { gap: 12, padding: 20 },
});
