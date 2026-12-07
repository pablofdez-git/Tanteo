// Cálculos de turnos. "reloj" es el tiempo de partida jugado en este momento.

export function turnoActual(turnos) {
  return turnos.find((turno) => turno.fin === null);
}

// Milisegundos que lleva un jugador sumando todos sus turnos.
export function tiempoDeJugador(turnos, jugadorId, reloj) {
  return turnos
    .filter((turno) => turno.jugador_id === jugadorId)
    .reduce((suma, turno) => suma + Math.max(0, (turno.fin ?? reloj) - turno.inicio), 0);
}

// A quién le toca después. Sin turno anterior, empieza el primero del orden.
export function siguienteJugador(participantes, jugadorId) {
  const indice = participantes.findIndex((participante) => participante.id === jugadorId);
  return participantes[(indice + 1) % participantes.length].id;
}
