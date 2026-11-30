// Jugadores que aparecen en alguna partida, sin repetir.
export function jugadoresDelHistorial(partidas) {
  const porId = new Map();
  for (const partida of partidas) {
    for (const participante of partida.participantes) {
      porId.set(participante.id, participante);
    }
  }
  return [...porId.values()].sort((a, b) => a.nombre.localeCompare(b.nombre));
}

// Partidas en las que jugó ese jugador. Sin jugador, todas.
export function filtrarPorJugador(partidas, jugadorId) {
  if (!jugadorId) return partidas;
  return partidas.filter((partida) =>
    partida.participantes.some((participante) => participante.id === jugadorId)
  );
}
