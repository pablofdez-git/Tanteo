// Suma los puntos de cada jugador por categoría. Las jugadas sin categoría (o con
// una que ya no existe en el juego) se juntan en "Sin categoría".
export function calcularDesglose(participantes, jugadas, categorias) {
  const conocidas = new Set(categorias.map((categoria) => categoria.id));
  const todas = [...categorias, { id: null, nombre: 'Sin categoría' }];

  return participantes.map((participante) => {
    const suyas = jugadas.filter((jugada) => jugada.jugador_id === participante.id);

    const anotado = suyas.reduce((suma, jugada) => suma + jugada.puntos, 0);
    const inicio = participante.total === undefined ? 0 : participante.total - anotado;
    const porCategoria = todas
      .map((categoria) => ({
        ...categoria,
        puntos: suyas
          .filter(
            (jugada) => (conocidas.has(jugada.categoria) ? jugada.categoria : null) === categoria.id
          )
          .reduce((suma, jugada) => suma + jugada.puntos, 0),
      }))
      // Lo que se queda en cero (nada, o sumado y luego restado) no se muestra.
      .filter((parte) => parte.puntos !== 0);
    // Los puntos de salida van delante.
    const partes =
      inicio === 0
        ? porCategoria
        : [{ id: 'inicio', nombre: 'Inicio', puntos: inicio }, ...porCategoria];

    return { ...participante, partes };
  });
}
