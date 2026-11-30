import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BotonTexto from '../../src/components/BotonTexto';
import Cronometro from '../../src/components/Cronometro';
import PanelPuntuar from '../../src/components/PanelPuntuar';
import TarjetaParticipante from '../../src/components/TarjetaParticipante';
import { buscarJuego } from '../../src/data/buscarJuego';
import { usePartidaEnCurso } from '../../src/data/usePartidaEnCurso';
import { textoPosicion } from '../../src/lib/posiciones';
import { colors } from '../../src/theme';

export default function EnCurso() {
  const { partida, anotar, pausar, reanudar, descartar } = usePartidaEnCurso();
  const [puntuando, setPuntuando] = useState(null); // id del jugador con el panel abierto
  const router = useRouter();
  const margenes = useSafeAreaInsets();

  // Mientras carga (o justo después de descartar) no hay nada que pintar.
  if (!partida) return null;

  const elegido = partida.participantes.find((participante) => participante.id === puntuando);

  const guardarPuntos = async (puntos) => {
    await anotar({ jugadorId: puntuando, puntos });
    setPuntuando(null);
  };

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
        <View style={styles.rejilla}>
          {partida.participantes.map((participante) => (
            <TarjetaParticipante
              key={participante.id}
              participante={participante}
              posicion={textoPosicion(participante, partida.participantes)}
              onPress={() => setPuntuando(participante.id)}
            />
          ))}
        </View>
        <BotonTexto texto="Descartar partida" onPress={confirmarDescartar} peligro />
      </ScrollView>
      {elegido && (
        <PanelPuntuar
          participante={elegido}
          onAnotar={guardarPuntos}
          onCerrar={() => setPuntuando(null)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  contenido: { gap: 12, padding: 20 },
  rejilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
});
