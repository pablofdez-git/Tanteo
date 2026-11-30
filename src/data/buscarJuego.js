import { juegosPrueba } from './juegosPrueba';

// Devuelve el juego con ese id, o undefined si no existe.
export function buscarJuego(id) {
  return juegosPrueba.find((juego) => juego.id === id);
}
