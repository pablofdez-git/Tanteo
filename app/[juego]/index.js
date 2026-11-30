import { useLocalSearchParams } from 'expo-router';

import Placeholder from '../../src/components/Placeholder';
import { buscarJuego } from '../../src/data/buscarJuego';

export default function Partidas() {
  const { juego } = useLocalSearchParams();

  return (
    <Placeholder
      icono="list-outline"
      titulo="Partidas"
      descripcion={`Aquí verás el historial de ${buscarJuego(juego)?.nombre ?? 'este juego'}.`}
    />
  );
}
