import { useLocalSearchParams } from 'expo-router';

import Placeholder from '../../src/components/Placeholder';
import { useJugadores } from '../../src/data/useJugadores';

// Todavía vacía: el cronómetro y los puntos llegan en el siguiente paso.
export default function EnCurso() {
  const { jugadores: ids = '' } = useLocalSearchParams();
  const { jugadores } = useJugadores();

  const nombres = ids
    .split(',')
    .map((id) => jugadores.find((jugador) => jugador.id === id)?.nombre)
    .filter(Boolean);

  return (
    <Placeholder
      icono="timer-outline"
      titulo="Partida en curso"
      descripcion={`Orden de turno: ${nombres.join(', ')}`}
    />
  );
}
