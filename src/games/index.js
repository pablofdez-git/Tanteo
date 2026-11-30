import carcassonne from './carcassonne';
import catan from './catan';

// Para añadir un juego: crea su archivo y ponlo en esta lista.
export const juegos = [carcassonne, catan];

// Devuelve el juego con ese id, o undefined si no existe.
export function buscarJuego(id) {
  return juegos.find((juego) => juego.id === id);
}
