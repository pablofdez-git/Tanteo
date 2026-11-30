import { coloresJugador } from '../data/coloresJugador';

// Propone el primer color que no use ningún jugador; si están todos, el primero.
export function siguienteColor(jugadores) {
  const usados = jugadores.map((jugador) => jugador.color);
  return coloresJugador.find((color) => !usados.includes(color)) ?? coloresJugador[0];
}
