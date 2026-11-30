import { useLocalSearchParams } from 'expo-router';

import Placeholder from '../../src/components/Placeholder';
import { buscarJuego } from '../../src/data/buscarJuego';

export default function Jugar() {
  const { juego } = useLocalSearchParams();

  return (
    <Placeholder
      icono="play-circle-outline"
      titulo="Nueva partida"
      descripcion={`Aquí empezarás una partida de ${buscarJuego(juego)?.nombre ?? 'este juego'}.`}
    />
  );
}
