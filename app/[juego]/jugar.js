import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import BotonPrincipal from '../../src/components/BotonPrincipal';
import BotonTexto from '../../src/components/BotonTexto';
import ChipJugador from '../../src/components/ChipJugador';
import ElegirExpansiones from '../../src/components/ElegirExpansiones';
import InterruptorOpcion from '../../src/components/InterruptorOpcion';
import { useJuegoActual } from '../../src/data/juegoActual';
import { useHistorial } from '../../src/data/useHistorial';
import { useJugadores } from '../../src/data/useJugadores';
import { usePartidaEnCurso } from '../../src/data/usePartidaEnCurso';
import { buscarJuego } from '../../src/games';
import { alternarEnLista } from '../../src/lib/alternarEnLista';
import { colors } from '../../src/theme';

// Nueva partida: se eligen los jugadores en orden de turno.
export default function Jugar() {
  const juego = useJuegoActual();
  const router = useRouter();
  const { jugadores } = useJugadores();
  const { partida, crear, descartar } = usePartidaEnCurso();
  const empezando = useRef(false);
  const [elegidos, setElegidos] = useState([]); // ids, en orden de turno
  const [expansiones, setExpansiones] = useState([]); // ids
  const [medirTurnos, setMedirTurnos] = useState(true);
  const disponibles = buscarJuego(juego)?.expansiones ?? [];

  // Descarta los que se hayan eliminado después de elegirlos.
  const turnos = elegidos.filter((id) => jugadores.some((jugador) => jugador.id === id));

  // La primera del historial es la más reciente de este juego.
  const ultima = useHistorial(juego)?.[0];

  // Marca los mismos jugadores (en su orden) y expansiones; se confirma con "Empezar".
  const repetirUltima = () => {
    setElegidos(ultima.participantes.map((participante) => participante.id));
    setExpansiones(ultima.expansiones);
  };

  const irAPartida = () => router.push('/partida/en-curso');

  const crearEIr = async () => {
    await crear({ juegoId: juego, jugadorIds: turnos, expansiones, medirTurnos });
    setElegidos([]);
    setExpansiones([]);
    irAPartida();
  };

  const empezar = async () => {
    // undefined = todavía no se sabe si hay otra partida; evita crear dos.
    if (partida === undefined || empezando.current) return;

    if (partida) {
      Alert.alert('Ya hay una partida en curso', 'Solo puede haber una a la vez.', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Volver a ella', onPress: irAPartida },
        {
          text: 'Descartarla y empezar',
          style: 'destructive',
          onPress: async () => {
            await descartar();
            await crearEIr();
          },
        },
      ]);
      return;
    }

    // Evita dos partidas si se pulsa "Empezar" dos veces seguidas.
    empezando.current = true;
    await crearEIr();
    empezando.current = false;
  };

  return (
    <View style={styles.pantalla}>
      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.titulo}>¿Quién juega?</Text>
        <Text style={styles.ayuda}>Tócalos en orden de turno.</Text>
        <View style={styles.chips}>
          {jugadores.map((jugador) => (
            <ChipJugador
              key={jugador.id}
              jugador={jugador}
              turno={turnos.indexOf(jugador.id) + 1}
              onPress={() => setElegidos(alternarEnLista(turnos, jugador.id))}
            />
          ))}
        </View>
        {disponibles.length > 0 && (
          <ElegirExpansiones
            expansiones={disponibles}
            elegidas={expansiones}
            onCambiar={setExpansiones}
          />
        )}
        <InterruptorOpcion
          titulo="Medir turnos"
          ayuda="Cuenta el tiempo que tarda cada jugador."
          activado={medirTurnos}
          onCambiar={setMedirTurnos}
        />
        {ultima && <BotonTexto texto="Repetir última partida" onPress={repetirUltima} />}
        <BotonTexto texto="Gestionar jugadores" onPress={() => router.push('/jugadores')} />
      </ScrollView>
      <BotonPrincipal texto="Empezar" onPress={empezar} desactivado={turnos.length < 2} />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, padding: 20, gap: 12, backgroundColor: colors.bg },
  contenido: { gap: 12 },
  titulo: { color: colors.text, fontSize: 20, fontWeight: 'bold' },
  ayuda: { color: colors.muted, fontSize: 14 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
