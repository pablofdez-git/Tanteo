// Puntos que llevaba cada jugador tras cada anotación, empezando en sus puntos de salida.
// Las jugadas llegan de la más reciente a la más antigua.
export function calcularEvolucion(participantes, jugadas) {
  const enOrden = [...jugadas].reverse();

  return participantes.map(({ id, nombre, color, total: final }) => {
    // Puntos de salida: lo que tiene en total y no viene de ninguna jugada.
    const anotado = jugadas
      .filter((jugada) => jugada.jugador_id === id)
      .reduce((suma, jugada) => suma + jugada.puntos, 0);
    let total = final === undefined ? 0 : final - anotado;
    const puntos = [total];
    for (const jugada of enOrden) {
      if (jugada.jugador_id === id) total += jugada.puntos;
      puntos.push(total);
    }
    return { id, nombre, color, puntos };
  });
}

// Convierte los puntos de un jugador en coordenadas "x,y x,y…" para dibujar la línea.
export function trazarLinea(puntos, { minimo, maximo, ancho, alto, margen }) {
  const pasos = Math.max(1, puntos.length - 1);
  const rango = maximo - minimo || 1;

  return puntos
    .map((valor, indice) => {
      const x = margen + (indice / pasos) * (ancho - 2 * margen);
      const y = alto - margen - ((valor - minimo) / rango) * (alto - 2 * margen);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}
