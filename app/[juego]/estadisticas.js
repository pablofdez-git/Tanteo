import { useLocalSearchParams } from 'expo-router';

import Placeholder from '../../src/components/Placeholder';
import { buscarJuego } from '../../src/data/buscarJuego';

export default function Estadisticas() {
  const { juego } = useLocalSearchParams();

  return (
    <Placeholder
      icono="stats-chart-outline"
      titulo="Estadísticas"
      descripcion={`Aquí verás las estadísticas de ${buscarJuego(juego)?.nombre ?? 'este juego'}.`}
    />
  );
}
