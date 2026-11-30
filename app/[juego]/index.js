import Placeholder from '../../src/components/Placeholder';
import { buscarJuego } from '../../src/data/buscarJuego';
import { useJuegoActual } from '../../src/data/juegoActual';

export default function Partidas() {
  const juego = useJuegoActual();

  return (
    <Placeholder
      icono="list-outline"
      titulo="Partidas"
      descripcion={`Aquí verás el historial de ${buscarJuego(juego)?.nombre ?? 'este juego'}.`}
    />
  );
}
