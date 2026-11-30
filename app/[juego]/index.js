import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import FiltroJugadores from '../../src/components/FiltroJugadores';
import Placeholder from '../../src/components/Placeholder';
import TarjetaPartida from '../../src/components/TarjetaPartida';
import { useJuegoActual } from '../../src/data/juegoActual';
import { useHistorial } from '../../src/data/useHistorial';
import { filtrarPorJugador, jugadoresDelHistorial } from '../../src/lib/historial';
import { colors } from '../../src/theme';

// Historial de partidas del juego elegido.
export default function Partidas() {
  const juego = useJuegoActual();
  const partidas = useHistorial(juego);
  const router = useRouter();
  const [filtro, setFiltro] = useState(null); // id de jugador, o null para todas

  if (!partidas) return null;

  if (partidas.length === 0) {
    return (
      <Placeholder
        icono="list-outline"
        titulo="Sin partidas aún"
        descripcion="Las partidas que finalices aparecerán aquí."
      />
    );
  }

  const jugadores = jugadoresDelHistorial(partidas);
  // Si se borra la única partida de alguien, su filtro deja de aplicarse.
  const elegido = jugadores.some((jugador) => jugador.id === filtro) ? filtro : null;

  return (
    <FlatList
      data={filtrarPorJugador(partidas, elegido)}
      keyExtractor={(partida) => partida.id}
      renderItem={({ item }) => (
        <TarjetaPartida partida={item} onPress={() => router.push(`/partida/${item.id}`)} />
      )}
      ListHeaderComponent={
        <FiltroJugadores jugadores={jugadores} elegido={elegido} onElegir={setFiltro} />
      }
      style={styles.pantalla}
      contentContainerStyle={styles.lista}
    />
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  lista: { gap: 12, padding: 20 },
});
