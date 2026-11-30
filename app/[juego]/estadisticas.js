import Placeholder from '../../src/components/Placeholder';
import { buscarJuego } from '../../src/data/buscarJuego';
import { useJuegoActual } from '../../src/data/juegoActual';

export default function Estadisticas() {
  const juego = useJuegoActual();

  return (
    <Placeholder
      icono="stats-chart-outline"
      titulo="Estadísticas"
      descripcion={`Aquí verás las estadísticas de ${buscarJuego(juego)?.nombre ?? 'este juego'}.`}
    />
  );
}
