import { Stack, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BarraTurnos from '../../src/components/BarraTurnos';
import BotonPrincipal from '../../src/components/BotonPrincipal';
import BotonTexto from '../../src/components/BotonTexto';
import Cronometro from '../../src/components/Cronometro';
import ElegirExpansiones from '../../src/components/ElegirExpansiones';
import PanelPuntuar from '../../src/components/PanelPuntuar';
import RegistroJugadas from '../../src/components/RegistroJugadas';
import TarjetaParticipante from '../../src/components/TarjetaParticipante';
import TiempoJugador from '../../src/components/TiempoJugador';
import { buscarJuego } from '../../src/games';
import { usePartidaEnCurso } from '../../src/data/usePartidaEnCurso';
import {
  categoriasDePartida,
  categoriasQueSePierden,
  objetivoDePartida,
} from '../../src/lib/juegos';
import { textoPosicion } from '../../src/lib/posiciones';
import { colors } from '../../src/theme';

export default function EnCurso() {
  const {
    partida,
    anotar,
    pausar,
    reanudar,
    descartar,
    deshacer,
    finalizar,
    ponerExpansiones,
    pasarTurno,
    volverTurno,
  } = usePartidaEnCurso();
  const [puntuando, setPuntuando] = useState(null); // id del jugador con el panel abierto
  const ocupado = useRef(false); // evita dos operaciones a la vez por un doble toque
  const router = useRouter();
  const margenes = useSafeAreaInsets();

  // Mientras carga (o justo después de descartar) no hay nada que pintar.
  if (!partida) return null;

  const elegido = partida.participantes.find((participante) => participante.id === puntuando);

  const juego = buscarJuego(partida.juego_id);
  const categorias = categoriasDePartida(juego, partida.expansiones);
  const objetivo = objetivoDePartida(juego, partida.expansiones);

  const terminar = async () => {
    const { id } = partida;
    await finalizar();
    // "replace" para que la flecha de volver no regrese a la partida cerrada.
    router.replace({ pathname: '/partida/resumen', params: { id } });
  };

  // Se pregunta en vez de cerrar sola: un toque equivocado no acaba la partida.
  const avisarObjetivo = (nombre, total) => {
    Alert.alert(`${nombre} llega a ${total} puntos`, `El objetivo son ${objetivo}.`, [
      { text: 'Seguir jugando', style: 'cancel' },
      { text: 'Finalizar', onPress: terminar },
    ]);
  };

  const guardarPuntos = async (puntos, categoria) => {
    const total = elegido.total + puntos;
    await anotar({ jugadorId: puntuando, puntos, categoria });
    setPuntuando(null);
    if (objetivo && puntos > 0 && total >= objetivo) avisarObjetivo(elegido.nombre, total);
  };

  // No se puede quitar una expansión si ya hay puntos en sus categorías.
  const cambiarExpansiones = (expansiones) => {
    const perdidas = categoriasQueSePierden(juego, expansiones, partida.jugadas);
    if (perdidas.length > 0) {
      Alert.alert(
        'No se puede quitar',
        `Ya hay puntos anotados en: ${perdidas.join(', ')}. Deshaz antes esas jugadas.`
      );
      return;
    }
    ponerExpansiones(expansiones);
  };

  const sinSolapar = async (accion) => {
    if (ocupado.current) return;
    ocupado.current = true;
    await accion();
    ocupado.current = false;
  };

  const confirmarFinalizar = () => {
    Alert.alert('Finalizar partida', 'Se guardará el resultado y no podrás seguir puntuando.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Finalizar', onPress: terminar },
    ]);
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
      <Stack.Screen options={{ title: juego?.nombre }} />
      <ScrollView
        style={styles.pantalla}
        contentContainerStyle={[styles.contenido, { paddingBottom: margenes.bottom + 16 }]}
      >
        <Cronometro partida={partida} onPausar={pausar} onReanudar={reanudar} />
        {objetivo && <Text style={styles.objetivo}>Objetivo: {objetivo} puntos</Text>}
        {partida.medir_turnos === 1 && (
          <BarraTurnos
            partida={partida}
            onSiguiente={() => sinSolapar(pasarTurno)}
            onAnterior={() => sinSolapar(volverTurno)}
          />
        )}
        <View style={styles.rejilla}>
          {partida.participantes.map((participante) => (
            <TarjetaParticipante
              key={participante.id}
              participante={participante}
              categorias={categorias}
              jugadas={partida.jugadas}
              posicion={textoPosicion(participante, partida.participantes)}
              onPress={() => setPuntuando(participante.id)}
            >
              {partida.medir_turnos === 1 && (
                <TiempoJugador partida={partida} jugadorId={participante.id} />
              )}
            </TarjetaParticipante>
          ))}
        </View>
        {juego?.expansiones?.length > 0 && (
          <ElegirExpansiones
            expansiones={juego.expansiones}
            elegidas={partida.expansiones}
            onCambiar={cambiarExpansiones}
          />
        )}
        <RegistroJugadas
          jugadas={partida.jugadas}
          categorias={categorias}
          onDeshacer={() => sinSolapar(deshacer)}
        />
        <BotonPrincipal texto="Finalizar partida" onPress={confirmarFinalizar} />
        <BotonTexto texto="Descartar partida" onPress={confirmarDescartar} peligro />
      </ScrollView>
      {elegido && (
        <PanelPuntuar
          participante={elegido}
          categorias={categorias}
          jugadas={partida.jugadas}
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
  objetivo: { color: colors.muted, fontSize: 14, textAlign: 'center' },
  rejilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
});
