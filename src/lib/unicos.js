// Categorías "unico": solo un jugador las puede tener a la vez.

// Puntos que un jugador tiene ahora mismo de una categoría.
export function puntosEn(jugadas, jugadorId, categoriaId) {
  return jugadas
    .filter((jugada) => jugada.jugador_id === jugadorId && jugada.categoria === categoriaId)
    .reduce((suma, jugada) => suma + jugada.puntos, 0);
}

// Una jugada de quien la tiene (para saber su id y nombre), o null si nadie.
export function quienLaTiene(jugadas, categoriaId) {
  return (
    jugadas.find(
      (jugada) =>
        jugada.categoria === categoriaId && puntosEn(jugadas, jugada.jugador_id, categoriaId) > 0
    ) ?? null
  );
}
